from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional
from datetime import datetime, date

from app.core.database import get_db
from app.services.appointment_service import AppointmentService
from app.schemas.appointment import AppointmentCreate, AppointmentUpdate, AppointmentResponse

router = APIRouter()

@router.get("/", response_model=List[AppointmentResponse])
async def get_appointments(
    skip: int = 0,
    limit: int = 100,
    patient_id: Optional[str] = None,
    doctor_id: Optional[str] = None,
    status: Optional[str] = None,
    date_from: Optional[date] = None,
    date_to: Optional[date] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get appointments with filters"""
    service = AppointmentService(db)
    return await service.get_appointments(
        skip=skip,
        limit=limit,
        patient_id=patient_id,
        doctor_id=doctor_id,
        status=status,
        date_from=date_from,
        date_to=date_to
    )

@router.get("/slots")
async def get_available_slots(
    doctor_id: str,
    date: date,
    duration: int = 30,
    db: AsyncSession = Depends(get_db)
):
    """Get available time slots for a doctor on a specific date"""
    service = AppointmentService(db)
    return await service.get_available_slots(doctor_id, date, duration)

@router.post("/", response_model=AppointmentResponse)
async def create_appointment(
    appointment_data: AppointmentCreate,
    db: AsyncSession = Depends(get_db)
):
    """Create a new appointment"""
    service = AppointmentService(db)
    
    # Check for conflicts
    if await service.check_conflict(
        appointment_data.doctor_id,
        appointment_data.appointment_time,
        appointment_data.duration
    ):
        raise HTTPException(status_code=409, detail="Time slot is already booked")
    
    return await service.create_appointment(appointment_data)

@router.put("/{appointment_id}", response_model=AppointmentResponse)
async def update_appointment(
    appointment_id: str,
    appointment_data: AppointmentUpdate,
    db: AsyncSession = Depends(get_db)
):
    """Update appointment"""
    service = AppointmentService(db)
    appointment = await service.update_appointment(appointment_id, appointment_data)
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return appointment

@router.delete("/{appointment_id}")
async def cancel_appointment(
    appointment_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Cancel an appointment"""
    service = AppointmentService(db)
    success = await service.cancel_appointment(appointment_id)
    if not success:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return {"message": "Appointment cancelled successfully"}

@router.post("/{appointment_id}/confirm")
async def confirm_appointment(
    appointment_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Confirm an appointment"""
    service = AppointmentService(db)
    appointment = await service.confirm_appointment(appointment_id)
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return {"message": "Appointment confirmed", "appointment": appointment}