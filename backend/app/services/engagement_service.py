import json

from sqlalchemy.orm import Session

from app.core.exceptions import NotFoundError
from app.core.logging import get_logger
from app.db.models import AgentRun, Engagement, Report
from app.schemas.engagement import EngagementCreate

logger = get_logger(__name__)


class EngagementService:
    def __init__(self, db: Session) -> None:
        self.db = db

    def list_engagements(self, skip: int = 0, limit: int = 50) -> tuple[list[Engagement], int]:
        query = self.db.query(Engagement).order_by(Engagement.created_at.desc())
        total = query.count()
        items = query.offset(skip).limit(limit).all()
        return items, total

    def get_engagement(self, engagement_id: str) -> Engagement:
        engagement = self.db.query(Engagement).filter(Engagement.id == engagement_id).first()
        if not engagement:
            raise NotFoundError(f"Engagement {engagement_id} not found")
        return engagement

    def create_engagement(self, payload: EngagementCreate) -> Engagement:
        engagement = Engagement(
            company_name=payload.company_name,
            industry=payload.industry,
            problem_statement=payload.problem_statement,
            status="pending",
        )
        self.db.add(engagement)
        self.db.commit()
        self.db.refresh(engagement)
        logger.info("Created engagement %s for %s", engagement.id, engagement.company_name)
        return engagement

    def delete_engagement(self, engagement_id: str) -> None:
        engagement = self.get_engagement(engagement_id)
        self.db.delete(engagement)
        self.db.commit()
        logger.info("Deleted engagement %s", engagement_id)

    def list_agent_runs(self, engagement_id: str) -> list[AgentRun]:
        self.get_engagement(engagement_id)
        return (
            self.db.query(AgentRun)
            .filter(AgentRun.engagement_id == engagement_id)
            .order_by(AgentRun.started_at.asc())
            .all()
        )

    def get_report(self, engagement_id: str) -> Report:
        self.get_engagement(engagement_id)
        report = self.db.query(Report).filter(Report.engagement_id == engagement_id).first()
        if not report:
            raise NotFoundError(f"Report for engagement {engagement_id} not found")
        return report

    @staticmethod
    def parse_report_content(report: Report) -> dict:
        return json.loads(report.content)
