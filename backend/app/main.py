from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router
from app.config import settings
from app.utils.logger import logger

app = FastAPI(title=settings.app_name, version="1.0.0", description="Production-style anomaly detection platform for operational data.")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api")


@app.on_event("startup")
def startup_event() -> None:
    logger.info(f"Starting {settings.app_name} in {settings.app_env} mode")
