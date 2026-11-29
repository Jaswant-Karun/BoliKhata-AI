from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.auth import router as auth_router
from app.api.v1.customers import router as customers_router
from app.api.v1.health import router as health_router
from app.api.v1.router import api_v1_router
from app.api.v1.transactions import router as transactions_router
from app.core.config import settings
from app.core.exceptions import register_exception_handlers
from app.core.logging import StructuredLoggingMiddleware
from app.database.mongodb import (
    close_mongo_client,
    connect_with_retry,
    ensure_collections_and_indexes,
)


@asynccontextmanager
async def lifespan(_: FastAPI):
    connected = await connect_with_retry()
    if connected:
        await ensure_collections_and_indexes()
    try:
        yield
    finally:
        await close_mongo_client()


def create_app() -> FastAPI:
    """Create and configure the FastAPI application instance."""
    app = FastAPI(
        title=settings.app_name,
        version="1.0.0",
        description="Voice-first financial management backend for Indian small merchants.",
        docs_url="/docs" if settings.app_env != "production" else None,
        redoc_url="/redoc" if settings.app_env != "production" else None,
        openapi_url="/openapi.json" if settings.app_env != "production" else None,
        lifespan=lifespan,
    )

    register_exception_handlers(app)
    app.add_middleware(StructuredLoggingMiddleware)

    origins = [
        origin.strip().rstrip("/")
        for origin in settings.cors_origins.split(",")
        if origin.strip()
    ]
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Root health & readiness probes (/health, /ready)
    app.include_router(health_router)

    # Versioned API (/api/v1/*)
    app.include_router(api_v1_router)

    # Compatibility aliases (/api/*)
    app.include_router(health_router, prefix="/api")
    app.include_router(auth_router, prefix="/api")
    app.include_router(customers_router, prefix="/api")
    app.include_router(transactions_router, prefix="/api")
    return app


app = create_app()
