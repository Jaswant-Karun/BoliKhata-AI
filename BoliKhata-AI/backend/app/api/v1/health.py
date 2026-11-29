from fastapi import APIRouter, HTTPException, status

from app.core.config import settings
from app.database.mongodb import ping_database
from app.schemas.health import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse, summary="Application liveness check")
async def health_check() -> HealthResponse:
    db_ok = await ping_database()
    return HealthResponse(
        status="ok" if db_ok else "degraded",
        service=settings.app_name,
        environment=settings.app_env,
        database="connected" if db_ok else "unreachable",
    )


@router.get("/health/ready", response_model=HealthResponse, summary="Database readiness check")
@router.get("/ready", response_model=HealthResponse, summary="Database readiness check alias")
async def readiness_check() -> HealthResponse:
    db_ok = await ping_database()
    if not db_ok:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="MongoDB is not ready.",
        )
    return HealthResponse(
        status="ready",
        service=settings.app_name,
        environment=settings.app_env,
        database="connected",
    )
