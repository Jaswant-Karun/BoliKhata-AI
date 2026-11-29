from fastapi import APIRouter, Depends
from pymongo.asynchronous.database import AsyncDatabase

from app.database.mongodb import get_database
from app.middleware.auth_dep import get_current_merchant
from app.schemas.customer import CustomerResponse
from app.schemas.report import LedgerDetailResponse
from app.services.ledger_service import LedgerService

router = APIRouter(prefix="/ledger", tags=["ledger"])


@router.get("", response_model=list[CustomerResponse])
async def list_ledger(
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await LedgerService(db).list_ledger(merchant["user_id"])


@router.get("/{customer_id}", response_model=LedgerDetailResponse)
async def get_customer_ledger(
    customer_id: str,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await LedgerService(db).get_customer_ledger(merchant["user_id"], customer_id)
