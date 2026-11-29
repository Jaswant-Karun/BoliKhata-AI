from fastapi import APIRouter, Depends, Request, status
from pymongo.asynchronous.database import AsyncDatabase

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

from app.services.demo_service import login_demo_merchant, reset_demo_tenant

router = APIRouter(prefix="/auth", tags=["authentication"])


@router.post("/register", response_model=AuthTokenResponse, status_code=status.HTTP_201_CREATED)
async def register(
    payload: RegisterRequest, db: AsyncDatabase = Depends(get_database)
) -> AuthTokenResponse:
    return await register_merchant(db, payload)


@router.post("/login", response_model=AuthTokenResponse)
async def login(
    payload: LoginRequest, db: AsyncDatabase = Depends(get_database)
) -> AuthTokenResponse:
    return await login_merchant(db, payload)


@router.post("/demo", response_model=AuthTokenResponse)
async def demo_login(
    request: Request, db: AsyncDatabase = Depends(get_database)
) -> AuthTokenResponse:
    client_ip = request.client.host if request.client else "unknown"
    return await login_demo_merchant(db, client_ip)


@router.post("/demo/reset", response_model=MessageResponse)
async def demo_reset(
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> MessageResponse:
    res = await reset_demo_tenant(db, merchant)
    return MessageResponse(message=res["message"])


@router.post("/refresh", response_model=AuthTokenResponse)
async def refresh(
    payload: RefreshRequest, db: AsyncDatabase = Depends(get_database)
) -> AuthTokenResponse:
    return await refresh_merchant_session(db, payload.refresh_token)


@router.post("/logout", response_model=MessageResponse)
async def logout(
    payload: LogoutRequest,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> MessageResponse:
    await logout_merchant(db, merchant["user_id"], payload.refresh_token)
    return MessageResponse(message="Logged out successfully.")


@router.get("/me", response_model=UserPublic)
async def get_me(merchant: dict = Depends(get_current_merchant)) -> UserPublic:
    return _to_user_public(merchant)


@router.post("/onboarding", response_model=UserPublic)
async def onboarding(
    payload: OnboardingRequest,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> UserPublic:
    return await complete_onboarding(db, merchant["user_id"], payload)


@router.patch("/profile", response_model=UserPublic)
async def patch_profile(
    payload: ProfileUpdateRequest,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
) -> UserPublic:
    return await update_profile(db, merchant["user_id"], payload)
