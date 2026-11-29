import secrets
from datetime import datetime, timedelta, timezone

from fastapi import HTTPException, status
from pymongo import DESCENDING, ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase

from app.repositories.audit_repo import AuditRepository
from app.repositories.customer_repo import CustomerRepository
from app.repositories.transaction_repo import TransactionRepository
from app.schemas.trustloop import (
    CustomerReconciliationItem,
    PublicReceiptResponse,
    ReceiptRecordResponse,
    TrustLoopSummaryResponse,
)
from app.utils.ids import generate_id, utc_now

RECEIPT_DISCLAIMER = (
    "Customer acknowledgement confirms receipt of the displayed transaction "
    "record and does not independently establish payment or legal liability."
)


def _ensure_utc(dt: datetime) -> datetime:
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt


def _effective_status(doc: dict) -> str:
    st = doc["status"]
    if st == "AWAITING_ACK" and _ensure_utc(doc["expires_at"]) < utc_now():
        return "EXPIRED"
    return st


def _to_receipt_response(doc: dict) -> ReceiptRecordResponse:
    return ReceiptRecordResponse(
        receipt_id=doc["receipt_id"],
        receipt_token=doc["receipt_token"],
        transaction_id=doc["transaction_id"],
        transaction_reference=doc["transaction_reference"],
        merchant_business_name=doc["merchant_business_name"],
        customer_id=doc["customer_id"],
        customer_name=doc["customer_name"],
        transaction_type=doc["transaction_type"],
        amount=doc["amount"],
        previous_balance=doc["previous_balance"],
        updated_balance=doc["updated_balance"],
        status=_effective_status(doc),  # type: ignore[arg-type]
        acknowledgement_note=doc.get("acknowledgement_note"),
        acknowledged_at=doc.get("acknowledged_at"),
        dispute_reason=doc.get("dispute_reason"),
        disputed_at=doc.get("disputed_at"),
        resolution_note=doc.get("resolution_note"),
        resolved_at=doc.get("resolved_at"),
        expires_at=doc["expires_at"],
        created_at=doc["created_at"],
    )


def _to_public_response(doc: dict) -> PublicReceiptResponse:
    return PublicReceiptResponse(
        receipt_token=doc["receipt_token"],
        transaction_reference=doc["transaction_reference"],
        merchant_business_name=doc["merchant_business_name"],
        customer_name=doc["customer_name"],
        transaction_type=doc["transaction_type"],
        amount=doc["amount"],
        previous_balance=doc["previous_balance"],
        updated_balance=doc["updated_balance"],
        status=_effective_status(doc),  # type: ignore[arg-type]
        acknowledgement_note=doc.get("acknowledgement_note"),
        acknowledged_at=doc.get("acknowledged_at"),
        dispute_reason=doc.get("dispute_reason"),
        disputed_at=doc.get("disputed_at"),
        disclaimer=RECEIPT_DISCLAIMER,
        expires_at=doc["expires_at"],
        created_at=doc["created_at"],
    )


