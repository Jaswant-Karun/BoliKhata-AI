import asyncio
import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

os.environ["MONGODB_DB_NAME"] = "bolikhata_ai_v1_test"

from app.core.config import settings  # noqa: E402
from app.database.mongodb import (  # noqa: E402
    close_mongo_client,
    ensure_collections_and_indexes,
    get_database,
)
from app.main import app  # noqa: E402


@pytest.fixture(scope="module")
def client():
    settings.mongodb_db_name = "bolikhata_ai_v1_test"

    async def _reset():
        db = get_database()
        await db.client.drop_database("bolikhata_ai_v1_test")
        await ensure_collections_and_indexes(db)
        await close_mongo_client()

    asyncio.run(_reset())
    with TestClient(app) as c:
        yield c
    asyncio.run(_reset())


def test_v1_health_and_swagger_docs(client: TestClient):
    assert client.get("/api/v1/health").json()["database"] == "connected"
    assert client.get("/api/v1/health/ready").status_code == 200
    assert client.get("/docs").status_code == 200
    openapi = client.get("/openapi.json")
    assert openapi.status_code == 200
    assert "/api/v1/transactions/confirm" in openapi.json()["paths"]


def test_full_v1_financial_voice_and_isolation_flow(client: TestClient):
    # Register Merchant A
    reg_a = client.post(
        "/api/v1/auth/register",
        json={
            "name": "Merchant A",
            "email": "merchanta@bolikhata.in",
            "password": "Password123!",
        },
    )
    assert reg_a.status_code == 201
    headers_a = {"Authorization": f"Bearer {reg_a.json()['access_token']}"}

    # Voice interpret: Add 500 rupees credit to Ravi
    interp = client.post(
        "/api/v1/voice/interpret",
        headers=headers_a,
        json={"transcript": "Add 500 rupees credit to Ravi", "language": "en-IN", "confidence": 0.95},
    )
    assert interp.status_code == 200
    assert interp.json()["intent"] == "ADD_CREDIT"
    assert interp.json()["amount"] == 500.0
    assert interp.json()["customer_name"] == "Ravi"

    # Low confidence -> UNCLEAR
    unclear = client.post(
        "/api/v1/voice/interpret",
        headers=headers_a,
        json={"transcript": "Add 500 to Ravi", "language": "en-IN", "confidence": 0.2},
    )
    assert unclear.status_code == 200
    assert unclear.json()["intent"] == "UNCLEAR"
    assert unclear.json()["needs_clarification"] is True

    # Preview credit
    preview = client.post(
        "/api/v1/transactions/preview",
        headers=headers_a,
        json={
            "customer_name": "Ravi",
            "transaction_type": "CREDIT",
            "amount": 500,
        },
    )
    assert preview.status_code == 200
    assert preview.json()["projected_balance"] == 500.0

    # Confirm credit
    confirm = client.post(
        "/api/v1/transactions/confirm",
        headers=headers_a,
        json={
            "customer_name": "Ravi",
            "transaction_type": "CREDIT",
            "amount": 500,
            "idempotency_key": "idem-credit-001",
        },
    )
    assert confirm.status_code == 200
    assert confirm.json()["customer_balance"] == 500.0
    ravi_id = confirm.json()["transaction"]["customer_id"]

    # Idempotent replay does not double-charge
    replay = client.post(
        "/api/v1/transactions/confirm",
        headers=headers_a,
        json={
            "customer_name": "Ravi",
            "transaction_type": "CREDIT",
            "amount": 500,
            "idempotency_key": "idem-credit-001",
        },
    )
    assert replay.status_code == 200
    assert replay.json()["idempotent_replay"] is True
    assert replay.json()["customer_balance"] == 500.0

    # Invalid zero amount rejected
    bad_amount = client.post(
        "/api/v1/transactions/preview",
        headers=headers_a,
        json={"customer_id": ravi_id, "transaction_type": "CREDIT", "amount": 0},
    )
    assert bad_amount.status_code == 422
    assert bad_amount.json()["error"]["code"] == "VALIDATION_ERROR"

    # Repayment exceeding balance rejected
    over_repay = client.post(
        "/api/v1/transactions/confirm",
        headers=headers_a,
        json={
            "customer_id": ravi_id,
            "transaction_type": "REPAYMENT",
            "amount": 600,
            "idempotency_key": "idem-repay-over",
        },
    )
    assert over_repay.status_code == 400

    # Valid repayment of 200 -> balance becomes 300
    repay = client.post(
        "/api/v1/transactions/confirm",
        headers=headers_a,
        json={
            "customer_id": ravi_id,
            "transaction_type": "REPAYMENT",
            "amount": 200,
            "idempotency_key": "idem-repay-001",
        },
    )
    assert repay.status_code == 200
    assert repay.json()["customer_balance"] == 300.0

    # Voice balance inquiry reads real MongoDB balance
    bal_q = client.post(
        "/api/v1/voice/interpret",
        headers=headers_a,
        json={"transcript": "How much does Ravi owe?", "language": "en-IN"},
    )
    assert bal_q.status_code == 200
    assert bal_q.json()["intent"] == "CHECK_BALANCE"
    assert bal_q.json()["outstanding_balance"] == 300.0

    # Customer balance, Ledger & Reports endpoints
    assert client.get(f"/api/v1/customers/{ravi_id}/balance", headers=headers_a).json()["outstanding_balance"] == 300.0
    ledger = client.get(f"/api/v1/ledger/{ravi_id}", headers=headers_a)
    assert ledger.status_code == 200
    assert len(ledger.json()["transactions"]) == 2

    summary = client.get("/api/v1/reports/summary", headers=headers_a)
    assert summary.status_code == 200
    assert summary.json()["total_outstanding_credit"] == 300.0
    assert summary.json()["total_repaid"] == 200.0
    assert summary.json()["total_credit_issued"] == 500.0

    # Merchant B isolation check
    reg_b = client.post(
        "/api/v1/auth/register",
        json={
            "name": "Merchant B",
            "email": "merchantb@bolikhata.in",
            "password": "Password123!",
        },
    )
    headers_b = {"Authorization": f"Bearer {reg_b.json()['access_token']}"}

    assert client.get(f"/api/v1/ledger/{ravi_id}", headers=headers_b).status_code == 404
    assert client.post(
        "/api/v1/transactions/preview",
        headers=headers_b,
        json={"customer_id": ravi_id, "transaction_type": "CREDIT", "amount": 100},
    ).status_code == 404
    assert client.get("/api/v1/reports/summary", headers=headers_b).json()["total_outstanding_credit"] == 0.0
