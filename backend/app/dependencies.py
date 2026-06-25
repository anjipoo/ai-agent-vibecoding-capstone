from fastapi import Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.services.engagement_service import EngagementService
from app.services.orchestrator_service import OrchestratorService


def get_engagement_service(db: Session = Depends(get_db)) -> EngagementService:
    return EngagementService(db)


def get_orchestrator_service(db: Session = Depends(get_db)) -> OrchestratorService:
    return OrchestratorService(db)
