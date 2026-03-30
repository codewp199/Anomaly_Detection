from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Operational Anomaly Detection API"
    app_env: str = "dev"
    contamination: float = 0.08
    random_state: int = 42
    max_rows: int = 10000


settings = Settings()
