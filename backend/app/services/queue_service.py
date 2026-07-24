
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, desc
from typing import List, Optional, Dict
from datetime import datetime
from app.models.queue import QueueItem, QueueStatus
from app.schemas.queue import QueueItemCreate, QueueItemUpdate

class QueueService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_queue_patients(self, department: str = None, limit: int = 50) -> List[QueueItem]:
        query = select(QueueItem).where(QueueItem.status == QueueStatus.WAITING)
        if department:
            query = query.where(QueueItem.department == department)
        query = query.order_by(desc(QueueItem.priority_score), QueueItem.entry_time).limit(limit)
        result = await self.db.execute(query)
        return result.scalars().all()

    async def add_to_queue(self, patient_id: str, priority: int = 5, department: str = None) -> QueueItem:
        queue_item = QueueItem(
            patient_id=patient_id,
            priority_score=priority,
            department=department,
            status=QueueStatus.WAITING,
            entry_time=datetime.now()
        )
        self.db.add(queue_item)
        await self.db.commit()
        await self.db.refresh(queue_item)
        return queue_item

    async def remove_from_queue(self, patient_id: str) -> bool:
        query = select(QueueItem).where(
            and_(
                QueueItem.patient_id == patient_id,
                QueueItem.status == QueueStatus.WAITING
            )
        )
        result = await self.db.execute(query)
        queue_item = result.scalar_one_or_none()
        if not queue_item:
            return False
        await self.db.delete(queue_item)
        await self.db.commit()
        return True

    async def promote_patient(self, patient_id: str, new_priority: int) -> Optional[QueueItem]:
        query = select(QueueItem).where(
            and_(
                QueueItem.patient_id == patient_id,
                QueueItem.status == QueueStatus.WAITING
            )
        )
        result = await self.db.execute(query)
        queue_item = result.scalar_one_or_none()
        if not queue_item:
            return None
        queue_item.priority_score = new_priority
        await self.db.commit()
        await self.db.refresh(queue_item)
        return queue_item

    async def get_queue_position(self, patient_id: str) -> int:
        query = select(QueueItem).where(
            and_(
                QueueItem.patient_id == patient_id,
                QueueItem.status == QueueStatus.WAITING
            )
        )
        result = await self.db.execute(query)
        queue_item = result.scalar_one_or_none()
        if not queue_item:
            return -1
        
        # Count patients with higher priority or same priority but earlier entry
        count_query = select(QueueItem).where(
            and_(
                QueueItem.status == QueueStatus.WAITING,
                or_(
                    QueueItem.priority_score > queue_item.priority_score,
                    and_(
                        QueueItem.priority_score == queue_item.priority_score,
                        QueueItem.entry_time < queue_item.entry_time
                    )
                )
            )
        )
        count_result = await self.db.execute(count_query)
        return len(count_result.scalars().all()) + 1

    async def get_queue_status(self) -> Dict:
        total_query = select(QueueItem).where(QueueItem.status == QueueStatus.WAITING)
        total_result = await self.db.execute(total_query)
        total = len(total_result.scalars().all())
        
        return {
            "total_waiting": total,
            "timestamp": datetime.now().isoformat()
        }
