import type { EngagementStatus } from "../../types";
import { cn } from "../../lib/utils";

const styles: Record<EngagementStatus, string> = {
  pending: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  running: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  completed: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  failed: "bg-red-500/15 text-red-600 dark:text-red-400",
};

interface BadgeProps {
  status: EngagementStatus;
}

export function Badge({ status }: BadgeProps) {
  return (
    <span className={cn("rounded-full px-2.5 py-1 text-xs font-medium capitalize", styles[status])}>
      {status}
    </span>
  );
}
