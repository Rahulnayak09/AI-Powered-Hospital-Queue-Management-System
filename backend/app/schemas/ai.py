from pydantic import BaseModel, Field
from typing import Optional, List, Dict

class PriorityPredictionRequest(BaseModel):
    age: int
    symptom_severity: str
    chronic_condition_count: int
    vital_signs_abnormal: bool
    pain_level: int = Field(..., ge=1, le=10)
    time_since_onset: int  # minutes
    previous_emergency_visits: int
    comorbidity_score: float

class WaitTimePredictionRequest(BaseModel):
    patient_priority: int = Field(..., ge=1, le=10)
    department_id: str
    hour_of_day: int = Field(..., ge=0, le=23)
    day_of_week: int = Field(..., ge=0, le=6)

class DoctorRecommendationRequest(BaseModel):
    patient_id: str
    specialty: Optional[str] = None
    top_k: Optional[int] = 3