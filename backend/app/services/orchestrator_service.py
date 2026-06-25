import json

from sqlalchemy.orm import Session

from app.core.logging import get_logger
from app.db.models import Engagement, Report
from app.schemas.engagement import EngagementCreate

logger = get_logger(__name__)


class OrchestratorService:
    """Placeholder orchestrator — AI agent pipeline will be wired in a later phase."""

    def __init__(self, db: Session) -> None:
        self.db = db

    def run_pipeline(self, engagement: Engagement, payload: EngagementCreate) -> None:
        logger.info("Pipeline stub started for engagement %s", engagement.id)

        engagement.status = "running"
        self.db.commit()

        placeholder_report = {
            "executive_summary": (
                f"Placeholder report for {payload.company_name}. "
                "AI agent pipeline is not yet connected."
            ),
            "recommendations": [],
            "roadmap": [],
            "risks": [],
            "kpis": [],
        }

        report = Report(
            engagement_id=engagement.id,
            content=json.dumps(placeholder_report),
        )
        engagement.status = "completed"
        self.db.add(report)
        self.db.commit()

        logger.info("Pipeline stub completed for engagement %s", engagement.id)
