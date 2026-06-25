import { DemoInvestigationHistory } from "@/components/DemoInvestigationHistory";

export default function CloudCostInvestigationsPage() {
  return (
    <DemoInvestigationHistory
      agentLabel="Cloud Cost Detector"
      items={[
        {
          id: "demo-cost-001",
          title: "us-west-2 — $74/mo unused resources",
          status: "completed",
          createdAt: new Date().toISOString(),
        },
      ]}
    />
  );
}
