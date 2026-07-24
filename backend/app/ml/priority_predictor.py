import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
import joblib
import os
from typing import Dict, List, Tuple

class PriorityPredictor:
    def __init__(self, model_path: str = "models/priority_model.pkl"):
        self.model_path = model_path
        self.model = None
        self.scaler = None
        self.feature_columns = [
            'age', 'symptom_severity', 'chronic_condition_count',
            'vital_signs_abnormal', 'pain_level', 'time_since_onset',
            'previous_emergency_visits', 'comorbidity_score'
        ]
        
        self.load_model()
    
    def load_model(self):
        """Load trained model"""
        if os.path.exists(self.model_path):
            self.model = joblib.load(self.model_path)
            self.scaler = joblib.load(self.model_path.replace('.pkl', '_scaler.pkl'))
        else:
            # Initialize with default model
            self.model = RandomForestRegressor(
                n_estimators=100,
                max_depth=10,
                random_state=42
            )
            self.scaler = StandardScaler()
    
    def train(self, training_data: pd.DataFrame):
        """Train the priority prediction model"""
        X = training_data[self.feature_columns]
        y = training_data['actual_priority']
        
        # Scale features
        X_scaled = self.scaler.fit_transform(X)
        
        # Train model
        self.model.fit(X_scaled, y)
        
        # Save model
        os.makedirs(os.path.dirname(self.model_path), exist_ok=True)
        joblib.dump(self.model, self.model_path)
        joblib.dump(self.scaler, self.model_path.replace('.pkl', '_scaler.pkl'))
        
        return self
    
    def predict(self, patient_data: Dict) -> Tuple[int, List[Dict]]:
        """Predict priority score for a patient"""
        # Extract features
        features = []
        for col in self.feature_columns:
            features.append(patient_data.get(col, 0))
        
        # Scale
        X = np.array(features).reshape(1, -1)
        X_scaled = self.scaler.transform(X)
        
        # Predict
        priority = self.model.predict(X_scaled)[0]
        
        # Ensure within bounds (1-10)
        priority = max(1, min(10, int(round(priority))))
        
        # Get feature importance for explanation
        importance = dict(zip(
            self.feature_columns,
            self.model.feature_importances_
        ))
        
        # Find top factors
        factors = []
        for feature, value in patient_data.items():
            if feature in importance and importance[feature] > 0.05:
                factors.append({
                    'factor': feature,
                    'impact': round(importance[feature] * 100, 2),
                    'value': value
                })
        
        factors.sort(key=lambda x: x['impact'], reverse=True)
        
        return priority, factors[:3]
    
    def explain(self, patient_data: Dict) -> Dict:
        """Explain priority prediction"""
        priority, factors = self.predict(patient_data)
        
        return {
            'predicted_priority': priority,
            'key_factors': factors,
            'confidence': self.calculate_confidence(patient_data),
            'recommendation': self.generate_recommendation(priority, factors)
        }
    
    def calculate_confidence(self, patient_data: Dict) -> float:
        """Calculate prediction confidence"""
        # More complete data = higher confidence
        filled_fields = sum(1 for v in patient_data.values() if v is not None and v != 0)
        total_fields = len(patient_data)
        
        return min(0.95, max(0.5, filled_fields / total_fields))
    
    def generate_recommendation(self, priority: int, factors: List[Dict]) -> str:
        """Generate human-readable recommendation"""
        if priority >= 8:
            return "High priority patient. Immediate attention required."
        elif priority >= 5:
            return "Moderate priority. Should be seen within 30 minutes."
        else:
            return "Low priority. Can be scheduled for routine care."