from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Dict, Any

from app.core.database import get_db
from app.ml.priority_predictor import PriorityPredictor
from app.ml.wait_time_predictor import WaitTimePredictor
from app.ml.doctor_recommender import DoctorRecommender
from app.schemas.ai import PriorityPredictionRequest, WaitTimePredictionRequest, DoctorRecommendationRequest

router = APIRouter()

# Initialize ML models
priority_predictor = PriorityPredictor()
wait_time_predictor = WaitTimePredictor()
doctor_recommender = DoctorRecommender()

@router.post("/predict-priority")
async def predict_priority(
    request: PriorityPredictionRequest,
    db: AsyncSession = Depends(get_db)
):
    """Predict patient priority using AI"""
    try:
        prediction = priority_predictor.predict(request.dict())
        return {
            "success": True,
            "prediction": prediction,
            "explanation": priority_predictor.explain(request.dict())
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/predict-wait-time")
async def predict_wait_time(
    request: WaitTimePredictionRequest,
    db: AsyncSession = Depends(get_db)
):
    """Predict wait time using AI"""
    try:
        prediction = wait_time_predictor.predict(request.dict())
        return {
            "success": True,
            "prediction": prediction,
            "confidence": wait_time_predictor.get_confidence(request.dict())
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/recommend-doctors")
async def recommend_doctors(
    request: DoctorRecommendationRequest,
    db: AsyncSession = Depends(get_db)
):
    """Get AI doctor recommendations for a patient"""
    try:
        recommendations = doctor_recommender.recommend(
            patient_id=request.patient_id,
            specialty=request.specialty,
            top_k=request.top_k or 3
        )
        return {
            "success": True,
            "recommendations": recommendations
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/predict-no-show")
async def predict_no_show(
    patient_id: str,
    appointment_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Predict no-show probability"""
    try:
        # Implementation here
        return {
            "success": True,
            "probability": 0.15,
            "risk_level": "low"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))