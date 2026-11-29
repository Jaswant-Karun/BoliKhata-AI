import asyncio
import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from pymongo.errors import WriteError

BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

os.environ["MONGODB_DB_NAME"] = "bolikhata_ai_arch_test"

from app.core.config import Settings, settings  # noqa: E402
from app.database.mongodb import (  # noqa: E402
    close_mongo_client,
    ensure_collections_and_indexes,
    get_database,
)
from app.main import app  # noqa: E402
from app.utils.ids import utc_now  # noqa: E402

settings.mongodb_db_name = "bolikhata_ai_arch_test"


@pytest.fixture(scope="module", autouse=True)
def reset_test_db():
    settings.mongodb_db_name = "bolikhata_ai_arch_test"

    async def _setup():
        db = get_database()
        await db.client.drop_database("bolikhata_ai_arch_test")
        await ensure_collections_and_indexes(db)
        await close_mongo_client()

    async def _teardown():
        db = get_database()
        await db.client.drop_database("bolikhata_ai_arch_test")
        await close_mongo_client()

    asyncio.run(_setup())
    yield
    asyncio.run(_teardown())


def test_local_and_atlas_uri_resolution():
    local_cfg = Settings(
        mongodb_mode="local",
        mongodb_local_uri="mongodb://localhost:27017/bolikhata_ai",
        mongodb_uri="",
    )
    assert local_cfg.resolve_mongodb_uri() == "mongodb://localhost:27017/bolikhata_ai"

    atlas_cfg = Settings(
        mongodb_mode="atlas",
        mongodb_atlas_uri="mongodb+srv://user:pass@cluster.mongodb.net/bolikhata_ai",
        mongodb_uri="",
    )
    assert atlas_cfg.resolve_mongodb_uri().startswith("mongodb+srv://")


def test_collections_validators_and_indexes():
    async def _check():
        db = get_database()
        await ensure_collections_and_indexes(db)
        names = set(await db.list_collection_names())
        for required in {
            "users",
            "customers",
            "transactions",
            "audit_logs",
            "notification_records",
        }:
            assert required in names

        # Schema validator rejects invalid transaction amount (<= 0)
        with pytest.raises(WriteError):
            await db.transactions.insert_one(
                {
                    "transaction_id": "tx_invalid_001",
                    "merchant_id": "usr_1",
                    "customer_id": "cust_1",
                    "customer_name": "Ravi",
                    "transaction_type": "CREDIT",
                    "amount": -50.0,
                    "transaction_date": utc_now(),
                    "created_at": utc_now(),
                }
            )

        # Verify key indexes exist
        tx_indexes = await db.transactions.index_information()
        assert any("transaction_id" in idx for idx in tx_indexes)
        assert any("transaction_date" in str(v["key"]) for v in tx_indexes.values())
        await close_mongo_client()

    asyncio.run(_check())


def test_crud_and_persistence_across_backend_restart():
    # Start backend instance #1
    with TestClient(app) as client1:
        reg = client1.post(
            "/api/auth/register",
            json={
                "name": "Restart Test Merchant",
                "email": "persist@kirana.in",
                "password": "StrongPassword123",
            },
        )
        assert reg.status_code == 201
        headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

        # Create
        created = client1.post(
            "/api/customers",
            headers=headers,
            json={"name": "Suresh", "phone": "9876500000"},
        )
        assert created.status_code == 201
        cust_id = created.json()["customer_id"]

        # Update
        updated = client1.patch(
            f"/api/customers/{cust_id}",
            headers=headers,
            json={"name": "Suresh Kumar"},
        )
        assert updated.status_code == 200
        assert updated.json()["name"] == "Suresh Kumar"

    # Simulate backend shutdown & restart with a fresh TestClient #2
    with TestClient(app) as client2:
        login = client2.post(
            "/api/auth/login",
            json={"email": "persist@kirana.in", "password": "StrongPassword123"},
        )
        assert login.status_code == 200
        headers2 = {"Authorization": f"Bearer {login.json()['access_token']}"}

        # Read persisted record after restart
        fetched = client2.get(f"/api/customers/{cust_id}", headers=headers2)
        assert fetched.status_code == 200
        assert fetched.json()["name"] == "Suresh Kumar"

        # Delete
        deleted = client2.delete(f"/api/customers/{cust_id}", headers=headers2)
        assert deleted.status_code == 200
        assert client2.get(f"/api/customers/{cust_id}", headers=headers2).status_code == 404
