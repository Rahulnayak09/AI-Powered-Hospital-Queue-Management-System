from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_
from typing import List, Optional
from app.models.doctor import Doctor
from app.schemas.doctor import DoctorCreate, DoctorUpdate


class DoctorService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_doctors(
        self,
        skip: int = 0,
        limit: int = 100,
        specialty: str = None,
        search: str = None,
    ) -> List[Doctor]:
        query = select(Doctor)

        if specialty:
            query = query.where(Doctor.specialty == specialty)

        if search:
            query = query.where(
                or_(
                    Doctor.first_name.ilike(f"%{search}%"),
                    Doctor.last_name.ilike(f"%{search}%"),
                    Doctor.specialty.ilike(f"%{search}%"),
                    Doctor.employee_id.ilike(f"%{search}%"),
                )
            )

        query = query.offset(skip).limit(limit)
        result = await self.db.execute(query)
        return result.scalars().all()

    async def get_doctor(self, doctor_id: str) -> Optional[Doctor]:
        query = select(Doctor).where(Doctor.id == doctor_id)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def create_doctor(self, doctor_data: DoctorCreate) -> Doctor:
        doctor = Doctor(**doctor_data.model_dump())
        self.db.add(doctor)
        await self.db.commit()
        await self.db.refresh(doctor)
        return doctor

    async def update_doctor(
        self,
        doctor_id: str,
        doctor_data: DoctorUpdate,
    ) -> Optional[Doctor]:
        doctor = await self.get_doctor(doctor_id)

        if not doctor:
            return None

        for key, value in doctor_data.model_dump(exclude_unset=True).items():
            setattr(doctor, key, value)

        await self.db.commit()
        await self.db.refresh(doctor)
        return doctor

    async def delete_doctor(self, doctor_id: str) -> bool:
        doctor = await self.get_doctor(doctor_id)

        if not doctor:
            return False

        await self.db.delete(doctor)
        await self.db.commit()
        return True

    async def get_availability(
        self,
        doctor_id: str,
        date: str = None,
    ) -> dict:
        doctor = await self.get_doctor(doctor_id)

        if not doctor:
            return {}

        return doctor.availability or {}

    async def update_availability(
        self,
        doctor_id: str,
        availability_data: dict,
    ) -> dict:
        doctor = await self.get_doctor(doctor_id)

        if not doctor:
            return {}

        doctor.availability = availability_data
        await self.db.commit()
        await self.db.refresh(doctor)

        return doctor.availability

    async def get_schedule(
        self,
        doctor_id: str,
        start_date: str,
        end_date: str,
    ) -> dict:
        # TODO: Implement schedule logic
        return {}