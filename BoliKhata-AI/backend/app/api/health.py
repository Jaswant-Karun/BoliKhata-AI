from fastapi import APIRouter

from app.core.config import settings
from app.schemas.health import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    """Phase 1 health endpoint (database connectivity wired in Phase 2)."""
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        environment=settings.app_env,
        database="pending_phase_2",
    )
