import type { AwsIssueType } from "@/types/aws";
import type { InvestigationStatusResponse } from "@/types/investigation";
import {
  AWS_INVESTIGATION_STEPS,
  AWS_LAMBDA_INVESTIGATION_STEPS,
  AWS_S3_INVESTIGATION_STEPS,
} from "@/types/investigation";
import { buildDemoInvestigationResult } from "@/lib/demoData";
import type { AwsInvestigationResponse } from "@/types/aws";

export function getStepsForIssueType(issueType: AwsIssueType): readonly string[] {
  if (issueType === "lambda") return AWS_LAMBDA_INVESTIGATION_STEPS;
  if (issueType === "s3") return AWS_S3_INVESTIGATION_STEPS;
  return AWS_INVESTIGATION_STEPS;
}

export interface DemoInvestigationCallbacks {
  onStatus: (status: InvestigationStatusResponse) => void;
  onComplete: (result: AwsInvestigationResponse) => void;
}

export function runDemoInvestigation(
  accountId: string,
  region: string,
  issueType: AwsIssueType,
  query: string | null,
  callbacks: DemoInvestigationCallbacks,
): () => void {
  const steps = getStepsForIssueType(issueType);
  const investigationId = `demo-${Date.now()}`;
  let stepIndex = 0;
  let cancelled = false;

  const tick = () => {
    if (cancelled) return;

    if (stepIndex >= steps.length) {
      callbacks.onStatus({
        id: investigationId,
        status: "success",
        current_step: steps[steps.length - 1],
        progress_percentage: 100,
      });
      callbacks.onComplete(buildDemoInvestigationResult(accountId, region, issueType, query));
      return;
    }

    const progress = Math.round(((stepIndex + 1) / steps.length) * 100);
    callbacks.onStatus({
      id: investigationId,
      status: "running",
      current_step: steps[stepIndex],
      progress_percentage: Math.min(progress, 95),
    });
    stepIndex += 1;
    setTimeout(tick, 550 + Math.random() * 350);
  };

  callbacks.onStatus({
    id: investigationId,
    status: "running",
    current_step: steps[0],
    progress_percentage: 5,
  });
  setTimeout(tick, 400);

  return () => {
    cancelled = true;
  };
}
