from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import init_db, close_db

app = FastAPI(
    title="AI Hospital Management System",
    description="Smart queue and appointment management with AI",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    await init_db()
    print("🚀 Server started successfully!")
    print(f"📍 API Docs: http://127.0.0.1:8000/docs")
    print(f"📍 ReDoc: http://127.0.0.1:8000/redoc")

@app.on_event("shutdown")
async def shutdown():
    await close_db()
    print("👋 Server shutting down...")

@app.get("/")
async def root():
    return {
        "message": "Welcome to AI Hospital Management System",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "database": "connected",
        "version": "1.0.0"
    }

# Import and include routers
from app.api.v1 import patients, appointments, queue, doctors, analytics, ai

app.include_router(patients.router, prefix="/api/v1/patients", tags=["patients"])
app.include_router(appointments.router, prefix="/api/v1/appointments", tags=["appointments"])
app.include_router(queue.router, prefix="/api/v1/queue", tags=["queue"])
app.include_router(doctors.router, prefix="/api/v1/doctors", tags=["doctors"])
app.include_router(analytics.router, prefix="/api/v1/analytics", tags=["analytics"])
app.include_router(ai.router, prefix="/api/v1/ai", tags=["ai"])