import type { ReportContent } from "../../types";
import { Card } from "../ui/Card";

interface ExecutiveSummaryProps {
  content: ReportContent;
}

export function ExecutiveSummary({ content }: ExecutiveSummaryProps) {
  return (
    <Card>
      <h3 className="text-lg font-semibold">Executive Summary</h3>
      <p className="mt-3 leading-relaxed text-muted">{content.executive_summary}</p>
    </Card>
  );
}
