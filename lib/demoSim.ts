import type { InvestigationStatusResponse } from "@/types/investigation";

export interface DemoSimCallbacks<T> {
  onStatus: (status: InvestigationStatusResponse) => void;
  onComplete: (result: T) => void;
}

export function runDemoSimulation<T>(
  steps: readonly string[],
  buildResult: () => T,
  callbacks: DemoSimCallbacks<T>,
): () => void {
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
      callbacks.onComplete(buildResult());
      return;
    }

    callbacks.onStatus({
      id: investigationId,
      status: "running",
      current_step: steps[stepIndex],
      progress_percentage: Math.min(Math.round(((stepIndex + 1) / steps.length) * 100), 95),
    });
    stepIndex += 1;
    setTimeout(tick, 500 + Math.random() * 300);
  };

  callbacks.onStatus({
    id: investigationId,
    status: "running",
    current_step: steps[0],
    progress_percentage: 5,
  });
  setTimeout(tick, 350);

  return () => {
    cancelled = true;
  };
}
