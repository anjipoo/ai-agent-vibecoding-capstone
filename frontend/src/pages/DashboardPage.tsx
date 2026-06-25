import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHealth, listEngagements } from "../api/engagements";
import { Header } from "../components/layout/Header";
import { EngagementList } from "../components/engagement/EngagementList";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { ErrorAlert } from "../components/ui/ErrorAlert";
import { Spinner } from "../components/ui/Spinner";
import type { Engagement, HealthResponse } from "../types";

export function DashboardPage() {
  const [engagements, setEngagements] = useState<Engagement[]>([]);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const [healthResponse, engagementResponse] = await Promise.all([
          getHealth(),
          listEngagements(),
        ]);
        setHealth(healthResponse);
        setEngagements(engagementResponse.items);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }

    void load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center gap-3 text-muted">
        <Spinner />
        Loading dashboard...
      </div>
    );
  }

  return (
    <div>
      <Header
        title="Dashboard"
        description="Monitor engagements and backend health for BusinessLens AI."
      />

      {error ? <ErrorAlert message={error} /> : null}

      {health ? (
        <Card className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted">API status</p>
              <p className="font-semibold capitalize">{health.status}</p>
            </div>
            <div>
              <p className="text-sm text-muted">Environment</p>
              <p className="font-semibold">{health.environment}</p>
            </div>
            <div>
              <p className="text-sm text-muted">Database</p>
              <p className="font-semibold">{health.database ? "Connected" : "Unavailable"}</p>
            </div>
          </div>
        </Card>
      ) : null}

      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Recent engagements</h3>
        <Link to="/engagements/new">
          <Button>New engagement</Button>
        </Link>
      </div>

      <EngagementList engagements={engagements} />
    </div>
  );
}
