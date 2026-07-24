from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional
from datetime import datetime
import uuid

from app.core.database import get_db
from app.models.patient import Patient
from app.services.patient_service import PatientService
from app.schemas.patient import PatientCreate, PatientUpdate, PatientResponse

router = APIRouter()

@router.get("/", response_model=List[PatientResponse])
async def get_patients(
    skip: int = 0,
    limit: int = 100,
    search: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get all patients with pagination and search"""
    service = PatientService(db)
    return await service.get_patients(skip=skip, limit=limit, search=search)

@router.get("/{patient_id}", response_model=PatientResponse)
async def get_patient(
    patient_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Get patient by ID"""
    service = PatientService(db)
    patient = await service.get_patient(patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patient

@router.post("/", response_model=PatientResponse)
async def create_patient(
    patient_data: PatientCreate,
    db: AsyncSession = Depends(get_db)
):
    """Create a new patient"""
    service = PatientService(db)
    
    # Generate hospital ID
    patient_data.hospital_id = f"PAT-{datetime.now().strftime('%Y%m')}-{uuid.uuid4().hex[:4].upper()}"
    
    return await service.create_patient(patient_data)

@router.put("/{patient_id}", response_model=PatientResponse)
async def update_patient(
    patient_id: str,
    patient_data: PatientUpdate,
    db: AsyncSession = Depends(get_db)
):
    """Update patient information"""
    service = PatientService(db)
    patient = await service.update_patient(patient_id, patient_data)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patient

@router.delete("/{patient_id}")
async def delete_patient(
    patient_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Delete a patient"""
    service = PatientService(db)
    success = await service.delete_patient(patient_id)
    if not success:
        raise HTTPException(status_code=404, detail="Patient not found")
    return {"message": "Patient deleted successfully"}

@router.get("/search/")
async def search_patients(
    query: str = Query(..., min_length=2),
    db: AsyncSession = Depends(get_db)
):
    """Search patients by name, ID, or phone"""
    service = PatientService(db)
    return await service.search_patients(query)