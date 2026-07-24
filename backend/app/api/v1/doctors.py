from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional
from datetime import datetime

from app.core.database import get_db
from app.services.doctor_service import DoctorService
from app.schemas.doctor import DoctorCreate, DoctorUpdate, DoctorResponse

router = APIRouter()

@router.get("/", response_model=List[DoctorResponse])
async def get_doctors(
    skip: int = 0,
    limit: int = 100,
    specialty: Optional[str] = None,
    search: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get all doctors with filters"""
    service = DoctorService(db)
    return await service.get_doctors(skip=skip, limit=limit, specialty=specialty, search=search)

@router.get("/{doctor_id}", response_model=DoctorResponse)
async def get_doctor(
    doctor_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Get doctor by ID"""
    service = DoctorService(db)
    doctor = await service.get_doctor(doctor_id)
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return doctor

@router.post("/", response_model=DoctorResponse)
async def create_doctor(
    doctor_data: DoctorCreate,
    db: AsyncSession = Depends(get_db)
):
    """Create a new doctor"""
    service = DoctorService(db)
    
    # Generate employee ID
    doctor_data.employee_id = f"DOC-{datetime.now().strftime('%Y%m')}-{uuid.uuid4().hex[:4].upper()}"
    
    return await service.create_doctor(doctor_data)

@router.put("/{doctor_id}", response_model=DoctorResponse)
async def update_doctor(
    doctor_id: str,
    doctor_data: DoctorUpdate,
    db: AsyncSession = Depends(get_db)
):
    """Update doctor information"""
    service = DoctorService(db)
    doctor = await service.update_doctor(doctor_id, doctor_data)
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return doctor

@router.delete("/{doctor_id}")
async def delete_doctor(
    doctor_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Delete a doctor"""
    service = DoctorService(db)
    success = await service.delete_doctor(doctor_id)
    if not success:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return {"message": "Doctor deleted successfully"}

@router.get("/{doctor_id}/availability")
async def get_doctor_availability(
    doctor_id: str,
    date: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get doctor's availability"""
    service = DoctorService(db)
    return await service.get_availability(doctor_id, date)

@router.put("/{doctor_id}/availability")
async def update_doctor_availability(
    doctor_id: str,
    availability_data: dict,
    db: AsyncSession = Depends(get_db)
):
    """Update doctor's availability"""
    service = DoctorService(db)
    return await service.update_availability(doctor_id, availability_data)

@router.get("/{doctor_id}/schedule")
async def get_doctor_schedule(
    doctor_id: str,
    start_date: str,
    end_date: str,
    db: AsyncSession = Depends(get_db)
):
    """Get doctor's schedule for date range"""
    service = DoctorService(db)
    return await service.get_schedule(doctor_id, start_date, end_date)