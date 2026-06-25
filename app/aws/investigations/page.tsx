import { DemoInvestigationHistory } from "@/components/DemoInvestigationHistory";

export default function AwsInvestigationsPage() {
  return (
    <DemoInvestigationHistory
      agentLabel="AWS DevOps Agent"
      items={[
        {
          id: "demo-aws-001",
          title: "us-west-2 — Lambda timeout on lambdademo",
          status: "completed",
          createdAt: new Date().toISOString(),
        },
        {
          id: "demo-aws-002",
          title: "us-west-2 — Full scan security findings",
          status: "completed",
          createdAt: new Date(Date.now() - 172800000).toISOString(),
        },
      ]}
    />
  );
}
