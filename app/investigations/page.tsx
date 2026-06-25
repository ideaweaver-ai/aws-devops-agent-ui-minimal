import { DemoInvestigationHistory } from "@/components/DemoInvestigationHistory";

export default function KubernetesInvestigationsPage() {
  return (
    <DemoInvestigationHistory
      agentLabel="Kubernetes Debugging Agent"
      items={[
        {
          id: "demo-k8s-001",
          title: "prod-cluster — payment-api CrashLoopBackOff",
          status: "completed",
          createdAt: new Date().toISOString(),
        },
        {
          id: "demo-k8s-002",
          title: "staging-cluster — ingress timeout",
          status: "completed",
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
      ]}
    />
  );
}
