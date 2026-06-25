"use client";

import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { DiagnosisCard } from "@/components/DiagnosisCard";
import { InvestigationForm } from "@/components/InvestigationForm";
import { InvestigationProgress } from "@/components/InvestigationProgress";
import { DEMO_CLUSTERS, buildKubernetesDiagnosis } from "@/lib/demoKubernetesData";
import { runDemoSimulation } from "@/lib/demoSim";
import { INVESTIGATION_STEPS } from "@/types/investigation";
import type { DiagnosisResult, InvestigationStatusResponse } from "@/types/investigation";

const TERMINAL = new Set(["success", "partial_success", "completed"]);

export function DemoKubernetesDashboard() {
  const [clusterId, setClusterId] = useState(DEMO_CLUSTERS[0]?.cluster_id ?? "");
  const [status, setStatus] = useState<InvestigationStatusResponse | null>(null);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const cancelRef = useRef<(() => void) | null>(null);

  useEffect(() => () => cancelRef.current?.(), []);

  const handleInvestigate = () => {
    if (!clusterId) return;
    cancelRef.current?.();
    setDiagnosis(null);
    setIsRunning(true);
    cancelRef.current = runDemoSimulation(
      INVESTIGATION_STEPS,
      () => buildKubernetesDiagnosis(clusterId),
      {
        onStatus: setStatus,
        onComplete: (result) => {
          setDiagnosis(result);
          setIsRunning(false);
        },
      },
    );
  };

  const isTerminal = Boolean(status?.status && TERMINAL.has(status.status));

  return (
    <AppShell>
      <div className="space-y-6">
        <InvestigationForm
          clusters={DEMO_CLUSTERS}
          clusterId={clusterId}
          onClusterChange={setClusterId}
          onInvestigate={handleInvestigate}
          isLoading={isRunning}
          disabled={isRunning}
        />

        {status && isRunning && (
          <InvestigationProgress
            currentStep={status.current_step}
            progressPercentage={status.progress_percentage}
            status={status.status}
            steps={INVESTIGATION_STEPS}
            title="Investigating Cluster..."
          />
        )}

        {isTerminal && diagnosis && (
          <DiagnosisCard diagnosis={diagnosis} status="success" commandLabel="kubectl Commands" />
        )}
      </div>
    </AppShell>
  );
}
