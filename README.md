# BusinessLens AI

Multi-agent business consulting platform built with Google ADK, FastAPI, and React.

## Prerequisites

- Python 3.11+
- Node.js 20+

## Setup

1. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

2. Backend:

   ```bash
   cd backend
   python -m venv .venv
   .venv\Scripts\activate   # Windows
   pip install -r requirements.txt
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

3. Frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## URLs

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000/api/v1
- API docs: http://localhost:8000/docs
