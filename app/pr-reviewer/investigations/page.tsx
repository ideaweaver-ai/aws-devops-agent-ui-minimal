import { DemoInvestigationHistory } from "@/components/DemoInvestigationHistory";
import { DEMO_PR_HISTORY } from "@/lib/demoPrReviewData";

export default function PRReviewerInvestigationsPage() {
  return (
    <DemoInvestigationHistory
      agentLabel="PR Reviewer"
      items={DEMO_PR_HISTORY.map((item) => ({
        id: item.id,
        title: `${item.owner}/${item.repository} #${item.pull_request_number} — ${item.pull_request_title}`,
        status: item.status,
        createdAt: item.created_at,
        href: `/pr-reviewer/reviews/${item.id}`,
      }))}
    />
  );
}
