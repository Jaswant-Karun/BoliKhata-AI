import asyncio
import os
import sys
import uuid
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

os.environ["MONGODB_DB_NAME"] = "bolikhata_ai_trustloop_test"

from app.core.config import settings  # noqa: E402
from app.database.mongodb import (  # noqa: E402
    close_mongo_client,
    ensure_collections_and_indexes,
    get_database,
)
from app.main import app  # noqa: E402


@pytest.fixture(scope="module")
def client():
    settings.mongodb_db_name = "bolikhata_ai_trustloop_test"

    async def _reset():
        db = get_database()
        await db.client.drop_database("bolikhata_ai_trustloop_test")
        await ensure_collections_and_indexes(db)
        await close_mongo_client()

    asyncio.run(_reset())
    with TestClient(app) as c:
        yield c
    asyncio.run(_reset())


def test_trustloop_receipt_ack_dispute_revoke_and_pulse(client: TestClient):
    # 1. Register merchant
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "name": "TrustLoop Merchant",
            "email": "trustloop_test@example.com",
            "password": "Password123!",
            "business_name": "Kaveri Kirana",
            "preferred_language": "en-IN",
        },
    )
    assert reg.status_code == 201
    headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

    # 2. Create customer Ravi & confirm ₹500 credit
    cust = client.post("/api/v1/customers", headers=headers, json={"name": "Ravi"}).json()
    c1 = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_id": cust["customer_id"],
            "customer_name": "Ravi",
            "transaction_type": "CREDIT",
            "amount": 500,
            "idempotency_key": str(uuid.uuid4()),
        },
    )
    assert c1.status_code in (200, 201)
    c1_data = c1.json()
    token1 = c1_data["receipt_token"]
    assert token1

    # 3. Duplicate preview warning when previewing same ₹500 credit again
    dup_prev = client.post(
        "/api/v1/transactions/preview",
        headers=headers,
        json={
            "customer_id": cust["customer_id"],
            "customer_name": "Ravi",
            "transaction_type": "CREDIT",
            "amount": 500,
        },
    ).json()
    assert dup_prev["duplicate_warning"] is not None

    # 4. Public receipt GET (no auth) must not expose merchant_id or customer_id
    pub_res = client.get(f"/api/v1/trustloop/public/{token1}")
    assert pub_res.status_code == 200
    pub = pub_res.json()
    assert pub["merchant_business_name"] == "Kaveri Kirana"
    assert pub["amount"] == 500.0
    assert pub["status"] == "AWAITING_ACK"
    assert "merchant_id" not in pub
    assert "customer_id" not in pub

    # 5. Customer acknowledges receipt
    ack_res = client.post(f"/api/v1/trustloop/public/{token1}/acknowledge")
    assert ack_res.status_code == 200
    assert ack_res.json()["status"] == "ACKNOWLEDGED"

    # 6. Second transaction -> customer disputes receipt -> merchant resolves dispute
    c2 = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_id": cust["customer_id"],
            "customer_name": "Ravi",
            "transaction_type": "CREDIT",
            "amount": 500,
            "idempotency_key": str(uuid.uuid4()),
        },
    ).json()
    token2 = c2["receipt_token"]
    receipt2_id = c2["receipt_id"]

    disp = client.post(
        f"/api/v1/trustloop/public/{token2}/dispute",
        json={"reason": "Thought amount was 400"},
    )
    assert disp.status_code == 200
    assert disp.json()["status"] == "DISPUTED"

    # Merchant checks TrustLoop summary & reconciliation
    tl = client.get("/api/v1/trustloop", headers=headers).json()
    assert tl["acknowledged_count"] == 1
    assert tl["disputed_count"] == 1
    assert tl["customer_reconciliation"][0]["outstanding_balance"] == 1000.0

    # Merchant resolves dispute
    res_disp = client.post(
        f"/api/v1/trustloop/receipts/{receipt2_id}/resolve",
        headers=headers,
        json={"resolution_note": "Verified bill copy with Ravi"},
    )
    assert res_disp.status_code == 200
    assert res_disp.json()["status"] == "ACKNOWLEDGED"

    # 7. Business Pulse detects pending balance & duplicate candidate pair
    pulse = client.get("/api/v1/reports/pulse", headers=headers).json()
    assert pulse["total_outstanding"] == 1000.0
    assert len(pulse["duplicate_candidates"]) >= 1
    assert len(pulse["insights"]) >= 1

    # 8. Third transaction -> revoke link -> public acknowledge returns 410 Gone
    c3 = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_id": cust["customer_id"],
            "customer_name": "Ravi",
            "transaction_type": "REPAYMENT",
            "amount": 200,
            "idempotency_key": str(uuid.uuid4()),
        },
    ).json()
    rev = client.post(
        f"/api/v1/trustloop/receipts/{c3['receipt_id']}/revoke",
        headers=headers,
    )
    assert rev.status_code == 200
    assert rev.json()["status"] == "REVOKED"
    assert client.post(f"/api/v1/trustloop/public/{c3['receipt_token']}/acknowledge").status_code == 410
