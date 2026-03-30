from __future__ import annotations
from fastapi import APIRouter, UploadFile, File, HTTPException
import pandas as pd
from io import BytesIO
from app.models.schemas import DashboardResponse, HealthResponse
from app.services.anomaly_service import AnomalyDetectionService
from app.config import settings

router = APIRouter()
service = AnomalyDetectionService()


@router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(app=settings.app_name)


@router.post("/analyze", response_model=DashboardResponse)
async def analyze(file: UploadFile = File(...)) -> DashboardResponse:
    try:
        content = await file.read()
        if not file.filename.endswith(".csv"):
            raise HTTPException(status_code=400, detail="Please upload a CSV file.")
        df = pd.read_csv(BytesIO(content))
        result = service.run(df)
        return DashboardResponse(**result)
    except HTTPException:
        raise
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Unexpected processing error: {exc}") from exc
