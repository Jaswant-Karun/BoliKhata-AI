from fastapi import APIRouter, Depends, status
from pymongo.database import Database

from app.database.mongodb import get_database
from app.middleware.auth_dep import get_current_merchant
from app.schemas.auth import (
    AuthTokenResponse,
    LoginRequest,
    LogoutRequest,
    MessageResponse,
    OnboardingRequest,
    ProfileUpdateRequest,
    RefreshRequest,
    RegisterRequest,
    UserPublic,
)
from app.services.auth_service import (
    _to_user_public,
    complete_onboarding,
    login_merchant,
    logout_merchant,
    refresh_merchant_session,
    register_merchant,
    update_profile,
)

router = APIRouter(prefix="/auth", tags=["authentication"])


@router.post("/register", response_model=AuthTokenResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, db: Database = Depends(get_database)) -> AuthTokenResponse:
    return register_merchant(db, payload)


@router.post("/login", response_model=AuthTokenResponse)
def login(payload: LoginRequest, db: Database = Depends(get_database)) -> AuthTokenResponse:
    return login_merchant(db, payload)


@router.post("/refresh", response_model=AuthTokenResponse)
def refresh(payload: RefreshRequest, db: Database = Depends(get_database)) -> AuthTokenResponse:
    return refresh_merchant_session(db, payload.refresh_token)


@router.post("/logout", response_model=MessageResponse)
def logout(
    payload: LogoutRequest,
    merchant: dict = Depends(get_current_merchant),
    db: Database = Depends(get_database),
) -> MessageResponse:
    logout_merchant(db, merchant["user_id"], payload.refresh_token)
    return MessageResponse(message="Logged out successfully.")


@router.get("/me", response_model=UserPublic)
def get_me(merchant: dict = Depends(get_current_merchant)) -> UserPublic:
    return _to_user_public(merchant)


@router.post("/onboarding", response_model=UserPublic)
def onboarding(
    payload: OnboardingRequest,
    merchant: dict = Depends(get_current_merchant),
    db: Database = Depends(get_database),
) -> UserPublic:
    return complete_onboarding(db, merchant["user_id"], payload)


@router.patch("/profile", response_model=UserPublic)
def patch_profile(
    payload: ProfileUpdateRequest,
    merchant: dict = Depends(get_current_merchant),
    db: Database = Depends(get_database),
) -> UserPublic:
    return update_profile(db, merchant["user_id"], payload)
