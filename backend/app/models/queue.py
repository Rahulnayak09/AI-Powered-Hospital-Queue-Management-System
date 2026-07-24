from sqlalchemy import Column, String, Integer, DateTime, Boolean, ForeignKey, Enum
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base
import uuid
import enum

class QueueStatus(enum.Enum):
    WAITING = "waiting"
    CALLED = "called"
    IN_CONSULTATION = "in-consultation"
    COMPLETED = "completed"
    LEFT = "left-without-see"

class QueueItem(Base):
    __tablename__ = "queue_items"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id"), nullable=False)
    department = Column(String(100))
    priority_score = Column(Integer, default=5)
    entry_time = Column(DateTime, server_default=func.now())
    estimated_wait_time = Column(Integer)  # minutes
    status = Column(Enum(QueueStatus), default=QueueStatus.WAITING)
    assigned_doctor_id = Column(UUID(as_uuid=True), ForeignKey("doctors.id"), nullable=True)
    called_time = Column(DateTime, nullable=True)
    completed_time = Column(DateTime, nullable=True)
    notes = Column(String(500))
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())
    
    # Relationships
    patient = relationship("Patient", back_populates="queue_items")
    doctor = relationship("Doctor", back_populates="queue_items")
    
    def to_dict(self):
        return {
            "id": str(self.id),
            "patient_id": str(self.patient_id),
            "department": self.department,
            "priority_score": self.priority_score,
            "entry_time": self.entry_time.isoformat() if self.entry_time else None,
            "estimated_wait_time": self.estimated_wait_time,
            "status": self.status.value if self.status else None,
            "assigned_doctor_id": str(self.assigned_doctor_id) if self.assigned_doctor_id else None,
            "called_time": self.called_time.isoformat() if self.called_time else None,
            "completed_time": self.completed_time.isoformat() if self.completed_time else None,
            "notes": self.notes,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }