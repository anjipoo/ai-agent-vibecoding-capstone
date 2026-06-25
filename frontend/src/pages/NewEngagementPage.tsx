import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createEngagement } from "../api/engagements";
import { EngagementForm } from "../components/engagement/EngagementForm";
import { Header } from "../components/layout/Header";
import { Card } from "../components/ui/Card";
import { ErrorAlert } from "../components/ui/ErrorAlert";

export function NewEngagementPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (payload: Parameters<typeof createEngagement>[0]) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const engagement = await createEngagement(payload);
      navigate(`/engagements/${engagement.id}/report`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create engagement");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Header
        title="New Engagement"
        description="Submit a business brief to start the consulting pipeline."
      />

      {error ? <div className="mb-4"><ErrorAlert message={error} /></div> : null}

      <Card className="max-w-2xl">
        <EngagementForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
      </Card>
    </div>
  );
}
