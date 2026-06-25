from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


EngagementStatus = Literal["pending", "running", "completed", "failed"]
AgentRunStatus = Literal["pending", "running", "completed", "failed", "skipped"]


class EngagementCreate(BaseModel):
    company_name: str = Field(..., min_length=1, max_length=255)
    industry: str = Field(..., min_length=1, max_length=255)
    problem_statement: str = Field(..., min_length=10)


class EngagementResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    company_name: str
    industry: str
    problem_statement: str
    status: EngagementStatus
    error_message: str | None = None
    created_at: datetime
    updated_at: datetime


class EngagementListResponse(BaseModel):
    items: list[EngagementResponse]
    total: int


class AgentRunResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    engagement_id: str
    agent_name: str
    status: AgentRunStatus
    error_message: str | None = None
    started_at: datetime | None = None
    completed_at: datetime | None = None


class ReportResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    engagement_id: str
    content: dict
    created_at: datetime
