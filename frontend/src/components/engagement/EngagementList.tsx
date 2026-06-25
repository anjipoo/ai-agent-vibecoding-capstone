import type { Engagement } from "../../types";
import { EngagementCard } from "./EngagementCard";
import { EmptyState } from "../ui/EmptyState";

interface EngagementListProps {
  engagements: Engagement[];
}

export function EngagementList({ engagements }: EngagementListProps) {
  if (engagements.length === 0) {
    return (
      <EmptyState
        title="No engagements yet"
        description="Create your first business engagement to generate a consulting report."
      />
    );
  }

  return (
    <div className="space-y-4">
      {engagements.map((engagement) => (
        <EngagementCard key={engagement.id} engagement={engagement} />
      ))}
    </div>
  );
}
