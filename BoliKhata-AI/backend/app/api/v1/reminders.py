from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase

from app.database.mongodb import get_database
from app.middleware.auth_dep import get_current_merchant
from app.repositories.customer_repo import CustomerRepository
from app.utils.ids import generate_id, utc_now

router = APIRouter(prefix="/reminders", tags=["reminders"])


class ReminderDraftRequest(BaseModel):
    customer_id: str
    custom_note: str | None = Field(default=None, max_length=200)


@router.post("/draft", status_code=status.HTTP_201_CREATED)
async def create_reminder_draft(
    payload: ReminderDraftRequest,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> dict:
    customer = await CustomerRepository(db).get_by_id(
        merchant["user_id"], payload.customer_id
    )
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found."
        )
    if customer["outstanding_balance"] <= 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Customer has no outstanding balance to remind.",
        )

    shop = merchant.get("business_name") or merchant["name"]
    msg = (
        f"Namaste {customer['name']}, friendly reminder from {shop}: "
        f"your pending ledger balance is ₹{customer['outstanding_balance']:g}."
    )
    if payload.custom_note and payload.custom_note.strip():
        msg = f"{msg} ({payload.custom_note.strip()})"

    doc = {
        "notification_id": generate_id("rem"),
        "merchant_id": merchant["user_id"],
        "customer_id": customer["customer_id"],
        "customer_name": customer["name"],
        "amount": customer["outstanding_balance"],
        "channel": "SMS_PLACEHOLDER",
        "message": msg,
        "status": "PENDING",
        "approved_by_merchant": False,
        "approved_at": None,
        "created_at": utc_now(),
    }
    await db.notification_records.insert_one(doc)
    doc.pop("_id", None)
    return doc


@router.post("/{notification_id}/approve")
async def approve_reminder(
    notification_id: str,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> dict:
    updated = await db.notification_records.find_one_and_update(
        {
            "notification_id": notification_id,
            "merchant_id": merchant["user_id"],
            "channel": "SMS_PLACEHOLDER",
        },
        {
            "$set": {
                "approved_by_merchant": True,
                "approved_at": utc_now(),
                "status": "SENT",
            }
        },
        projection={"_id": 0},
        return_document=ReturnDocument.AFTER,
    )
    if not updated:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Reminder draft not found."
        )
    return updated


@router.get("")
async def list_reminders(
    customer_id: str | None = None,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> list[dict]:
    query: dict = {
        "merchant_id": merchant["user_id"],
        "channel": "SMS_PLACEHOLDER",
    }
    if customer_id:
        query["customer_id"] = customer_id
    cursor = (
        db.notification_records.find(query, {"_id": 0})
        .sort("created_at", -1)
        .limit(50)
    )
    return await cursor.to_list(length=50)
