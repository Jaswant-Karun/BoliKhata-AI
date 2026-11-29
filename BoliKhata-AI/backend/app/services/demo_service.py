import time
from collections import defaultdict, deque

from fastapi import HTTPException, status
from pymongo.asynchronous.database import AsyncDatabase

from app.core.security import hash_password
from app.schemas.auth import AuthTokenResponse
from app.services.auth_service import _issue_session_tokens, _write_audit_log
from app.utils.ids import generate_id, utc_now

DEMO_MERCHANT_ID = "usr_demo_bolikhata"
DEMO_MERCHANT_EMAIL = "demo@bolikhata.local"

# Simple per-IP sliding window rate limiter for public demo token issuance
_DEMO_RATE_WINDOW_SEC = 60.0
_DEMO_RATE_MAX_REQUESTS = 30
_demo_requests: dict[str, deque[float]] = defaultdict(deque)


def check_demo_rate_limit(client_ip: str) -> None:
    now = time.monotonic()
    bucket = _demo_requests[client_ip or "unknown"]
    while bucket and (now - bucket[0]) > _DEMO_RATE_WINDOW_SEC:
        bucket.popleft()
    if len(bucket) >= _DEMO_RATE_MAX_REQUESTS:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many demo session requests. Please wait a moment and try again.",
        )
    bucket.append(now)


DEMO_CUSTOMERS_SEED = [
    {
        "name": "Ravi",
        "phone": "+91 98765 43210",
        "notes": "Regular kirana customer (Demo)",
        "credit": 1000.0,
        "repaid": 200.0,
        "txs": [
            ("CREDIT", 1000.0, "Monthly groceries & rice bag (Demo)"),
            ("REPAYMENT", 200.0, "Partial cash repayment (Demo)"),
        ],
    },
    {
        "name": "Kumar",
        "phone": "+91 98765 43211",
        "notes": "Daily provisions account (Demo)",
        "credit": 650.0,
        "repaid": 0.0,
        "txs": [
            ("CREDIT", 650.0, "Cooking oil & pulses (Demo)"),
        ],
    },
    {
        "name": "Priya",
        "phone": "+91 98765 43212",
        "notes": "Household supplies (Demo)",
        "credit": 450.0,
        "repaid": 150.0,
        "txs": [
            ("CREDIT", 450.0, "Tea, sugar & snacks (Demo)"),
            ("REPAYMENT", 150.0, "UPI repayment (Demo)"),
        ],
    },
    {
        "name": "Suresh",
        "phone": "+91 98765 43213",
        "notes": "Settled account (Demo)",
        "credit": 500.0,
        "repaid": 500.0,
        "txs": [
            ("CREDIT", 500.0, "Dairy & bread (Demo)"),
            ("REPAYMENT", 500.0, "Settled in full (Demo)"),
        ],
    },
    {
        "name": "Meena",
        "phone": "+91 98765 43214",
        "notes": "Weekly account (Demo)",
        "credit": 350.0,
        "repaid": 0.0,
        "txs": [
            ("CREDIT", 350.0, "Vegetables & staples (Demo)"),
        ],
    },
]


async def _seed_demo_records(db: AsyncDatabase) -> None:
    now = utc_now()
    for item in DEMO_CUSTOMERS_SEED:
        customer_id = generate_id("cust")
        outstanding = round(item["credit"] - item["repaid"], 2)
        await db.customers.insert_one(
            {
                "customer_id": customer_id,
                "merchant_id": DEMO_MERCHANT_ID,
                "name": item["name"],
                "normalized_name": item["name"].lower(),
                "phone": item["phone"],
                "notes": item["notes"],
                "total_credit": item["credit"],
                "total_repaid": item["repaid"],
                "outstanding_balance": outstanding,
                "created_at": now,
                "updated_at": now,
            }
        )
        for tx_type, amount, desc in item["txs"]:
            await db.transactions.insert_one(
                {
                    "transaction_id": generate_id("tx"),
                    "merchant_id": DEMO_MERCHANT_ID,
                    "customer_id": customer_id,
                    "customer_name": item["name"],
                    "transaction_type": tx_type,
                    "amount": amount,
                    "description": desc,
                    "idempotency_key": f"demo_seed_{customer_id}_{tx_type}_{amount}",
                    "is_reversal": False,
                    "reverses_transaction_id": None,
                    "reversed_by_transaction_id": None,
                    "transaction_date": now,
                    "created_at": now,
                }
            )


async def ensure_demo_tenant_seeded(db: AsyncDatabase) -> dict:
    user_doc = await db.users.find_one({"user_id": DEMO_MERCHANT_ID})
    now = utc_now()
    if not user_doc:
        user_doc = {
            "user_id": DEMO_MERCHANT_ID,
            "name": "Demo Merchant",
            "email": DEMO_MERCHANT_EMAIL,
            "password_hash": hash_password(generate_id("demo_pw")),
            "business_name": "BoliKhata Demo Store",
            "business_category": "Kirana Store",
            "preferred_language": "en-IN",
            "location": "Chennai, India",
            "onboarding_completed": True,
            "is_demo": True,
            "created_at": now,
            "updated_at": now,
        }
        await db.users.insert_one(user_doc)

    existing_count = await db.customers.count_documents({"merchant_id": DEMO_MERCHANT_ID})
    if existing_count == 0:
        await _seed_demo_records(db)

    return user_doc


async def login_demo_merchant(db: AsyncDatabase, client_ip: str) -> AuthTokenResponse:
    check_demo_rate_limit(client_ip)
    user_doc = await ensure_demo_tenant_seeded(db)
    await _write_audit_log(
        db, DEMO_MERCHANT_ID, "DEMO_SESSION_STARTED", {"ip": client_ip}
    )
    return await _issue_session_tokens(db, user_doc)


async def reset_demo_tenant(db: AsyncDatabase, merchant: dict) -> dict:
    if not merchant.get("is_demo") or merchant.get("user_id") != DEMO_MERCHANT_ID:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Demo reset is only allowed for the demonstration account.",
        )

    await db.customers.delete_many({"merchant_id": DEMO_MERCHANT_ID})
    await db.transactions.delete_many({"merchant_id": DEMO_MERCHANT_ID})
    await db.notification_records.delete_many({"merchant_id": DEMO_MERCHANT_ID})
    await _seed_demo_records(db)
    await _write_audit_log(db, DEMO_MERCHANT_ID, "DEMO_DATA_RESET", {})
    return {"message": "Demo store data has been reset to its initial sample state."}
