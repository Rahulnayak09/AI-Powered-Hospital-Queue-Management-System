import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from typing import List, Dict, Any, Optional

class DoctorRecommender:
    def __init__(self):
        self.doctor_profiles = {}
        self.specialty_mapping = {
            "Cardiology": ["Cardiovascular", "Heart", "Arrhythmia"],
            "Neurology": ["Brain", "Stroke", "Epilepsy"],
            "Orthopedics": ["Bone", "Joint", "Sports"],
            "Pediatrics": ["Children", "Neonatal"],
            "Dermatology": ["Skin", "Hair", "Nails"],
        }

    def recommend(self, patient_id: str, specialty: Optional[str] = None, top_k: int = 3) -> List[Dict]:
        """Recommend doctors for a patient"""
        # This is a simplified version - in production, this would use a trained model
        recommendations = [
            {
                "doctor_id": "DOC-001",
                "name": "Dr. Sarah Smith",
                "specialty": "Cardiology",
                "match_score": 95.0,
                "reason": "Best match for cardiac conditions"
            },
            {
                "doctor_id": "DOC-002",
                "name": "Dr. Michael Chen",
                "specialty": "Neurology",
                "match_score": 88.0,
                "reason": "Specialist in neurology"
            },
            {
                "doctor_id": "DOC-003",
                "name": "Dr. Emily Rodriguez",
                "specialty": "Orthopedics",
                "match_score": 92.0,
                "reason": "Expert in sports medicine"
            },
        ]
        
        if specialty:
            recommendations = [r for r in recommendations if r["specialty"] == specialty]
        
        return recommendations[:top_k]