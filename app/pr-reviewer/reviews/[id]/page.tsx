import { PRReviewDetailView } from "@/modules/pr_reviewer/PRReviewDetail";
import { AppShell } from "@/components/layout/AppShell";
import { DEMO_PR_REVIEW } from "@/lib/demoPrReviewData";

export default async function PRReviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const review = { ...DEMO_PR_REVIEW, id };

  return (
    <AppShell>
      <PRReviewDetailView review={review} />
    </AppShell>
  );
}
