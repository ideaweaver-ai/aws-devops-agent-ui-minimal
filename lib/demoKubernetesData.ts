import type { DiagnosisResult } from "@/types/investigation";
import type { ClusterItem } from "@/types/system";
import { INVESTIGATION_STEPS } from "@/types/investigation";

export const DEMO_CLUSTERS: ClusterItem[] = [
  {
    cluster_id: "prod-cluster",
    context: "arn:aws:eks:us-west-2:696364089559:cluster/prod",
    name: "prod-cluster",
    active: true,
  },
  {
    cluster_id: "staging-cluster",
    context: "arn:aws:eks:us-west-2:696364089559:cluster/staging",
    name: "staging-cluster",
    active: false,
  },
  {
    cluster_id: "kind-kind",
    context: "kind-kind",
    name: "kind-kind (local)",
    active: false,
  },
];

export function buildKubernetesDiagnosis(clusterId: string): DiagnosisResult {
  return {
    root_cause:
      "Pod payment-api-7f8b9c in namespace payments is in CrashLoopBackOff due to missing DATABASE_URL environment variable.",
    summary:
      `Cluster ${clusterId}: 1 deployment unhealthy, 1 pod crash-looping. Image pulls succeed; container exits immediately with configuration error.`,
    evidence: [
      {
        source: "pods",
        detail:
          "payment-api-7f8b9c-d4k2m · CrashLoopBackOff · Last state: Error · Exit code 1 · Reason: ConfigError",
      },
      {
        source: "events",
        detail: 'Warning FailedMount · secret "payment-db-credentials" not found in namespace payments',
      },
      {
        source: "logs",
        detail: 'payment-api container: "DATABASE_URL environment variable is required"',
      },
    ],
    suggested_fix:
      "Create the missing secret or add DATABASE_URL to the deployment env. Verify the secret is referenced in the correct namespace.",
    kubectl_commands: [
      "kubectl get pods -n payments",
      "kubectl logs payment-api-7f8b9c-d4k2m -n payments --previous",
      "kubectl describe pod payment-api-7f8b9c-d4k2m -n payments",
      "kubectl create secret generic payment-db-credentials --from-literal=DATABASE_URL='postgres://...' -n payments",
    ],
    validation_steps: [
      "Confirm pod reaches Running state",
      "Check deployment rollout status",
      "Verify application health endpoint responds",
    ],
    prevention_recommendation:
      "Use External Secrets Operator or sealed secrets; add pre-deploy checks for required env vars.",
    confidence_score: 92,
    confidence_reason: "Crash reason confirmed in pod logs and Kubernetes events.",
    needs_more_data: false,
    additional_data_needed: [],
    llm_provider: "anthropic",
  };
}

export { INVESTIGATION_STEPS as KUBERNETES_INVESTIGATION_STEPS };
