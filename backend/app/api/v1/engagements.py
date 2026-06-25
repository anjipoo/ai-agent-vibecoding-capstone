from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.dependencies import get_engagement_service, get_orchestrator_service
from app.db.session import get_db
from app.schemas.engagement import (
    AgentRunResponse,
    EngagementCreate,
    EngagementListResponse,
    EngagementResponse,
)
from app.services.engagement_service import EngagementService
from app.services.orchestrator_service import OrchestratorService

router = APIRouter()


@router.get("", response_model=EngagementListResponse)
def list_engagements(
    skip: int = 0,
    limit: int = 50,
    service: EngagementService = Depends(get_engagement_service),
) -> EngagementListResponse:
    items, total = service.list_engagements(skip=skip, limit=limit)
    return EngagementListResponse(items=items, total=total)


@router.post("", response_model=EngagementResponse, status_code=status.HTTP_201_CREATED)
def create_engagement(
    payload: EngagementCreate,
    db: Session = Depends(get_db),
    service: EngagementService = Depends(get_engagement_service),
    orchestrator: OrchestratorService = Depends(get_orchestrator_service),
) -> EngagementResponse:
    engagement = service.create_engagement(payload)
    orchestrator.run_pipeline(engagement, payload)
    db.refresh(engagement)
    return engagement


@router.get("/{engagement_id}", response_model=EngagementResponse)
def get_engagement(
    engagement_id: str,
    service: EngagementService = Depends(get_engagement_service),
) -> EngagementResponse:
    return service.get_engagement(engagement_id)


@router.get("/{engagement_id}/runs", response_model=list[AgentRunResponse])
def list_agent_runs(
    engagement_id: str,
    service: EngagementService = Depends(get_engagement_service),
) -> list[AgentRunResponse]:
    return service.list_agent_runs(engagement_id)


@router.delete("/{engagement_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_engagement(
    engagement_id: str,
    service: EngagementService = Depends(get_engagement_service),
) -> None:
    service.delete_engagement(engagement_id)
