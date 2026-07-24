from sqlalchemy import Column, String, Integer, Float, DateTime, Boolean, JSON
from sqlalchemy.sql import func
from app.core.database import Base
import uuid


class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    employee_id = Column(String(20), unique=True, nullable=False)
    first_name = Column(String(50), nullable=False)
    last_name = Column(String(50), nullable=False)
    specialty = Column(String(100), nullable=False)

    # SQLite doesn't support ARRAY
    sub_specialties = Column(JSON, default=list)

    experience_years = Column(Integer, default=0)
    consultation_duration = Column(Integer, default=30)  # minutes
    max_patients_per_day = Column(Integer, default=30)

    department = Column(String(100))
    email = Column(String(100))
    phone = Column(String(15))

    rating = Column(Float, default=0.0)

    # Stored as JSON in SQLite
    availability = Column(JSON, default=dict)

    is_active = Column(Boolean, default=True)

    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())

    def to_dict(self):
        return {
            "id": self.id,
            "employee_id": self.employee_id,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "specialty": self.specialty,
            "sub_specialties": self.sub_specialties,
            "experience_years": self.experience_years,
            "consultation_duration": self.consultation_duration,
            "max_patients_per_day": self.max_patients_per_day,
            "department": self.department,
            "email": self.email,
            "phone": self.phone,
            "rating": self.rating,
            "availability": self.availability,
            "is_active": self.is_active,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }