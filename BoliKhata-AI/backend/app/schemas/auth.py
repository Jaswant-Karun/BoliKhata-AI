from datetime import datetime
from typing import Literal

from pydantic import BaseModel, EmailStr, Field

SupportedLanguage = Literal["en-IN", "ta-IN", "hi-IN", "te-IN", "kn-IN", "ml-IN"]
BusinessCategory = Literal[
    "Kirana Store",
    "Street Vendor",
    "Retail Shop",
    "Wholesale",
    "Services",
    "Other",
]


class RegisterRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=80)
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)
    business_name: str | None = Field(default=None, max_length=100)
    preferred_language: SupportedLanguage = "en-IN"


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=1, max_length=128)


class RefreshRequest(BaseModel):
    refresh_token: str = Field(..., min_length=10)


class LogoutRequest(BaseModel):
    refresh_token: str | None = None


class OnboardingRequest(BaseModel):
    business_name: str = Field(..., min_length=2, max_length=100)
    business_category: BusinessCategory
    preferred_language: SupportedLanguage = "en-IN"
    location: str | None = Field(default=None, max_length=120)


class ProfileUpdateRequest(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=80)
    business_name: str | None = Field(default=None, min_length=2, max_length=100)
    business_category: BusinessCategory | None = None
    preferred_language: SupportedLanguage | None = None
    location: str | None = Field(default=None, max_length=120)


class UserPublic(BaseModel):
    user_id: str
    name: str
    email: str
    business_name: str | None = None
    business_category: str | None = None
    preferred_language: str = "en-IN"
    location: str | None = None
    onboarding_completed: bool = False
    is_demo: bool = False
    created_at: datetime


class AuthTokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: UserPublic


class MessageResponse(BaseModel):
    message: str
