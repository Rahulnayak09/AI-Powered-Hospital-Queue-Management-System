from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional
from datetime import datetime, timedelta

from app.core.database import get_db
from app.services.analytics_service import AnalyticsService

router = APIRouter()

@router.get("/dashboard")
async def get_dashboard_metrics(
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get dashboard metrics"""
    service = AnalyticsService(db)
    return await service.get_dashboard_metrics(date_from, date_to)

@router.get("/departments")
async def get_department_stats(
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get department statistics"""
    service = AnalyticsService(db)
    return await service.get_department_stats(date_from, date_to)

@router.get("/doctors-performance")
async def get_doctor_performance(
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get doctor performance metrics"""
    service = AnalyticsService(db)
    return await service.get_doctor_performance(date_from, date_to)

@router.get("/wait-time-trends")
async def get_wait_time_trends(
    days: int = 7,
    db: AsyncSession = Depends(get_db)
):
    """Get wait time trends"""
    service = AnalyticsService(db)
    return await service.get_wait_time_trends(days)

@router.get("/patient-satisfaction")
async def get_patient_satisfaction(
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get patient satisfaction metrics"""
    service = AnalyticsService(db)
    return await service.get_patient_satisfaction(date_from, date_to)

@router.get("/appointment-trends")
async def get_appointment_trends(
    days: int = 7,
    db: AsyncSession = Depends(get_db)
):
    """Get appointment trends"""
    service = AnalyticsService(db)
    return await service.get_appointment_trends(days)

@router.get("/reports")
async def generate_report(
    report_type: str,
    date_from: str,
    date_to: str,
    format: str = "json",
    db: AsyncSession = Depends(get_db)
):
    """Generate reports"""
    service = AnalyticsService(db)
    return await service.generate_report(report_type, date_from, date_to, format)