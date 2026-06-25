export type EngagementStatus = "pending" | "running" | "completed" | "failed";
export type AgentRunStatus = "pending" | "running" | "completed" | "failed" | "skipped";

export interface Engagement {
  id: string;
  company_name: string;
  industry: string;
  problem_statement: string;
  status: EngagementStatus;
  error_message: string | null;
  created_at: string;
  updated_at: string;
}

export interface EngagementListResponse {
  items: Engagement[];
  total: number;
}

export interface EngagementCreatePayload {
  company_name: string;
  industry: string;
  problem_statement: string;
}

export interface AgentRun {
  id: string;
  engagement_id: string;
  agent_name: string;
  status: AgentRunStatus;
  error_message: string | null;
  started_at: string | null;
  completed_at: string | null;
}

export interface ReportContent {
  executive_summary: string;
  recommendations: string[];
  roadmap: string[];
  risks: string[];
  kpis: string[];
}

export interface Report {
  id: string;
  engagement_id: string;
  content: ReportContent;
  created_at: string;
}

export interface HealthResponse {
  status: string;
  app: string;
  environment: string;
  database: boolean;
}

export interface ApiError {
  detail: string;
}
