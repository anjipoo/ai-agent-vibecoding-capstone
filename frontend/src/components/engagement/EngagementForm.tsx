import { useState } from "react";
import type { FormEvent } from "react";
import type { EngagementCreatePayload } from "../../types";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Textarea } from "../ui/Textarea";

interface EngagementFormProps {
  onSubmit: (payload: EngagementCreatePayload) => Promise<void>;
  isSubmitting: boolean;
}

export function EngagementForm({ onSubmit, isSubmitting }: EngagementFormProps) {
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [problemStatement, setProblemStatement] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSubmit({
      company_name: companyName.trim(),
      industry: industry.trim(),
      problem_statement: problemStatement.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Company name"
        value={companyName}
        onChange={(event) => setCompanyName(event.target.value)}
        required
      />
      <Input
        label="Industry"
        value={industry}
        onChange={(event) => setIndustry(event.target.value)}
        required
      />
      <Textarea
        label="Problem statement"
        value={problemStatement}
        onChange={(event) => setProblemStatement(event.target.value)}
        required
        minLength={10}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Start engagement"}
      </Button>
    </form>
  );
}
