from fastapi import APIRouter, Depends, HTTPException, WebSocket
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Dict, Any

from app.core.database import get_db
from app.services.queue_service import QueueService
from app.schemas.queue import QueueItem, QueueStatus, PriorityUpdate

router = APIRouter()

@router.get("/status", response_model=Dict[str, Any])
async def get_queue_status():
    """Get current queue status"""
    service = QueueService()
    return service.get_queue_status()

@router.get("/", response_model=list)
async def get_queue_patients(
    department: str = None,
    limit: int = 50
):
    """Get patients in queue"""
    service = QueueService()
    patients = service.get_queue_patients(department, limit)
    return patients

@router.post("/")
async def add_to_queue(
    patient_id: str,
    priority: int = 5,
    department: str = None
):
    """Add patient to queue"""
    service = QueueService()
    service.enqueue(patient_id, priority, department)
    return {"message": "Patient added to queue", "patient_id": patient_id}

@router.delete("/{patient_id}")
async def remove_from_queue(
    patient_id: str,
    department: str = None
):
    """Remove patient from queue"""
    service = QueueService()
    success = service.dequeue(patient_id, department)
    if not success:
        raise HTTPException(status_code=404, detail="Patient not found in queue")
    return {"message": "Patient removed from queue"}

@router.put("/{patient_id}/promote")
async def promote_patient(
    patient_id: str,
    priority_update: PriorityUpdate
):
    """Promote patient to higher priority"""
    service = QueueService()
    success = service.promote_patient(patient_id, priority_update.priority)
    if not success:
        raise HTTPException(status_code=404, detail="Patient not found in queue")
    return {"message": "Patient promoted successfully", "new_priority": priority_update.priority}

@router.get("/position/{patient_id}")
async def get_queue_position(
    patient_id: str
):
    """Get patient's position in queue"""
    service = QueueService()
    position = service.get_queue_position(patient_id)
    if position == -1:
        raise HTTPException(status_code=404, detail="Patient not found in queue")
    return {"patient_id": patient_id, "position": position}

@router.post("/next")
async def call_next_patient(
    department: str = None
):
    """Get next patient from queue"""
    service = QueueService()
    patient = service.dequeue(department)
    if not patient:
        return {"message": "Queue is empty"}
    return {"patient": patient, "message": "Patient called for consultation"}