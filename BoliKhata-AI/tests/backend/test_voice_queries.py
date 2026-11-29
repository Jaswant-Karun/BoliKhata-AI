import asyncio
import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

os.environ["MONGODB_DB_NAME"] = "bolikhata_ai_bi_test"

from app.core.config import settings  # noqa: E402
from app.database.mongodb import (  # noqa: E402
    close_mongo_client,
    ensure_collections_and_indexes,
    get_database,
)
from app.main import app  # noqa: E402


@pytest.fixture(scope="module")
def client():
    settings.mongodb_db_name = "bolikhata_ai_bi_test"

    async def _reset():
        db = get_database()
        await db.client.drop_database("bolikhata_ai_bi_test")
        await ensure_collections_and_indexes(db)
        await close_mongo_client()

    asyncio.run(_reset())
    with TestClient(app) as c:
        yield c
    asyncio.run(_reset())


def test_voice_bi_queries_and_merchant_isolation(client: TestClient):
    # Register Merchant A
    reg_a = client.post(
        "/api/v1/auth/register",
        json={
            "name": "BI Merchant A",
            "email": "bia@bolikhata.in",
            "password": "StrongPassword123!",
        },
    )
    headers_a = {"Authorization": f"Bearer {reg_a.json()['access_token']}"}

    # Empty state queries
    empty_pending = client.post(
        "/api/v1/voice/interpret",
        headers=headers_a,
        json={"transcript": "Who has pending payments?", "language": "en-IN"},
    )
    assert empty_pending.status_code == 200
    assert empty_pending.json()["intent"] == "LIST_PENDING_PAYMENTS"
    assert empty_pending.json()["query_result"]["count"] == 0

    # Seed real transactions:
    # Ravi: 500 credit, 200 repaid -> 300 due
    ravi_tx = client.post(
        "/api/v1/transactions/confirm",
        headers=headers_a,
        json={
            "customer_name": "Ravi",
            "transaction_type": "CREDIT",
            "amount": 500,
            "idempotency_key": "bi-1",
        },
    ).json()["transaction"]
    client.post(
        "/api/v1/transactions/confirm",
        headers=headers_a,
        json={
            "customer_id": ravi_tx["customer_id"],
            "transaction_type": "REPAYMENT",
            "amount": 200,
            "idempotency_key": "bi-2",
        },
    )

    # Meena: 300 credit, 300 repaid -> 0 due (cleared!)
    meena_tx = client.post(
        "/api/v1/transactions/confirm",
        headers=headers_a,
        json={
            "customer_name": "Meena",
            "transaction_type": "CREDIT",
            "amount": 300,
            "idempotency_key": "bi-3",
        },
    ).json()["transaction"]
    client.post(
        "/api/v1/transactions/confirm",
        headers=headers_a,
        json={
            "customer_id": meena_tx["customer_id"],
            "transaction_type": "REPAYMENT",
            "amount": 300,
            "idempotency_key": "bi-4",
        },
    )

    # 1. How much does Ravi owe?
    q1 = client.post(
        "/api/v1/voice/interpret",
        headers=headers_a,
        json={"transcript": "How much does Ravi owe?", "language": "en-IN"},
    ).json()
    assert q1["intent"] == "CHECK_BALANCE"
    assert q1["outstanding_balance"] == 300.0
    assert q1["query_result"]["total_credit"] == 500.0
    assert q1["query_result"]["total_repaid"] == 200.0

    # 2. Who has pending payments?
    q2 = client.post(
        "/api/v1/voice/interpret",
        headers=headers_a,
        json={"transcript": "Who has pending payments?", "language": "en-IN"},
    ).json()
    assert q2["intent"] == "LIST_PENDING_PAYMENTS"
    assert q2["query_result"]["total_amount"] == 300.0
    assert q2["query_result"]["count"] == 1
    assert q2["query_result"]["customers"][0]["name"] == "Ravi"

    # 3. How much credit did I give today?
    q3 = client.post(
        "/api/v1/voice/interpret",
        headers=headers_a,
        json={"transcript": "How much credit did I give today?", "language": "en-IN"},
    ).json()
    assert q3["intent"] == "TOTAL_CREDIT_PERIOD"
    assert q3["query_result"]["total_amount"] == 800.0
    assert q3["query_result"]["count"] == 2

    # 4. How much repayment did I receive today?
    q4 = client.post(
        "/api/v1/voice/interpret",
        headers=headers_a,
        json={"transcript": "How much repayment did I receive today?", "language": "en-IN"},
    ).json()
    assert q4["intent"] == "TOTAL_REPAYMENT_PERIOD"
    assert q4["query_result"]["total_amount"] == 500.0
    assert q4["query_result"]["count"] == 2

    # 5. Show my recent transactions.
    q5 = client.post(
        "/api/v1/voice/interpret",
        headers=headers_a,
        json={"transcript": "Show my recent transactions.", "language": "en-IN"},
    ).json()
    assert q5["intent"] == "RECENT_TRANSACTIONS"
    assert q5["query_result"]["count"] == 4

    # 6. Which customers have cleared their balances?
    q6 = client.post(
        "/api/v1/voice/interpret",
        headers=headers_a,
        json={"transcript": "Which customers have cleared their balances?", "language": "en-IN"},
    ).json()
    assert q6["intent"] == "LIST_CLEARED_CUSTOMERS"
    assert q6["query_result"]["count"] == 1
    assert q6["query_result"]["customers"][0]["name"] == "Meena"

    # Merchant B isolation: cannot see Merchant A's balances or totals
    reg_b = client.post(
        "/api/v1/auth/register",
        json={
            "name": "BI Merchant B",
            "email": "bib@bolikhata.in",
            "password": "StrongPassword123!",
        },
    )
    headers_b = {"Authorization": f"Bearer {reg_b.json()['access_token']}"}
    q_b = client.post(
        "/api/v1/voice/interpret",
        headers=headers_b,
        json={"transcript": "Who has pending payments?", "language": "en-IN"},
    ).json()
    assert q_b["query_result"]["count"] == 0
    assert q_b["query_result"]["total_amount"] == 0.0
