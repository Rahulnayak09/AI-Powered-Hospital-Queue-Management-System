from sqlalchemy import Column, String, Integer, Float, DateTime, Boolean, JSON, Enum
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.core.database import Base
import uuid
import enum

class Patient(Base):
    __tablename__ = "patients"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    hospital_id = Column(String(20), unique=True, nullable=False)
    first_name = Column(String(50), nullable=False)
    last_name = Column(String(50), nullable=False)
    date_of_birth = Column(DateTime, nullable=False)
    gender = Column(String(10))
    phone = Column(String(15), nullable=False)
    email = Column(String(100))
    address = Column(String(200))
    emergency_contact = Column(JSON)
    medical_history = Column(JSON)
    allergies = Column(JSON)  # JSON array
    chronic_conditions = Column(JSON)  # JSON array
    priority_score = Column(Integer, default=5)
    is_emergency = Column(Boolean, default=False)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    
    def to_dict(self):
        return {
            "id": str(self.id),
            "hospital_id": self.hospital_id,
            "first_name": self.first_name,
            "last_name": self.last_name,
            "date_of_birth": self.date_of_birth.isoformat() if self.date_of_birth else None,
            "gender": self.gender,
            "phone": self.phone,
            "email": self.email,
            "address": self.address,
            "emergency_contact": self.emergency_contact,
            "medical_history": self.medical_history,
            "allergies": self.allergies,
            "chronic_conditions": self.chronic_conditions,
            "priority_score": self.priority_score,
            "is_emergency": self.is_emergency,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }