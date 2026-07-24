from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from enum import Enum


class QueueStatus(str, Enum):
    WAITING = "waiting"
    CALLED = "called"
    IN_CONSULTATION = "in-consultation"
    COMPLETED = "completed"
    LEFT = "left-without-see"


class QueueItemBase(BaseModel):
    patient_id: str
    department: Optional[str] = None
    priority_score: int = Field(default=5, ge=1, le=10)
    estimated_wait_time: Optional[int] = None
    status: QueueStatus = QueueStatus.WAITING
    assigned_doctor_id: Optional[str] = None
    notes: Optional[str] = None


class QueueItemCreate(QueueItemBase):
    pass


class QueueItemUpdate(BaseModel):
    patient_id: Optional[str] = None
    department: Optional[str] = None
    priority_score: Optional[int] = Field(default=None, ge=1, le=10)
    estimated_wait_time: Optional[int] = None
    status: Optional[QueueStatus] = None
    assigned_doctor_id: Optional[str] = None
    notes: Optional[str] = None


class QueueItemResponse(QueueItemBase):
    id: str
    entry_time: datetime
    called_time: Optional[datetime] = None
    completed_time: Optional[datetime] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = {
        "from_attributes": True
    }


class PriorityUpdate(BaseModel):
    priority: int = Field(..., ge=1, le=10)


# Backward compatibility
QueueItem = QueueItemResponse