from typing import Literal

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application configuration loaded from environment variables."""

    app_name: str = "BoliKhata AI"
    app_env: str = "development"
    backend_host: str = "0.0.0.0"
    backend_port: int = 8000
    cors_origins: str = "http://localhost:3000"

    # MongoDB Mode: "local" | "atlas"
    mongodb_mode: Literal["local", "atlas"] = "local"
    mongodb_local_uri: str = "mongodb://localhost:27017/bolikhata_ai"
    mongodb_atlas_uri: str = ""
    mongodb_uri: str = ""
    mongodb_db_name: str = "bolikhata_ai"
    mongodb_connect_timeout_ms: int = 3000
    mongodb_max_retries: int = 3

    jwt_secret_key: str = "dev-only-change-in-production-bolikhata-secret-key"
    jwt_algorithm: str = "HS256"
    jwt_access_token_expire_minutes: int = 30
    jwt_refresh_token_expire_days: int = 7

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    def resolve_mongodb_uri(self) -> str:
        """Select explicit MONGODB_URI, or local/Atlas URI based on MONGODB_MODE."""
        if self.mongodb_uri.strip():
            return self.mongodb_uri.strip()
        if self.mongodb_mode == "atlas":
            if not self.mongodb_atlas_uri.strip():
                raise ValueError(
                    "MONGODB_MODE is 'atlas' but MONGODB_ATLAS_URI is not configured."
                )
            return self.mongodb_atlas_uri.strip()
        return self.mongodb_local_uri.strip()


settings = Settings()
