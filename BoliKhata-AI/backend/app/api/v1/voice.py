from fastapi import APIRouter, Depends
from pymongo.asynchronous.database import AsyncDatabase

from app.database.mongodb import get_database
from app.middleware.auth_dep import get_current_merchant
from app.schemas.voice import VoiceInterpretRequest, VoiceInterpretResponse
from app.services.voice_service import VoiceService

router = APIRouter(prefix="/voice", tags=["voice"])


@router.post("/interpret", response_model=VoiceInterpretResponse)
async def interpret_voice(
    payload: VoiceInterpretRequest,
    merchant: dict = Depends(get_current_merchant),
    db: AsyncDatabase = Depends(get_database),
):
    return await VoiceService(db).interpret(merchant["user_id"], payload)
