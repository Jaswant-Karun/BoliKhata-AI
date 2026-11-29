from fastapi import APIRouter

from app.core.config import settings
from app.database.mongodb import ping_database
from app.schemas.health import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse)
async def health_check() -> HealthResponse:
    """Return service and MongoDB connectivity status."""
    db_ok = await ping_database()
    return HealthResponse(
        status="ok" if db_ok else "degraded",
        service=settings.app_name,
        environment=settings.app_env,
        database="connected" if db_ok else "unreachable",
    )
