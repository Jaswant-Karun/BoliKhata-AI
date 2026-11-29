from fastapi import APIRouter

from app.api.auth import router as auth_router
from app.api.v1.customers import router as customers_router
from app.api.v1.health import router as health_router
from app.api.v1.ledger import router as ledger_router
from app.api.v1.reminders import router as reminders_router
from app.api.v1.reports import router as reports_router
from app.api.v1.transactions import router as transactions_router
from app.api.v1.trustloop import router as trustloop_router
from app.api.v1.voice import router as voice_router

api_v1_router = APIRouter(prefix="/api/v1")
api_v1_router.include_router(health_router)
api_v1_router.include_router(auth_router)
api_v1_router.include_router(customers_router)
api_v1_router.include_router(transactions_router)
api_v1_router.include_router(ledger_router)
api_v1_router.include_router(voice_router)
api_v1_router.include_router(reports_router)
api_v1_router.include_router(reminders_router)
api_v1_router.include_router(trustloop_router)
