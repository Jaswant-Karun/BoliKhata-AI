from fastapi import APIRouter, Depends, Query
from pymongo.asynchronous.database import AsyncDatabase

from app.database.mongodb import get_database
from app.middleware.auth_dep import get_current_merchant
from app.schemas.trustloop import (
    AcknowledgeReceiptRequest,
    DisputeReceiptRequest,
    PublicReceiptResponse,
    ReceiptRecordResponse,
    ResolveDisputeRequest,
    TrustLoopSummaryResponse,
)
from app.services.trustloop_service import TrustLoopService

router = APIRouter(prefix="/trustloop", tags=["trustloop"])


@router.get("", response_model=TrustLoopSummaryResponse)
async def get_trustloop_summary(
    status_filter: str | None = Query(default=None),
    customer_id: str | None = Query(default=None),
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await TrustLoopService(db).get_merchant_summary(
        merchant["user_id"], status_filter=status_filter, customer_id=customer_id
    )


@router.post("/receipts/{transaction_id}", response_model=ReceiptRecordResponse)
async def generate_receipt_for_transaction(
    transaction_id: str,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await TrustLoopService(db).get_or_create_for_transaction_id(
        merchant, transaction_id
    )


@router.post("/receipts/{receipt_id}/revoke", response_model=ReceiptRecordResponse)
async def revoke_receipt(
    receipt_id: str,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await TrustLoopService(db).revoke_receipt(merchant["user_id"], receipt_id)


@router.post("/receipts/{receipt_id}/resolve", response_model=ReceiptRecordResponse)
async def resolve_dispute(
    receipt_id: str,
    payload: ResolveDisputeRequest,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await TrustLoopService(db).resolve_dispute(
        merchant["user_id"], receipt_id, payload.resolution_note
    )


# Public customer receipt verification endpoints (token-scoped, no merchant auth)
@router.get("/public/{receipt_token}", response_model=PublicReceiptResponse)
async def get_public_receipt(
    receipt_token: str,
    db: AsyncDatabase = Depends(get_database),
):
    return await TrustLoopService(db).get_public_receipt(receipt_token)


@router.post("/public/{receipt_token}/acknowledge", response_model=PublicReceiptResponse)
async def acknowledge_public_receipt(
    receipt_token: str,
    payload: AcknowledgeReceiptRequest | None = None,
    db: AsyncDatabase = Depends(get_database),
):
    return await TrustLoopService(db).acknowledge_public_receipt(
        receipt_token, payload.note if payload else None
    )


@router.post("/public/{receipt_token}/dispute", response_model=PublicReceiptResponse)
async def dispute_public_receipt(
    receipt_token: str,
    payload: DisputeReceiptRequest,
    db: AsyncDatabase = Depends(get_database),
):
    return await TrustLoopService(db).dispute_public_receipt(
        receipt_token, payload.reason
    )
