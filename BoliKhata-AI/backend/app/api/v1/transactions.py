from datetime import datetime

from fastapi import APIRouter, Depends, Query
from pymongo.asynchronous.database import AsyncDatabase

from app.database.mongodb import get_database
from app.middleware.auth_dep import get_current_merchant
from app.schemas.transaction import (
    TransactionConfirmRequest,
    TransactionConfirmResponse,
    TransactionPreviewRequest,
    TransactionPreviewResponse,
    TransactionResponse,
    TransactionReversalRequest,
)
from app.services.transaction_service import TransactionService

router = APIRouter(prefix="/transactions", tags=["transactions"])


@router.post("/preview", response_model=TransactionPreviewResponse)
async def preview_transaction(
    payload: TransactionPreviewRequest,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await TransactionService(db).preview(merchant["user_id"], payload)


@router.post("/confirm", response_model=TransactionConfirmResponse)
async def confirm_transaction(
    payload: TransactionConfirmRequest,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await TransactionService(db).confirm(merchant["user_id"], payload)


@router.post("/{transaction_id}/reverse", response_model=TransactionConfirmResponse)
async def reverse_transaction(
    transaction_id: str,
    payload: TransactionReversalRequest,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await TransactionService(db).reverse_transaction(
        merchant["user_id"], transaction_id, payload
    )


@router.get("", response_model=list[TransactionResponse])
async def list_transactions(
    customer_id: str | None = None,
    transaction_type: str | None = None,
    start_date: datetime | None = None,
    end_date: datetime | None = None,
    q: str | None = None,
    limit: int = Query(default=50, ge=1, le=200),
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await TransactionService(db).list_transactions(
        merchant["user_id"], customer_id, transaction_type, start_date, end_date, q, limit
    )
