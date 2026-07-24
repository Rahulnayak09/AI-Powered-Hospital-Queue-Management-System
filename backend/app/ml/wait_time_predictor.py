import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
import joblib
import os
from typing import Dict, Any

class WaitTimePredictor:
    def __init__(self, model_path: str = "models/wait_time_model.pkl"):
        self.model_path = model_path
        self.model = None
        self.load_model()

    def load_model(self):
        """Load trained model"""
        if os.path.exists(self.model_path):
            self.model = joblib.load(self.model_path)
        else:
            self.model = RandomForestRegressor(
                n_estimators=100,
                max_depth=10,
                random_state=42
            )

    def predict(self, data: Dict[str, Any]) -> int:
        """Predict wait time in minutes"""
        # Extract features
        features = np.array([
            data.get('patient_priority', 5),
            data.get('queue_length', 10),
            data.get('doctors_available', 3),
            data.get('hour_of_day', 10),
            data.get('day_of_week', 2),
        ]).reshape(1, -1)
        
        # Predict
        wait_time = self.model.predict(features)[0]
        return max(0, int(wait_time))

    def get_confidence(self, data: Dict[str, Any]) -> float:
        """Get prediction confidence"""
        # Simple confidence based on data completeness
        filled_fields = sum(1 for v in data.values() if v is not None)
        total_fields = len(data)
        return min(0.95, max(0.5, filled_fields / total_fields))