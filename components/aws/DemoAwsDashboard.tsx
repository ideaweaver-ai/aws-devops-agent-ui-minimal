"use client";

import { useEffect, useRef, useState } from "react";
import { DemoAppShell } from "@/components/DemoAppShell";
import { DiagnosisCard } from "@/components/DiagnosisCard";
import { InvestigationProgress } from "@/components/InvestigationProgress";
import { AwsInvestigationForm } from "@/components/aws/AwsInvestigationForm";
import { AwsInvestigationResults } from "@/components/aws/AwsInvestigationResults";
import { DEMO_ACCOUNTS, DEMO_REGIONS } from "@/lib/demoData";
import { getStepsForIssueType, runDemoInvestigation } from "@/lib/demoInvestigation";
import type { AwsInvestigationResponse, AwsIssueType, CloudWatchWindow } from "@/types/aws";
import type { DiagnosisResult, InvestigationStatusResponse } from "@/types/investigation";

const TERMINAL_STATUSES = new Set(["success", "partial_success", "completed", "failed"]);

export function DemoAwsDashboard() {
  const [accountId, setAccountId] = useState(DEMO_ACCOUNTS[0]?.account_id ?? "");
  const [region, setRegion] = useState("");
  const [cloudwatchWindow, setCloudwatchWindow] = useState<CloudWatchWindow>("24h");
  const [issueType, setIssueType] = useState<AwsIssueType>("lambda");
  const [query, setQuery] = useState("Lambda function times out after 3 seconds");
  const [status, setStatus] = useState<InvestigationStatusResponse | null>(null);
  const [awsResult, setAwsResult] = useState<AwsInvestigationResponse | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const cancelRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!region && DEMO_REGIONS.length > 0) {
      setRegion(DEMO_REGIONS[0].region);
    }
  }, [region]);

  useEffect(() => {
    return () => {
      cancelRef.current?.();
    };
  }, []);

  const handleInvestigate = () => {
    if (!accountId || !region) return;

    cancelRef.current?.();
    setAwsResult(null);
    setIsRunning(true);

    cancelRef.current = runDemoInvestigation(accountId, region, issueType, query.trim() || null, {
      onStatus: (next) => setStatus(next),
      onComplete: (result) => {
        setAwsResult(result);
        setIsRunning(false);
      },
    });
  };

  const isTerminal = Boolean(status?.status && TERMINAL_STATUSES.has(status.status));
  const diagnosis: DiagnosisResult | null = awsResult?.diagnosis ?? null;
  const steps = getStepsForIssueType(issueType);

  return (
    <DemoAppShell>
      <div className="space-y-6">
        <AwsInvestigationForm
          accounts={DEMO_ACCOUNTS}
          accountId={accountId}
          onAccountChange={setAccountId}
          regions={DEMO_REGIONS}
          region={region}
          onRegionChange={setRegion}
          cloudwatchWindow={cloudwatchWindow}
          onCloudwatchWindowChange={setCloudwatchWindow}
          issueType={issueType}
          onIssueTypeChange={setIssueType}
          query={query}
          onQueryChange={setQuery}
          onInvestigate={handleInvestigate}
          isLoading={isRunning}
          disabled={isRunning}
        />

        {status && isRunning && (
          <InvestigationProgress
            currentStep={status.current_step}
            progressPercentage={status.progress_percentage}
            status={status.status}
            steps={steps}
            title="Investigating AWS Infrastructure..."
          />
        )}

        {isTerminal && awsResult && (
          <>
            <DiagnosisCard
              diagnosis={diagnosis}
              status={awsResult.status}
              commandLabel="AWS CLI Commands"
            />
            <AwsInvestigationResults data={awsResult} />
          </>
        )}
      </div>
    </DemoAppShell>
  );
}
