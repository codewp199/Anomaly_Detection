from __future__ import annotations
import pandas as pd
import numpy as np

MIN_NUMERIC_COLUMNS = 2


def detect_columns(df: pd.DataFrame) -> dict:
    """
    Detect generic column roles so the app can work with almost any CSV.
    - id_col: best-effort identifier column
    - group_col: best-effort categorical column for trend charts
    - numeric_cols: all numeric columns used for anomaly scoring
    """
    numeric_cols = []
    for col in df.columns:
        coerced = pd.to_numeric(df[col], errors="coerce")
        non_null_ratio = coerced.notna().mean()
        # Treat a column as numeric if most rows can be coerced
        if non_null_ratio >= 0.8:
            numeric_cols.append(col)

    if len(numeric_cols) < MIN_NUMERIC_COLUMNS:
        raise ValueError(
            f"Need at least {MIN_NUMERIC_COLUMNS} numeric columns for anomaly detection. "
            f"Detected only {len(numeric_cols)} numeric column(s): {numeric_cols}"
        )

    non_numeric_cols = [c for c in df.columns if c not in numeric_cols]

    preferred_id_names = [
        "id", "record_id", "transaction_id", "order_id", "event_id", "ticket_id",
        "customer_id", "session_id", "user_id", "uuid", "name"
    ]
    id_col = next((c for c in df.columns if c.lower() in preferred_id_names), None)
    if id_col is None and non_numeric_cols:
        id_col = non_numeric_cols[0]

    preferred_group_names = [
        "region", "service", "category", "segment", "team", "group", "department",
        "type", "status", "source", "country", "city"
    ]
    group_col = next((c for c in non_numeric_cols if c != id_col and c.lower() in preferred_group_names), None)
    if group_col is None:
        group_col = next((c for c in non_numeric_cols if c != id_col), None)

    return {
        "id_col": id_col,
        "group_col": group_col,
        "numeric_cols": numeric_cols,
    }


def clean_dataframe(df: pd.DataFrame) -> tuple[pd.DataFrame, dict]:
    df = df.copy()
    column_map = detect_columns(df)

    numeric_cols = column_map["numeric_cols"]
    for col in numeric_cols:
        df[col] = pd.to_numeric(df[col], errors="coerce")

    df = df.dropna(subset=numeric_cols)

    if df.empty:
        raise ValueError("No valid rows remained after cleaning numeric columns.")

    if column_map["id_col"] is None:
        df.insert(0, "record_id", [f"record_{i+1}" for i in range(len(df))])
        column_map["id_col"] = "record_id"
    else:
        df[column_map["id_col"]] = df[column_map["id_col"]].astype(str)

    if column_map["group_col"] is not None:
        df[column_map["group_col"]] = df[column_map["group_col"]].astype(str)
    else:
        df["dataset_group"] = "All Records"
        column_map["group_col"] = "dataset_group"

    # Generic engineered features
    row_mean = df[numeric_cols].mean(axis=1)
    row_std = df[numeric_cols].std(axis=1).fillna(0)
    row_max = df[numeric_cols].max(axis=1)
    row_min = df[numeric_cols].min(axis=1)

    df["row_mean"] = row_mean
    df["row_std"] = row_std
    df["row_max"] = row_max
    df["row_min"] = row_min
    df["severity_score"] = (
        (row_mean.rank(pct=True) * 0.4)
        + (row_std.rank(pct=True) * 0.3)
        + (row_max.rank(pct=True) * 0.3)
    ).round(4)

    feature_cols = numeric_cols + ["row_mean", "row_std", "row_max", "row_min", "severity_score"]
    column_map["feature_cols"] = feature_cols

    return df.reset_index(drop=True), column_map


def feature_frame(df: pd.DataFrame, feature_cols: list[str]) -> pd.DataFrame:
    return df[feature_cols].astype(np.float64)
