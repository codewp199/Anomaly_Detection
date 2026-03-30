from pydantic import BaseModel, Field, ConfigDict
from typing import List, Dict, Any


class KPIResponse(BaseModel):
    model_config = ConfigDict(protected_namespaces=())
    total_records: int
    anomalies_detected: int
    anomaly_rate: float
    estimated_manual_hours_saved: float
    estimated_risk_reduction_pct: float
    model_precision_proxy: float


class ChartPoint(BaseModel):
    label: str
    value: float


class DashboardResponse(BaseModel):
    business_context: Dict[str, str]
    kpis: KPIResponse
    anomaly_trend: List[ChartPoint]
    severity_breakdown: List[ChartPoint]
    feature_importance_proxy: List[ChartPoint]
    top_anomalies: List[Dict[str, Any]]
    records_preview: List[Dict[str, Any]]


class HealthResponse(BaseModel):
    status: str = Field(default="ok")
    app: str
