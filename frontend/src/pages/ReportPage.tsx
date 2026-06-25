import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getEngagement } from "../api/engagements";
import { getReport } from "../api/reports";
import { Header } from "../components/layout/Header";
import { ExecutiveSummary } from "../components/report/ExecutiveSummary";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { ErrorAlert } from "../components/ui/ErrorAlert";
import { Spinner } from "../components/ui/Spinner";
import type { Engagement, Report } from "../types";

export function ReportPage() {
  const { id } = useParams<{ id: string }>();
  const [engagement, setEngagement] = useState<Engagement | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError("Engagement ID is missing");
      return;
    }

    const engagementId = id;

    async function load() {
      try {
        const engagementResponse = await getEngagement(engagementId);
        setEngagement(engagementResponse);

        if (engagementResponse.status === "completed") {
          const reportResponse = await getReport(engagementId);
          setReport(reportResponse);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load report");
      } finally {
        setLoading(false);
      }
    }

    void load();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center gap-3 text-muted">
        <Spinner />
        Loading report...
      </div>
    );
  }

  if (error || !engagement) {
    return <ErrorAlert message={error ?? "Engagement not found"} />;
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Header
          title={engagement.company_name}
          description={`${engagement.industry} · Engagement report`}
        />
        <div className="flex items-center gap-3">
          <Badge status={engagement.status} />
          <Link to="/">
            <Button variant="secondary">Back to dashboard</Button>
          </Link>
        </div>
      </div>

      {engagement.status !== "completed" || !report ? (
        <Card>
          <p className="text-sm text-muted">
            Report is not ready yet. Current status: {engagement.status}.
          </p>
        </Card>
      ) : (
        <ExecutiveSummary content={report.content} />
      )}
    </div>
  );
}
