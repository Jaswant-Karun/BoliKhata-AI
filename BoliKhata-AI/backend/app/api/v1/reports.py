from fastapi import APIRouter, Depends
from pymongo.asynchronous.database import AsyncDatabase

from app.database.mongodb import get_database
from app.middleware.auth_dep import get_current_merchant
from app.schemas.report import BusinessSummaryResponse
from app.services.report_service import ReportService

router = APIRouter(prefix="/reports", tags=["reports"])


@router.get("/summary", response_model=BusinessSummaryResponse)
async def get_business_summary(
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await ReportService(db).get_summary(merchant["user_id"])
