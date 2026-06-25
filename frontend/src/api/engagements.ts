import { apiRequest } from "./client";
import type {
  AgentRun,
  Engagement,
  EngagementCreatePayload,
  EngagementListResponse,
  HealthResponse,
} from "../types";

export function getHealth(): Promise<HealthResponse> {
  return apiRequest<HealthResponse>("/health");
}

export function listEngagements(): Promise<EngagementListResponse> {
  return apiRequest<EngagementListResponse>("/engagements");
}

export function getEngagement(id: string): Promise<Engagement> {
  return apiRequest<Engagement>(`/engagements/${id}`);
}

export function createEngagement(payload: EngagementCreatePayload): Promise<Engagement> {
  return apiRequest<Engagement>("/engagements", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function deleteEngagement(id: string): Promise<void> {
  return apiRequest<void>(`/engagements/${id}`, { method: "DELETE" });
}

export function listAgentRuns(engagementId: string): Promise<AgentRun[]> {
  return apiRequest<AgentRun[]>(`/engagements/${engagementId}/runs`);
}
