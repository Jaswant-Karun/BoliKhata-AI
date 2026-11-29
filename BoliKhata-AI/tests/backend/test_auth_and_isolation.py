import asyncio
import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

# Ensure backend package is importable
BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

os.environ["MONGODB_DB_NAME"] = "bolikhata_ai_test"

from app.core.config import settings  # noqa: E402
from app.database.mongodb import (  # noqa: E402
    close_mongo_client,
    ensure_collections_and_indexes,
    get_database,
)
from app.main import app  # noqa: E402

settings.mongodb_db_name = "bolikhata_ai_test"


@pytest.fixture(scope="module")
def client():
    settings.mongodb_db_name = "bolikhata_ai_test"

    async def _reset():
        db = get_database()
        await db.client.drop_database("bolikhata_ai_test")
        await ensure_collections_and_indexes(db)
        await close_mongo_client()

    asyncio.run(_reset())
    with TestClient(app) as test_client:
        yield test_client
    asyncio.run(_reset())


def test_health_with_mongodb(client: TestClient):
    res = client.get("/api/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "ok"
    assert body["database"] == "connected"


def test_register_and_duplicate_email_prevention(client: TestClient):
    payload = {
        "name": "Karthik Merchant",
        "email": "karthik@kirana.in",
        "password": "StrongPassword123",
    }
    res = client.post("/api/auth/register", json=payload)
    assert res.status_code == 201
    data = res.json()
    assert data["access_token"]
    assert data["refresh_token"]
    assert data["user"]["email"] == "karthik@kirana.in"
    assert data["user"]["onboarding_completed"] is False

    # Verify password is hashed in MongoDB (never plaintext)
    async def _check_hash():
        from pymongo import AsyncMongoClient

        tmp_client = AsyncMongoClient(settings.resolve_mongodb_uri())
        doc = await tmp_client["bolikhata_ai_test"].users.find_one(
            {"email": "karthik@kirana.in"}
        )
        await tmp_client.close()
        return doc

    stored = asyncio.run(_check_hash())
    assert stored is not None
    assert stored["password_hash"] != "StrongPassword123"
    assert stored["password_hash"].startswith("$2b$")

    # Duplicate email returns 409 Conflict
    dup = client.post("/api/auth/register", json=payload)
    assert dup.status_code == 409


def test_login_invalid_and_valid(client: TestClient):
    bad = client.post(
        "/api/auth/login",
        json={"email": "karthik@kirana.in", "password": "WrongPassword"},
    )
    assert bad.status_code == 401

    ok = client.post(
        "/api/auth/login",
        json={"email": "karthik@kirana.in", "password": "StrongPassword123"},
    )
    assert ok.status_code == 200
    assert ok.json()["access_token"]


def test_protected_routes_and_onboarding_and_profile(client: TestClient):
    # Unauthenticated /me returns 401
    assert client.get("/api/auth/me").status_code == 401

    login_res = client.post(
        "/api/auth/login",
        json={"email": "karthik@kirana.in", "password": "StrongPassword123"},
    ).json()
    headers = {"Authorization": f"Bearer {login_res['access_token']}"}

    # Complete onboarding
    onboard_res = client.post(
        "/api/auth/onboarding",
        headers=headers,
        json={
            "business_name": "Karthik Super Mart",
            "business_category": "Kirana Store",
            "preferred_language": "ta-IN",
            "location": "Chennai",
        },
    )
    assert onboard_res.status_code == 200
    user = onboard_res.json()
    assert user["onboarding_completed"] is True
    assert user["business_name"] == "Karthik Super Mart"
    assert user["preferred_language"] == "ta-IN"

    # Update profile
    patch_res = client.patch(
        "/api/auth/profile",
        headers=headers,
        json={"location": "Madurai", "preferred_language": "en-IN"},
    )
    assert patch_res.status_code == 200
    assert patch_res.json()["location"] == "Madurai"
    assert patch_res.json()["preferred_language"] == "en-IN"


def test_refresh_and_logout_revocation(client: TestClient):
    login_res = client.post(
        "/api/auth/login",
        json={"email": "karthik@kirana.in", "password": "StrongPassword123"},
    ).json()
    refresh_token = login_res["refresh_token"]

    # Refresh rotates token
    refreshed = client.post(
        "/api/auth/refresh", json={"refresh_token": refresh_token}
    )
    assert refreshed.status_code == 200
    new_access = refreshed.json()["access_token"]
    new_refresh = refreshed.json()["refresh_token"]

    # Old refresh token is now revoked
    old_attempt = client.post(
        "/api/auth/refresh", json={"refresh_token": refresh_token}
    )
    assert old_attempt.status_code == 401

    # Logout revokes new refresh token
    logout_res = client.post(
        "/api/auth/logout",
        headers={"Authorization": f"Bearer {new_access}"},
        json={"refresh_token": new_refresh},
    )
    assert logout_res.status_code == 200

    after_logout = client.post(
        "/api/auth/refresh", json={"refresh_token": new_refresh}
    )
    assert after_logout.status_code == 401


def test_merchant_isolation_for_customers_and_transactions(client: TestClient):
    # Unauthenticated requests blocked
    assert client.get("/api/customers").status_code == 401
    assert client.get("/api/transactions").status_code == 401

    # Merchant A logs in and creates a customer
    res_a = client.post(
        "/api/auth/login",
        json={"email": "karthik@kirana.in", "password": "StrongPassword123"},
    ).json()
    headers_a = {"Authorization": f"Bearer {res_a['access_token']}"}

    cust_res = client.post(
        "/api/customers",
        headers=headers_a,
        json={"name": "Ravi", "phone": "9876543210"},
    )
    assert cust_res.status_code == 201
    ravi_id = cust_res.json()["customer_id"]

    # Merchant B registers and logs in
    res_b = client.post(
        "/api/auth/register",
        json={
            "name": "Priya Merchant",
            "email": "priya@store.in",
            "password": "AnotherStrongPassword123",
        },
    ).json()
    headers_b = {"Authorization": f"Bearer {res_b['access_token']}"}

    # Merchant B cannot list or fetch Merchant A's customer
    list_b = client.get("/api/customers", headers=headers_b)
    assert list_b.status_code == 200
    assert list_b.json() == []

    get_b = client.get(f"/api/customers/{ravi_id}", headers=headers_b)
    assert get_b.status_code == 404
