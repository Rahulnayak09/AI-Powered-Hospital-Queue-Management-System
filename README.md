# 🏥 AI Hospital Queue & Appointment Management System

## 📋 Overview
An intelligent, real-time hospital management platform that combines AI-powered triage, smart appointment scheduling, and dynamic queue management.

## ✨ Features
- **AI-Powered Triage**: Priority scoring and doctor recommendations
- **Smart Queue Management**: Real-time priority queue with emergency override
- **Appointment Scheduling**: AI-powered doctor recommendations
- **Patient Management**: Complete medical history and records
- **Analytics Dashboard**: Real-time performance metrics
- **Emergency Override**: Critical cases get immediate attention

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+
- Python 3.10+

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/hospital-management-system.git
cd hospital-management-system

# Start with Docker
docker-compose up -d

# Or run locally
# Backend
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload

# Frontend
cd frontend
npm install
npm run dev