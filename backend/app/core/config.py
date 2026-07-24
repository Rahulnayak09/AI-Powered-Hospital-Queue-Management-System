import os
from pydantic_settings import BaseSettings
from typing import Optional, List

class Settings(BaseSettings):
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8000
    DATABASE_URL: str = "sqlite+aiosqlite:///./hospital.db"
    REDIS_URL: str = "redis://localhost:6379"
    SECRET_KEY: str = "your-super-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    DEBUG: bool = True
    
    # Hardcode CORS origins (not from env)
    @property
    def CORS_ORIGINS(self) -> List[str]:
        return ["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173"]
    
    class Config:
        env_file = ".env"
        case_sensitive = True
        extra = "allow"

settings = Settings()