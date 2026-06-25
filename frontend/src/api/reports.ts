import { apiRequest } from "./client";
import type { Report } from "../types";

export function getReport(engagementId: string): Promise<Report> {
  return apiRequest<Report>(`/engagements/${engagementId}/report`);
}
