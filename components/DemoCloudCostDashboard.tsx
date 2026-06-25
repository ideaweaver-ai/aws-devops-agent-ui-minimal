"use client";

import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { InvestigationProgress } from "@/components/InvestigationProgress";
import { CloudCostDetectorForm } from "@/modules/cloud_cost_detector/CloudCostDetectorForm";
import { CloudCostInvestigationResults } from "@/modules/cloud_cost_detector/CloudCostInvestigationResults";
import {
  DEMO_CLOUD_COST_ACCOUNT,
  DEMO_CLOUD_COST_REGIONS,
  buildCloudCostResult,
} from "@/lib/demoCloudCostData";
import { runDemoSimulation } from "@/lib/demoSim";
import type { CloudCostInvestigationResponse } from "@/types/cloudCost";
import { CLOUD_COST_INVESTIGATION_STEPS } from "@/types/investigation";
import type { InvestigationStatusResponse } from "@/types/investigation";

const TERMINAL = new Set(["success", "partial_success", "completed"]);

export function DemoCloudCostDashboard() {
  const [region, setRegion] = useState(DEMO_CLOUD_COST_REGIONS[0] ?? "");
  const [status, setStatus] = useState<InvestigationStatusResponse | null>(null);
  const [result, setResult] = useState<CloudCostInvestigationResponse | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const cancelRef = useRef<(() => void) | null>(null);

  useEffect(() => () => cancelRef.current?.(), []);

  const handleAnalyze = () => {
    cancelRef.current?.();
    setResult(null);
    setIsRunning(true);
    cancelRef.current = runDemoSimulation(
      CLOUD_COST_INVESTIGATION_STEPS,
      () => buildCloudCostResult(region),
      {
        onStatus: setStatus,
        onComplete: (data) => {
          setResult(data);
          setIsRunning(false);
        },
      },
    );
  };

  const isTerminal = Boolean(status?.status && TERMINAL.has(status.status));

  return (
    <AppShell>
      <div className="space-y-6">
        <CloudCostDetectorForm
          accountId={DEMO_CLOUD_COST_ACCOUNT.account_id}
          accountName={DEMO_CLOUD_COST_ACCOUNT.account_name}
          region={region}
          regions={DEMO_CLOUD_COST_REGIONS}
          onRegionChange={setRegion}
          onAnalyze={handleAnalyze}
          isLoading={isRunning}
        />

        {status && isRunning && (
          <InvestigationProgress
            currentStep={status.current_step}
            progressPercentage={status.progress_percentage}
            status={status.status}
            steps={CLOUD_COST_INVESTIGATION_STEPS}
            title="Analyzing AWS Cost Optimization Opportunities..."
          />
        )}

        {isTerminal && result && <CloudCostInvestigationResults data={result} />}
      </div>
    </AppShell>
  );
}
