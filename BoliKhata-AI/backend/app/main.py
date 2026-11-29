from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.auth import router as auth_router
from app.api.customers import router as customers_router
from app.api.health import router as health_router
from app.core.config import settings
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
        version="0.3.0",
        description="Voice-first financial management backend for Indian small merchants.",
        lifespan=lifespan,
    )

    origins = [origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()]
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(health_router, prefix="/api")
    app.include_router(auth_router, prefix="/api")
    app.include_router(customers_router, prefix="/api")
    return app


app = create_app()