class TrustLoopService:
    def __init__(self, db: AsyncDatabase):
        self.db = db
        self.receipts = db.receipt_records
        self.acks = db.receipt_acknowledgements
        self.disputes = db.disputes
        self.customers = CustomerRepository(db)
        self.transactions = TransactionRepository(db)
        self.audit = AuditRepository(db)

    async def create_receipt_for_transaction(
        self,
        merchant_id: str,
        merchant_business_name: str,
        transaction_doc: dict,
        previous_balance: float,
        updated_balance: float,
        ttl_days: int = 14,
    ) -> dict:
        existing = await self.receipts.find_one(
            {"merchant_id": merchant_id, "transaction_id": transaction_doc["transaction_id"]},
            {"_id": 0},
        )
        if existing:
            return existing

        now = utc_now()
        receipt_id = generate_id("rcpt")
        token = secrets.token_urlsafe(24)
        tx_ref = f"BK-{transaction_doc['transaction_id'][-8:].upper()}"
        doc = {
            "receipt_id": receipt_id,
            "receipt_token": token,
            "merchant_id": merchant_id,
            "merchant_business_name": merchant_business_name,
            "transaction_id": transaction_doc["transaction_id"],
            "transaction_reference": tx_ref,
            "customer_id": transaction_doc["customer_id"],
            "customer_name": transaction_doc["customer_name"],
            "transaction_type": transaction_doc["transaction_type"],
            "amount": transaction_doc["amount"],
            "previous_balance": round(float(previous_balance), 2),
            "updated_balance": round(float(updated_balance), 2),
            "status": "AWAITING_ACK",
            "acknowledgement_note": None,
            "acknowledged_at": None,
            "dispute_reason": None,
            "disputed_at": None,
            "resolution_note": None,
            "resolved_at": None,
            "expires_at": now + timedelta(days=ttl_days),
            "created_at": now,
            "updated_at": now,
        }
        await self.receipts.insert_one(doc)
        doc.pop("_id", None)
        await self.audit.log(
            merchant_id=merchant_id,
            action="TRUSTLOOP_RECEIPT_CREATED",
            entity_type="receipt",
            entity_id=receipt_id,
            details={"transaction_id": transaction_doc["transaction_id"], "tx_ref": tx_ref},
        )
        return doc

    async def get_or_create_for_transaction_id(
        self, merchant: dict, transaction_id: str
    ) -> ReceiptRecordResponse:
        merchant_id = merchant["user_id"]
        tx = await self.transactions.find_by_id(merchant_id, transaction_id)
        if not tx:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Transaction not found."
            )
        existing = await self.receipts.find_one(
            {"merchant_id": merchant_id, "transaction_id": transaction_id}, {"_id": 0}
        )
        if existing:
            return _to_receipt_response(existing)

        cust = await self.customers.get_by_id(merchant_id, tx["customer_id"])
        updated_bal = cust["outstanding_balance"] if cust else 0.0
        prev_bal = (
            max(0.0, round(updated_bal - tx["amount"], 2))
            if tx["transaction_type"] == "CREDIT"
            else round(updated_bal + tx["amount"], 2)
        )
        business_name = merchant.get("business_name") or merchant.get("name") or "BoliKhata Merchant"
        doc = await self.create_receipt_for_transaction(
            merchant_id, business_name, tx, prev_bal, updated_bal
        )
        return _to_receipt_response(doc)

    async def get_merchant_summary(
        self,
        merchant_id: str,
        status_filter: str | None = None,
        customer_id: str | None = None,
    ) -> TrustLoopSummaryResponse:
        query: dict = {"merchant_id": merchant_id}
        if customer_id:
            query["customer_id"] = customer_id
        all_docs = await self.receipts.find({"merchant_id": merchant_id}, {"_id": 0}).sort(
            "created_at", DESCENDING
        ).to_list(length=300)

        awaiting = 0
        acked = 0
        disputed = 0
        rev_or_exp = 0
        per_customer_counts: dict[str, dict[str, int]] = {}

        for doc in all_docs:
            st = _effective_status(doc)
            cid = doc["customer_id"]
            if cid not in per_customer_counts:
                per_customer_counts[cid] = {"ack": 0, "pending": 0, "disputed": 0}
            if st == "AWAITING_ACK":
                awaiting += 1
                per_customer_counts[cid]["pending"] += 1
            elif st == "ACKNOWLEDGED":
                acked += 1
                per_customer_counts[cid]["ack"] += 1
            elif st == "DISPUTED":
                disputed += 1
                per_customer_counts[cid]["disputed"] += 1
            else:
                rev_or_exp += 1

        filtered = []
        for doc in all_docs:
            if customer_id and doc["customer_id"] != customer_id:
                continue
            st = _effective_status(doc)
            if status_filter and status_filter != "ALL" and st != status_filter:
                continue
            filtered.append(_to_receipt_response(doc))

        customers = await self.customers.list_for_merchant(merchant_id)
        reconciliation = [
            CustomerReconciliationItem(
                customer_id=c["customer_id"],
                customer_name=c["name"],
                total_credit=c["total_credit"],
                total_repaid=c["total_repaid"],
                outstanding_balance=c["outstanding_balance"],
                acknowledged_count=per_customer_counts.get(c["customer_id"], {}).get("ack", 0),
                pending_ack_count=per_customer_counts.get(c["customer_id"], {}).get("pending", 0),
                disputed_count=per_customer_counts.get(c["customer_id"], {}).get("disputed", 0),
            )
            for c in customers
        ]

        return TrustLoopSummaryResponse(
            awaiting_count=awaiting,
            acknowledged_count=acked,
            disputed_count=disputed,
            revoked_or_expired_count=rev_or_exp,
            receipts=filtered,
            customer_reconciliation=reconciliation,
        )

    async def revoke_receipt(self, merchant_id: str, receipt_id: str) -> ReceiptRecordResponse:
        updated = await self.receipts.find_one_and_update(
            {"merchant_id": merchant_id, "receipt_id": receipt_id},
            {"$set": {"status": "REVOKED", "updated_at": utc_now()}},
            projection={"_id": 0},
            return_document=ReturnDocument.AFTER,
        )
        if not updated:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Receipt not found.")
        await self.audit.log(
            merchant_id=merchant_id,
            action="TRUSTLOOP_RECEIPT_REVOKED",
            entity_type="receipt",
            entity_id=receipt_id,
            details={"transaction_id": updated["transaction_id"]},
        )
        return _to_receipt_response(updated)

    async def resolve_dispute(
        self, merchant_id: str, receipt_id: str, resolution_note: str
    ) -> ReceiptRecordResponse:
        now = utc_now()
        updated = await self.receipts.find_one_and_update(
            {"merchant_id": merchant_id, "receipt_id": receipt_id, "status": "DISPUTED"},
            {
                "$set": {
                    "status": "ACKNOWLEDGED",
                    "resolution_note": resolution_note.strip(),
                    "resolved_at": now,
                    "updated_at": now,
                }
            },
            projection={"_id": 0},
            return_document=ReturnDocument.AFTER,
        )
        if not updated:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Disputed receipt not found.",
            )
        await self.disputes.update_many(
            {"merchant_id": merchant_id, "receipt_id": receipt_id},
            {
                "$set": {
                    "status": "RESOLVED",
                    "resolution_note": resolution_note.strip(),
                    "resolved_at": now,
                }
            },
        )
        await self.audit.log(
            merchant_id=merchant_id,
            action="TRUSTLOOP_DISPUTE_RESOLVED",
            entity_type="receipt",
            entity_id=receipt_id,
            details={"resolution_note": resolution_note.strip()},
        )
        return _to_receipt_response(updated)

    async def get_public_receipt(self, receipt_token: str) -> PublicReceiptResponse:
        doc = await self.receipts.find_one({"receipt_token": receipt_token}, {"_id": 0})
        if not doc:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Receipt link not found or invalid.",
            )
        return _to_public_response(doc)

    async def acknowledge_public_receipt(
        self, receipt_token: str, note: str | None = None
    ) -> PublicReceiptResponse:
        doc = await self.receipts.find_one({"receipt_token": receipt_token}, {"_id": 0})
        if not doc:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Receipt not found.")
        st = _effective_status(doc)
        if st == "REVOKED":
            raise HTTPException(status_code=status.HTTP_410_GONE, detail="This receipt link was revoked.")
        if st == "EXPIRED":
            raise HTTPException(status_code=status.HTTP_410_GONE, detail="This receipt link has expired.")
        if st == "DISPUTED":
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="This receipt is currently disputed and awaiting merchant review.",
            )
        if st == "ACKNOWLEDGED":
            return _to_public_response(doc)

        now = utc_now()
        ack_note = (note or "").strip() or "Customer acknowledged the displayed transaction record."
        updated = await self.receipts.find_one_and_update(
            {"receipt_token": receipt_token},
            {
                "$set": {
                    "status": "ACKNOWLEDGED",
                    "acknowledgement_note": ack_note,
                    "acknowledged_at": now,
                    "updated_at": now,
                }
            },
            projection={"_id": 0},
            return_document=ReturnDocument.AFTER,
        )
        await self.acks.insert_one(
            {
                "ack_id": generate_id("ack"),
                "receipt_id": doc["receipt_id"],
                "receipt_token": receipt_token,
                "merchant_id": doc["merchant_id"],
                "transaction_id": doc["transaction_id"],
                "note": ack_note,
                "created_at": now,
            }
        )
        await self.audit.log(
            merchant_id=doc["merchant_id"],
            action="TRUSTLOOP_CUSTOMER_ACKNOWLEDGED",
            entity_type="receipt",
            entity_id=doc["receipt_id"],
            details={"transaction_id": doc["transaction_id"], "note": ack_note},
        )
        return _to_public_response(updated)

    async def dispute_public_receipt(
        self, receipt_token: str, reason: str
    ) -> PublicReceiptResponse:
        doc = await self.receipts.find_one({"receipt_token": receipt_token}, {"_id": 0})
        if not doc:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Receipt not found.")
        st = _effective_status(doc)
        if st in ("REVOKED", "EXPIRED"):
            raise HTTPException(
                status_code=status.HTTP_410_GONE,
                detail="This receipt link is no longer active.",
            )

        now = utc_now()
        clean_reason = reason.strip()
        updated = await self.receipts.find_one_and_update(
            {"receipt_token": receipt_token},
            {
                "$set": {
                    "status": "DISPUTED",
                    "dispute_reason": clean_reason,
                    "disputed_at": now,
                    "updated_at": now,
                }
            },
            projection={"_id": 0},
            return_document=ReturnDocument.AFTER,
        )
        await self.disputes.insert_one(
            {
                "dispute_id": generate_id("disp"),
                "receipt_id": doc["receipt_id"],
                "receipt_token": receipt_token,
                "merchant_id": doc["merchant_id"],
                "transaction_id": doc["transaction_id"],
                "customer_id": doc["customer_id"],
                "reason": clean_reason,
                "status": "OPEN",
                "created_at": now,
            }
        )
        await self.audit.log(
            merchant_id=doc["merchant_id"],
            action="TRUSTLOOP_DISPUTE_REPORTED",
            entity_type="receipt",
            entity_id=doc["receipt_id"],
            details={"transaction_id": doc["transaction_id"], "reason": clean_reason},
        )
        return _to_public_response(updated)
