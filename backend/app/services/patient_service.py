from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_
from typing import List, Optional
from app.models.patient import Patient
from app.schemas.patient import PatientCreate, PatientUpdate

class PatientService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_patients(self, skip: int = 0, limit: int = 100, search: str = None) -> List[Patient]:
        query = select(Patient)
        if search:
            query = query.where(
                or_(
                    Patient.first_name.ilike(f"%{search}%"),
                    Patient.last_name.ilike(f"%{search}%"),
                    Patient.hospital_id.ilike(f"%{search}%"),
                    Patient.phone.ilike(f"%{search}%"),
                )
            )
        query = query.offset(skip).limit(limit)
        result = await self.db.execute(query)
        return result.scalars().all()

    async def get_patient(self, patient_id: str) -> Optional[Patient]:
        query = select(Patient).where(Patient.id == patient_id)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def create_patient(self, patient_data: PatientCreate) -> Patient:
        patient = Patient(**patient_data.dict())
        self.db.add(patient)
        await self.db.commit()
        await self.db.refresh(patient)
        return patient

    async def update_patient(self, patient_id: str, patient_data: PatientUpdate) -> Optional[Patient]:
        patient = await self.get_patient(patient_id)
        if not patient:
            return None
        for key, value in patient_data.dict(exclude_unset=True).items():
            setattr(patient, key, value)
        await self.db.commit()
        await self.db.refresh(patient)
        return patient

    async def delete_patient(self, patient_id: str) -> bool:
        patient = await self.get_patient(patient_id)
        if not patient:
            return False
        await self.db.delete(patient)
        await self.db.commit()
        return True

    async def search_patients(self, query: str) -> List[Patient]:
        return await self.get_patients(search=query)