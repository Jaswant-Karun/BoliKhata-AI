from fastapi import HTTPException, status
from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import DuplicateKeyError

from app.core.security import (
    create_access_token,
    create_refresh_token,
    decode_token,
    hash_password,
    hash_token,
    verify_password,
)
from app.schemas.auth import (
    AuthTokenResponse,
    LoginRequest,
    OnboardingRequest,
    ProfileUpdateRequest,
    RegisterRequest,
    UserPublic,
)
from app.utils.ids import generate_id, utc_now


def _to_user_public(doc: dict) -> UserPublic:
    return UserPublic(
        user_id=doc["user_id"],
        name=doc["name"],
        email=doc["email"],
        business_name=doc.get("business_name"),
        business_category=doc.get("business_category"),
        preferred_language=doc.get("preferred_language", "en-IN"),
        location=doc.get("location"),
        onboarding_completed=doc.get("onboarding_completed", False),
        is_demo=doc.get("is_demo", False),
        created_at=doc["created_at"],
    )


async def _issue_session_tokens(db: AsyncDatabase, user_doc: dict) -> AuthTokenResponse:
    access_token = create_access_token(user_doc["user_id"], user_doc["email"])
    refresh_token, refresh_hash, expires_at = create_refresh_token(user_doc["user_id"])

    await db.sessions.insert_one(
        {
            "session_id": generate_id("sess"),
            "user_id": user_doc["user_id"],
            "token_hash": refresh_hash,
            "revoked": False,
            "expires_at": expires_at,
            "created_at": utc_now(),
        }
    )

    return AuthTokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=_to_user_public(user_doc),
    )


async def _write_audit_log(
    db: AsyncDatabase, merchant_id: str, action: str, details: dict
) -> None:
    await db.audit_logs.insert_one(
        {
            "log_id": generate_id("log"),
            "merchant_id": merchant_id,
            "action": action,
            "entity_type": "merchant",
            "entity_id": merchant_id,
            "details": details,
            "created_at": utc_now(),
        }
    )


async def register_merchant(db: AsyncDatabase, payload: RegisterRequest) -> AuthTokenResponse:
    normalized_email = payload.email.strip().lower()
    if await db.users.find_one({"email": normalized_email}):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )

    now = utc_now()
    user_doc = {
        "user_id": generate_id("usr"),
        "name": payload.name.strip(),
        "email": normalized_email,
        "password_hash": hash_password(payload.password),
        "business_name": payload.business_name.strip() if payload.business_name else None,
        "business_category": None,
        "preferred_language": payload.preferred_language,
        "location": None,
        "onboarding_completed": False,
        "is_demo": False,
        "created_at": now,
        "updated_at": now,
    }

    try:
        await db.users.insert_one(user_doc)
    except DuplicateKeyError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        ) from exc

    await _write_audit_log(
        db, user_doc["user_id"], "MERCHANT_REGISTERED", {"email": normalized_email}
    )
    return await _issue_session_tokens(db, user_doc)


async def login_merchant(db: AsyncDatabase, payload: LoginRequest) -> AuthTokenResponse:
    normalized_email = payload.email.strip().lower()
    user_doc = await db.users.find_one({"email": normalized_email})
    if not user_doc or not verify_password(payload.password, user_doc["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    await _write_audit_log(
        db, user_doc["user_id"], "MERCHANT_LOGIN", {"email": normalized_email}
    )
    return await _issue_session_tokens(db, user_doc)


async def refresh_merchant_session(
    db: AsyncDatabase, refresh_token: str
) -> AuthTokenResponse:
    payload = decode_token(refresh_token, expected_type="refresh")
    user_id = payload["sub"]
    token_digest = hash_token(refresh_token)

    session = await db.sessions.find_one(
        {"token_hash": token_digest, "user_id": user_id, "revoked": False}
    )
    if not session:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh session is invalid or has been revoked.",
        )

    user_doc = await db.users.find_one({"user_id": user_id})
    if not user_doc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Merchant account not found.",
        )

    await db.sessions.update_one({"_id": session["_id"]}, {"$set": {"revoked": True}})
    return await _issue_session_tokens(db, user_doc)


async def logout_merchant(
    db: AsyncDatabase, user_id: str, refresh_token: str | None
) -> None:
    if refresh_token:
        await db.sessions.update_one(
            {"token_hash": hash_token(refresh_token), "user_id": user_id},
            {"$set": {"revoked": True}},
        )
    else:
        await db.sessions.update_many(
            {"user_id": user_id, "revoked": False},
            {"$set": {"revoked": True}},
        )


async def complete_onboarding(
    db: AsyncDatabase, user_id: str, payload: OnboardingRequest
) -> UserPublic:
    now = utc_now()
    updated = await db.users.find_one_and_update(
        {"user_id": user_id},
        {
            "$set": {
                "business_name": payload.business_name.strip(),
                "business_category": payload.business_category,
                "preferred_language": payload.preferred_language,
                "location": payload.location.strip() if payload.location else None,
                "onboarding_completed": True,
                "updated_at": now,
            }
        },
        return_document=ReturnDocument.AFTER,
    )
    if not updated:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")

    await _write_audit_log(
        db,
        user_id,
        "MERCHANT_ONBOARDED",
        {"preferred_language": payload.preferred_language},
    )
    return _to_user_public(updated)


async def update_profile(
    db: AsyncDatabase, user_id: str, payload: ProfileUpdateRequest
) -> UserPublic:
    updates: dict = {"updated_at": utc_now()}
    if payload.name is not None:
        updates["name"] = payload.name.strip()
    if payload.business_name is not None:
        updates["business_name"] = payload.business_name.strip()
    if payload.business_category is not None:
        updates["business_category"] = payload.business_category
    if payload.preferred_language is not None:
        updates["preferred_language"] = payload.preferred_language
    if payload.location is not None:
        updates["location"] = payload.location.strip() or None

    updated = await db.users.find_one_and_update(
        {"user_id": user_id},
        {"$set": updates},
        return_document=ReturnDocument.AFTER,
    )
    if not updated:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")
    return _to_user_public(updated)
