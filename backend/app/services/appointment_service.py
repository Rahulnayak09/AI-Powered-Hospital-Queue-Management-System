
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_, or_
from typing import List, Optional
from datetime import datetime, date, timedelta
from app.models.appointment import Appointment, AppointmentStatus
from app.schemas.appointment import AppointmentCreate, AppointmentUpdate

class AppointmentService:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_appointments(self, skip: int = 0, limit: int = 100, 
                               patient_id: str = None, doctor_id: str = None,
                               status: str = None, date_from: date = None,
                               date_to: date = None) -> List[Appointment]:
        query = select(Appointment)
        filters = []
        if patient_id:
            filters.append(Appointment.patient_id == patient_id)
        if doctor_id:
            filters.append(Appointment.doctor_id == doctor_id)
        if status:
            filters.append(Appointment.status == status)
        if date_from:
            filters.append(Appointment.appointment_time >= datetime.combine(date_from, datetime.min.time()))
        if date_to:
            filters.append(Appointment.appointment_time <= datetime.combine(date_to, datetime.max.time()))
        if filters:
            query = query.where(and_(*filters))
        query = query.offset(skip).limit(limit)
        result = await self.db.execute(query)
        return result.scalars().all()

    async def get_appointment(self, appointment_id: str) -> Optional[Appointment]:
        query = select(Appointment).where(Appointment.id == appointment_id)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def create_appointment(self, appointment_data: AppointmentCreate) -> Appointment:
        appointment = Appointment(**appointment_data.dict())
        self.db.add(appointment)
        await self.db.commit()
        await self.db.refresh(appointment)
        return appointment

    async def update_appointment(self, appointment_id: str, appointment_data: AppointmentUpdate) -> Optional[Appointment]:
        appointment = await self.get_appointment(appointment_id)
        if not appointment:
            return None
        for key, value in appointment_data.dict(exclude_unset=True).items():
            setattr(appointment, key, value)
        await self.db.commit()
        await self.db.refresh(appointment)
        return appointment

    async def cancel_appointment(self, appointment_id: str) -> bool:
        appointment = await self.get_appointment(appointment_id)
        if not appointment:
            return False
        appointment.status = AppointmentStatus.CANCELLED
        await self.db.commit()
        return True

    async def confirm_appointment(self, appointment_id: str) -> Optional[Appointment]:
        appointment = await self.get_appointment(appointment_id)
        if not appointment:
            return None
        appointment.status = AppointmentStatus.CONFIRMED
        await self.db.commit()
        await self.db.refresh(appointment)
        return appointment

    async def get_available_slots(self, doctor_id: str, date: date, duration: int = 30) -> List[dict]:
        slots = []
        start_hour = 9
        end_hour = 17
        
        booked = await self.get_appointments(
            doctor_id=doctor_id,
            date_from=date,
            date_to=date
        )
        
        booked_times = [(apt.appointment_time, apt.appointment_time + timedelta(minutes=apt.duration)) 
                       for apt in booked]
        
        for hour in range(start_hour, end_hour):
            for minute in [0, 30]:
                slot_time = datetime.combine(date, datetime.min.time()) + timedelta(hours=hour, minutes=minute)
                slot_end = slot_time + timedelta(minutes=duration)
                
                is_available = True
                for booked_start, booked_end in booked_times:
                    if not (slot_end <= booked_start or slot_time >= booked_end):
                        is_available = False
                        break
                
                if is_available:
                    slots.append({
                        "time": slot_time.isoformat(),
                        "formatted": slot_time.strftime("%I:%M %p"),
                        "available": True
                    })
        
        return slots

    async def check_conflict(self, doctor_id: str, appointment_time: datetime, duration: int) -> bool:
        slot_end = appointment_time + timedelta(minutes=duration)
        appointments = await self.get_appointments(
            doctor_id=doctor_id,
            date_from=appointment_time.date(),
            date_to=appointment_time.date()
        )
        
        for apt in appointments:
            apt_end = apt.appointment_time + timedelta(minutes=apt.duration)
            if not (slot_end <= apt.appointment_time or appointment_time >= apt_end):
                return True
        return False
