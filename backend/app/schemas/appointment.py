from pydantic import BaseModel, Field
from typing import Optional, Dict
from datetime import datetime
from enum import Enum

class AppointmentStatus(str, Enum):
    SCHEDULED = "scheduled"
    CONFIRMED = "confirmed"
    IN_PROGRESS = "in-progress"
    COMPLETED = "completed"
    CANCELLED = "cancelled"
    NO_SHOW = "no-show"

class AppointmentBase(BaseModel):
    patient_id: str
    doctor_id: str
    appointment_time: datetime
    duration: int = Field(30, ge=15, le=120)
    status: AppointmentStatus = AppointmentStatus.SCHEDULED
    type: Optional[str] = None
    priority: int = Field(5, ge=1, le=10)
    symptoms: Optional[str] = None
    diagnosis: Optional[str] = None
    prescription: Optional[Dict] = None
    notes: Optional[str] = None
    is_emergency: bool = False

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentUpdate(AppointmentBase):
    patient_id: Optional[str] = None
    doctor_id: Optional[str] = None
    appointment_time: Optional[datetime] = None
    status: Optional[AppointmentStatus] = None

class AppointmentResponse(AppointmentBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True