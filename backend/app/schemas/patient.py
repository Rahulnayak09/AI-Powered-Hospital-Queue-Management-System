from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict
from datetime import datetime, date

class PatientBase(BaseModel):
    first_name: str = Field(..., min_length=1, max_length=50)
    last_name: str = Field(..., min_length=1, max_length=50)
    date_of_birth: date
    gender: Optional[str] = Field(None, max_length=10)
    phone: str = Field(..., min_length=10, max_length=15)
    email: Optional[EmailStr] = None
    address: Optional[str] = None
    emergency_contact: Optional[Dict] = None
    medical_history: Optional[Dict] = None
    allergies: Optional[List[str]] = []
    chronic_conditions: Optional[List[str]] = []
    priority_score: Optional[int] = Field(5, ge=1, le=10)
    is_emergency: bool = False

class PatientCreate(PatientBase):
    hospital_id: Optional[str] = None

class PatientUpdate(PatientBase):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    date_of_birth: Optional[date] = None
    phone: Optional[str] = None

class PatientResponse(PatientBase):
    id: str
    hospital_id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True