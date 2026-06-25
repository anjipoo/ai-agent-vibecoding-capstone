import { Link } from "react-router-dom";
import type { Engagement } from "../../types";
import { formatDate } from "../../lib/utils";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";

interface EngagementCardProps {
  engagement: Engagement;
}

export function EngagementCard({ engagement }: EngagementCardProps) {
  return (
    <Card className="flex items-center justify-between gap-4">
      <div>
        <h3 className="font-semibold">{engagement.company_name}</h3>
        <p className="mt-1 text-sm text-muted">{engagement.industry}</p>
        <p className="mt-2 line-clamp-2 text-sm">{engagement.problem_statement}</p>
        <p className="mt-3 text-xs text-muted">{formatDate(engagement.created_at)}</p>
      </div>
      <div className="flex flex-col items-end gap-3">
        <Badge status={engagement.status} />
        {engagement.status === "completed" ? (
          <Link to={`/engagements/${engagement.id}/report`} className="text-sm font-medium text-accent">
            View report
          </Link>
        ) : null}
      </div>
    </Card>
  );
}
