from fastapi import APIRouter, Depends

from app.dependencies import get_engagement_service
from app.schemas.engagement import ReportResponse
from app.services.engagement_service import EngagementService

router = APIRouter()


@router.get("/{engagement_id}/report", response_model=ReportResponse)
def get_report(
    engagement_id: str,
    service: EngagementService = Depends(get_engagement_service),
) -> ReportResponse:
    report = service.get_report(engagement_id)
    return ReportResponse(
        id=report.id,
        engagement_id=report.engagement_id,
        content=service.parse_report_content(report),
        created_at=report.created_at,
    )
