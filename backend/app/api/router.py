from fastapi import APIRouter

from app.api.v1 import engagements, health, reports

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(engagements.router, prefix="/engagements", tags=["engagements"])
api_router.include_router(reports.router, prefix="/engagements", tags=["reports"])
