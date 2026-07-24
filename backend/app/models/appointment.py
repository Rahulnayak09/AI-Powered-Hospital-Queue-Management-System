from sqlalchemy import Column, String, Integer, DateTime, Boolean, JSON, ForeignKey, Enum
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base
import uuid
import enum

class AppointmentStatus(enum.Enum):
    SCHEDULED = "scheduled"
    CONFIRMED = "confirmed"
    IN_PROGRESS = "in-progress"
    COMPLETED = "completed"
    CANCELLED = "cancelled"
    NO_SHOW = "no-show"

class Appointment(Base):
    __tablename__ = "appointments"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id"), nullable=False)
    doctor_id = Column(UUID(as_uuid=True), ForeignKey("doctors.id"), nullable=False)
    appointment_time = Column(DateTime, nullable=False)
    duration = Column(Integer, default=30)  # minutes
    status = Column(Enum(AppointmentStatus), default=AppointmentStatus.SCHEDULED)
    type = Column(String(50))
    priority = Column(Integer, default=5)
    symptoms = Column(String(500))
    diagnosis = Column(String(500))
    prescription = Column(JSON)
    notes = Column(String(1000))
    is_emergency = Column(Boolean, default=False)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    
    # Relationships
    patient = relationship("Patient", back_populates="appointments")
    doctor = relationship("Doctor", back_populates="appointments")
    
    def to_dict(self):
        return {
            "id": str(self.id),
            "patient_id": str(self.patient_id),
            "doctor_id": str(self.doctor_id),
            "appointment_time": self.appointment_time.isoformat() if self.appointment_time else None,
            "duration": self.duration,
            "status": self.status.value if self.status else None,
            "type": self.type,
            "priority": self.priority,
            "symptoms": self.symptoms,
            "diagnosis": self.diagnosis,
            "prescription": self.prescription,
            "notes": self.notes,
            "is_emergency": self.is_emergency,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }