from fastapi import APIRouter, Depends
from fastapi.responses import PlainTextResponse
from pymongo.asynchronous.database import AsyncDatabase

from app.database.mongodb import get_database
from app.middleware.auth_dep import get_current_merchant
from app.schemas.report import BusinessSummaryResponse
from app.services.pulse_service import BusinessPulseResponse, BusinessPulseService
from app.services.report_service import ReportService

router = APIRouter(prefix="/reports", tags=["reports"])


@router.get("/summary", response_model=BusinessSummaryResponse)
async def get_business_summary(
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await ReportService(db).get_summary(merchant["user_id"])


@router.get("/pulse", response_model=BusinessPulseResponse)
async def get_business_pulse(
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await BusinessPulseService(db).get_pulse(merchant["user_id"])


@router.get("/export.csv")
async def export_reports_csv(
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    csv_content = await ReportService(db).export_csv(merchant["user_id"])
    return PlainTextResponse(
        content=csv_content,
        media_type="text/csv",
        headers={"Content-Disposition": 'attachment; filename="bolikhata-ledger.csv"'},
    )
