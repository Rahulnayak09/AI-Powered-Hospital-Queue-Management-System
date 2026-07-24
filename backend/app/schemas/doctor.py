from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict
from datetime import datetime

class DoctorBase(BaseModel):
    first_name: str = Field(..., min_length=1, max_length=50)
    last_name: str = Field(..., min_length=1, max_length=50)
    specialty: str = Field(..., min_length=1, max_length=100)
    sub_specialties: Optional[List[str]] = []
    experience_years: int = Field(0, ge=0)
    consultation_duration: int = Field(30, ge=15, le=120)
    max_patients_per_day: int = Field(30, ge=1, le=100)
    department: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    rating: Optional[float] = Field(0, ge=0, le=5)
    availability: Optional[Dict] = None
    is_active: bool = True

class DoctorCreate(DoctorBase):
    employee_id: Optional[str] = None

class DoctorUpdate(DoctorBase):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    specialty: Optional[str] = None

class DoctorResponse(DoctorBase):
    id: str
    employee_id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True