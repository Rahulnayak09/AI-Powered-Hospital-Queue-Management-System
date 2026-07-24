from typing import Dict, Any, List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from datetime import datetime, timedelta

from app.models.patient import Patient
from app.models.doctor import Doctor
from app.models.appointment import Appointment
from app.ml.priority_predictor import PriorityPredictor
from app.ml.wait_time_predictor import WaitTimePredictor
from app.ml.doctor_recommender import DoctorRecommender


class AIService:
    def __init__(self, db: AsyncSession):
        self.db = db
        self.priority_predictor = PriorityPredictor()
        self.wait_time_predictor = WaitTimePredictor()
        self.doctor_recommender = DoctorRecommender()

    async def predict_priority(self, patient_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Predict priority score for a patient using AI
        """
        try:
            # Get patient data if ID is provided
            if 'patient_id' in patient_data:
                patient = await self._get_patient(patient_data['patient_id'])
                if patient:
                    patient_data.update(self._extract_patient_features(patient))

            # Make prediction
            priority, factors = self.priority_predictor.predict(patient_data)
            explanation = self.priority_predictor.explain(patient_data)

            return {
                'success': True,
                'priority_score': priority,
                'factors': factors,
                'explanation': explanation,
                'confidence': self.priority_predictor.calculate_confidence(patient_data),
                'recommendation': self._get_priority_recommendation(priority)
            }

        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }

    async def predict_wait_time(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Predict wait time for a patient
        """
        try:
            # Get queue data if not provided
            if 'department' in data and 'queue_length' not in data:
                queue_length = await self._get_queue_length(data['department'])
                data['queue_length'] = queue_length

            if 'doctors_available' not in data:
                doctors_available = await self._get_available_doctors_count(data.get('department'))
                data['doctors_available'] = doctors_available

            # Make prediction
            wait_time = self.wait_time_predictor.predict(data)
            confidence = self.wait_time_predictor.get_confidence(data)

            return {
                'success': True,
                'wait_time_minutes': wait_time,
                'confidence': confidence,
                'estimated_time': self._calculate_estimated_time(wait_time),
                'status': self._get_wait_time_status(wait_time),
                'recommendation': self._get_wait_time_recommendation(wait_time)
            }

        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }

    async def recommend_doctors(self, patient_id: str, specialty: Optional[str] = None, top_k: int = 3) -> Dict[str, Any]:
        """
        Recommend doctors for a patient
        """
        try:
            # Get patient data
            patient = await self._get_patient(patient_id)
            if not patient:
                return {
                    'success': False,
                    'error': 'Patient not found'
                }

            # Get all doctors
            doctors = await self._get_doctors(specialty)
            if not doctors:
                return {
                    'success': False,
                    'error': 'No doctors available'
                }

            # Build doctor profiles
            self.doctor_recommender.build_doctor_profiles(doctors)

            # Get recommendations
            recommendations = self.doctor_recommender.recommend(
                patient_id=patient_id,
                specialty=specialty,
                top_k=top_k
            )

            # Enhance recommendations with doctor details
            enhanced_recommendations = []
            for rec in recommendations:
                doctor = await self._get_doctor(rec['doctor_id'])
                if doctor:
                    enhanced_recommendations.append({
                        **rec,
                        'doctor': doctor.to_dict(),
                        'match_reason': self._get_match_reason(rec, patient)
                    })

            return {
                'success': True,
                'recommendations': enhanced_recommendations,
                'total_doctors_considered': len(doctors),
                'patient_info': {
                    'id': patient.id,
                    'name': f"{patient.first_name} {patient.last_name}",
                    'condition': patient.medical_history.get('primary_condition') if patient.medical_history else None
                }
            }

        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }

    async def predict_no_show(self, patient_id: str, appointment_id: str) -> Dict[str, Any]:
        """
        Predict probability of patient not showing up
        """
        try:
            # Get patient and appointment data
            patient = await self._get_patient(patient_id)
            appointment = await self._get_appointment(appointment_id)

            if not patient or not appointment:
                return {
                    'success': False,
                    'error': 'Patient or appointment not found'
                }

            # Calculate no-show probability based on various factors
            factors = {
                'previous_no_shows': patient.medical_history.get('no_show_count', 0) if patient.medical_history else 0,
                'age': self._calculate_age(patient.date_of_birth),
                'appointment_lead_time': (appointment.appointment_time - datetime.now()).days,
                'time_of_day': appointment.appointment_time.hour,
                'day_of_week': appointment.appointment_time.weekday(),
                'is_emergency': appointment.is_emergency,
                'weather_forecast': await self._get_weather_forecast(appointment.appointment_time)
            }

            # Simple probability calculation (can be enhanced with ML)
            probability = self._calculate_no_show_probability(factors)

            return {
                'success': True,
                'probability': probability,
                'risk_level': self._get_risk_level(probability),
                'factors': factors,
                'recommendation': self._get_no_show_recommendation(probability)
            }

        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }

    async def optimize_schedule(self, department: str, date: datetime) -> Dict[str, Any]:
        """
        Optimize doctor schedule based on predicted demand
        """
        try:
            # Get historical data for the department
            historical_data = await self._get_historical_data(department, date)

            # Predict patient volume
            predicted_volume = self._predict_patient_volume(historical_data, date)

            # Calculate optimal staffing
            optimal_staff = self._calculate_optimal_staffing(predicted_volume)

            # Get current schedule
            current_staff = await self._get_current_staff(department, date)

            return {
                'success': True,
                'predicted_volume': predicted_volume,
                'optimal_staff': optimal_staff,
                'current_staff': current_staff,
                'recommendations': self._get_optimization_recommendations(current_staff, optimal_staff),
                'date': date.isoformat()
            }

        except Exception as e:
            return {
                'success': False,
                'error': str(e)
            }

    # Helper methods
    async def _get_patient(self, patient_id: str) -> Optional[Patient]:
        query = select(Patient).where(Patient.id == patient_id)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def _get_doctor(self, doctor_id: str) -> Optional[Doctor]:
        query = select(Doctor).where(Doctor.id == doctor_id)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def _get_doctors(self, specialty: Optional[str] = None) -> List[Dict]:
        query = select(Doctor).where(Doctor.is_active == True)
        if specialty:
            query = query.where(Doctor.specialty == specialty)
        result = await self.db.execute(query)
        doctors = result.scalars().all()
        return [doctor.to_dict() for doctor in doctors]

    async def _get_appointment(self, appointment_id: str) -> Optional[Appointment]:
        query = select(Appointment).where(Appointment.id == appointment_id)
        result = await self.db.execute(query)
        return result.scalar_one_or_none()

    async def _get_queue_length(self, department: str) -> int:
        # Simulate queue length - in production, query the queue table
        return 15

    async def _get_available_doctors_count(self, department: Optional[str] = None) -> int:
        # Simulate available doctors - in production, query doctors table
        return 3

    async def _get_historical_data(self, department: str, date: datetime) -> Dict:
        # Simulate historical data
        return {
            'average_patients': 45,
            'peak_hours': ['09:00-11:00', '14:00-16:00'],
            'average_consultation_time': 25
        }

    async def _get_current_staff(self, department: str, date: datetime) -> int:
        # Simulate current staff
        return 4

    def _extract_patient_features(self, patient: Patient) -> Dict[str, Any]:
        return {
            'age': self._calculate_age(patient.date_of_birth),
            'chronic_condition_count': len(patient.chronic_conditions) if patient.chronic_conditions else 0,
            'previous_emergency_visits': patient.medical_history.get('emergency_visits', 0) if patient.medical_history else 0,
            'comorbidity_score': self._calculate_comorbidity_score(patient),
        }

    def _calculate_age(self, date_of_birth) -> int:
        if not date_of_birth:
            return 30
        return (datetime.now().date() - date_of_birth).days // 365

    def _calculate_comorbidity_score(self, patient: Patient) -> float:
        score = 0
        if patient.chronic_conditions:
            score += len(patient.chronic_conditions) * 0.2
        if patient.medical_history:
            score += len(patient.medical_history.get('conditions', [])) * 0.1
        return min(score, 1.0)

    def _calculate_estimated_time(self, wait_time: int) -> str:
        return (datetime.now() + timedelta(minutes=wait_time)).strftime('%I:%M %p')

    def _get_wait_time_status(self, wait_time: int) -> str:
        if wait_time > 60:
            return 'High'
        elif wait_time > 30:
            return 'Moderate'
        return 'Low'

    def _get_priority_recommendation(self, priority: int) -> str:
        if priority >= 8:
            return "High priority - Immediate attention required"
        elif priority >= 6:
            return "Moderate priority - Should be seen within 30 minutes"
        elif priority >= 4:
            return "Normal priority - Routine care"
        else:
            return "Low priority - Can be scheduled for routine care"

    def _get_wait_time_recommendation(self, wait_time: int) -> str:
        if wait_time > 60:
            return "Consider visiting during off-peak hours or scheduling for another day"
        elif wait_time > 30:
            return "Moderate wait time expected. You may want to arrive early or check-in online"
        return "Short wait time expected. Please arrive 10 minutes before appointment"

    def _get_match_reason(self, recommendation: Dict, patient: Patient) -> str:
        # Generate match reason based on doctor-patient matching
        return f"Specialist match based on patient condition and doctor expertise"

    async def _get_weather_forecast(self, appointment_time: datetime) -> str:
        # Simulate weather forecast
        return "Clear"

    def _calculate_no_show_probability(self, factors: Dict) -> float:
        # Simple calculation - can be enhanced with ML
        base_probability = 0.15
        if factors['previous_no_shows'] > 2:
            base_probability += 0.20
        if factors['age'] < 25:
            base_probability += 0.10
        if factors['appointment_lead_time'] > 7:
            base_probability += 0.10
        if factors['time_of_day'] < 8 or factors['time_of_day'] > 18:
            base_probability += 0.05
        if factors['day_of_week'] in [5, 6]:  # Weekend
            base_probability += 0.05
        if factors['is_emergency']:
            base_probability -= 0.15
        
        return min(max(base_probability, 0.0), 1.0)

    def _get_risk_level(self, probability: float) -> str:
        if probability > 0.7:
            return 'High'
        elif probability > 0.4:
            return 'Medium'
        return 'Low'

    def _get_no_show_recommendation(self, probability: float) -> str:
        if probability > 0.7:
            return "High risk of no-show. Send multiple reminders and request confirmation."
        elif probability > 0.4:
            return "Medium risk of no-show. Send reminder 24 hours before appointment."
        return "Low risk of no-show. Standard reminder recommended."

    def _predict_patient_volume(self, historical_data: Dict, date: datetime) -> int:
        # Simple prediction - can be enhanced with ML
        base_volume = historical_data.get('average_patients', 45)
        hour = date.hour
        if 9 <= hour <= 11 or 14 <= hour <= 16:
            return int(base_volume * 1.3)
        elif 12 <= hour <= 13:
            return int(base_volume * 0.7)
        return int(base_volume)

    def _calculate_optimal_staffing(self, predicted_volume: int) -> int:
        # Simple calculation - can be enhanced
        patients_per_doctor = 8  # Average patients per doctor per day
        return max(1, (predicted_volume // patients_per_doctor) + 1)

    def _get_optimization_recommendations(self, current_staff: int, optimal_staff: int) -> List[str]:
        recommendations = []
        if current_staff < optimal_staff:
            recommendations.append(f"Increase staff by {optimal_staff - current_staff} doctors to handle predicted volume")
        elif current_staff > optimal_staff:
            recommendations.append(f"Staff can be reduced by {current_staff - optimal_staff} doctors")
        else:
            recommendations.append("Current staffing is optimal for predicted volume")
        return recommendations