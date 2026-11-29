from pymongo.asynchronous.database import AsyncDatabase

from app.utils.ids import generate_id, utc_now


class AuditRepository:
    def __init__(self, db: AsyncDatabase):
        self.db = db

    async def log(
        self,
        merchant_id: str,
        action: str,
        entity_type: str,
        entity_id: str,
        details: dict,
    ) -> None:
        await self.db.audit_logs.insert_one(
            {
                "log_id": generate_id("log"),
                "merchant_id": merchant_id,
                "action": action,
                "entity_type": entity_type,
                "entity_id": entity_id,
                "details": details,
                "created_at": utc_now(),
            }
        )

    async def record_notification(
        self, merchant_id: str, channel: str, message: str, status: str = "SENT"
    ) -> None:
        await self.db.notification_records.insert_one(
            {
                "notification_id": generate_id("notif"),
                "merchant_id": merchant_id,
                "channel": channel,
                "message": message,
                "status": status,
                "created_at": utc_now(),
            }
        )
