from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase

from app.database.mongodb import get_database
from app.middleware.auth_dep import get_current_merchant
from app.utils.ids import generate_id, utc_now

router = APIRouter(tags=["customers"])


class CustomerCreateRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    phone: str | None = Field(default=None, max_length=20)


class CustomerUpdateRequest(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=100)
    phone: str | None = Field(default=None, max_length=20)


@router.post("/customers", status_code=status.HTTP_201_CREATED)
async def create_customer(
    payload: CustomerCreateRequest,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> dict:
    now = utc_now()
    doc = {
        "customer_id": generate_id("cust"),
        "merchant_id": merchant["user_id"],
        "name": payload.name.strip(),
        "normalized_name": payload.name.strip().lower(),
        "phone": payload.phone.strip() if payload.phone else None,
        "total_credit": 0.0,
        "total_repaid": 0.0,
        "outstanding_balance": 0.0,
        "created_at": now,
        "updated_at": now,
    }
    await db.customers.insert_one(doc)
    doc.pop("_id", None)
    return doc


@router.get("/customers")
async def list_customers(
    q: str | None = None,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> list[dict]:
    query: dict = {"merchant_id": merchant["user_id"]}
    if q and q.strip():
        query["normalized_name"] = {"$regex": q.strip().lower()}
    cursor = db.customers.find(query, {"_id": 0}).sort("updated_at", -1)
    return await cursor.to_list(length=200)


@router.get("/customers/{customer_id}")
async def get_customer(
    customer_id: str,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> dict:
    customer = await db.customers.find_one(
        {"customer_id": customer_id, "merchant_id": merchant["user_id"]},
        {"_id": 0},
    )
    if not customer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Customer not found.",
        )
    return customer


@router.patch("/customers/{customer_id}")
async def update_customer(
    customer_id: str,
    payload: CustomerUpdateRequest,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> dict:
    updates: dict = {"updated_at": utc_now()}
    if payload.name is not None:
        updates["name"] = payload.name.strip()
        updates["normalized_name"] = payload.name.strip().lower()
    if payload.phone is not None:
        updates["phone"] = payload.phone.strip() or None

    updated = await db.customers.find_one_and_update(
        {"customer_id": customer_id, "merchant_id": merchant["user_id"]},
        {"$set": updates},
        projection={"_id": 0},
        return_document=ReturnDocument.AFTER,
    )
    if not updated:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Customer not found.",
        )
    return updated


@router.delete("/customers/{customer_id}", status_code=status.HTTP_200_OK)
async def delete_customer(
    customer_id: str,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> dict:
    result = await db.customers.delete_one(
        {"customer_id": customer_id, "merchant_id": merchant["user_id"]}
    )
    if result.deleted_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Customer not found.",
        )
    return {"deleted": True, "customer_id": customer_id}


@router.get("/transactions")
async def list_transactions(
    customer_id: str | None = None,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> list[dict]:
    query: dict = {"merchant_id": merchant["user_id"]}
    if customer_id:
        query["customer_id"] = customer_id
    cursor = db.transactions.find(query, {"_id": 0}).sort("transaction_date", -1).limit(50)
    return await cursor.to_list(length=50)
