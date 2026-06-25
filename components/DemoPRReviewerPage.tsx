"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { InvestigationProgress } from "@/components/InvestigationProgress";
import { PRReviewDetailView } from "@/modules/pr_reviewer/PRReviewDetail";
import { PRReviewerSetupGuide } from "@/modules/pr_reviewer/PRReviewerSetupGuide";
import { DEMO_PR_REVIEW, PR_REVIEW_STEPS } from "@/lib/demoPrReviewData";
import { runDemoSimulation } from "@/lib/demoSim";
import type { PrReviewDetail } from "@/types/prReviewer";
import type { InvestigationStatusResponse } from "@/types/investigation";

const TERMINAL = new Set(["success", "partial_success", "completed"]);

export function DemoPRReviewerPage() {
  const [owner, setOwner] = useState("ideaweaver-ai");
  const [repo, setRepo] = useState("devops-testing");
  const [pullRequestNumber, setPullRequestNumber] = useState("42");
  const [status, setStatus] = useState<InvestigationStatusResponse | null>(null);
  const [review, setReview] = useState<PrReviewDetail | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const cancelRef = useRef<(() => void) | null>(null);

  useEffect(() => () => cancelRef.current?.(), []);

  const handleReview = () => {
    const prNumber = Number(pullRequestNumber);
    if (!owner.trim() || !repo.trim() || !Number.isInteger(prNumber) || prNumber < 1) return;

    cancelRef.current?.();
    setReview(null);
    setIsRunning(true);
    cancelRef.current = runDemoSimulation(
      PR_REVIEW_STEPS,
      () => ({
        ...DEMO_PR_REVIEW,
        owner: owner.trim(),
        repository: repo.trim(),
        pull_request_number: prNumber,
        pull_request_title: DEMO_PR_REVIEW.pull_request_title,
      }),
      {
        onStatus: setStatus,
        onComplete: (result) => {
          setReview(result);
          setIsRunning(false);
        },
      },
    );
  };

  const isTerminal = Boolean(status?.status && TERMINAL.has(status.status));

  return (
    <AppShell>
      <div className="space-y-6">
        <section>
          <h1 className="text-3xl font-bold tracking-tight text-white">PR Reviewer</h1>
          <p className="mt-2 text-slate-400">AI-powered DevOps review for GitHub Pull Requests</p>
        </section>

        <PRReviewerSetupGuide />

        <section className="panel-accent p-6">
          <h2 className="panel-title">Manual Review</h2>
          <p className="mt-2 text-sm text-slate-400">
            Trigger a DevOps review — demo uses sample findings for any PR number.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <label className="block text-sm">
              <span className="section-label">Owner</span>
              <input
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                className="input-field mt-2"
              />
            </label>
            <label className="block text-sm">
              <span className="section-label">Repository</span>
              <input
                value={repo}
                onChange={(e) => setRepo(e.target.value)}
                className="input-field mt-2"
              />
            </label>
            <label className="block text-sm">
              <span className="section-label">Pull Request Number</span>
              <input
                value={pullRequestNumber}
                onChange={(e) => setPullRequestNumber(e.target.value)}
                inputMode="numeric"
                className="input-field mt-2"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={handleReview}
            disabled={isRunning}
            className="btn-primary mt-5 min-w-[180px]"
          >
            {isRunning ? "Reviewing..." : "Review Pull Request"}
          </button>
        </section>

        {status && isRunning && (
          <InvestigationProgress
            currentStep={status.current_step}
            progressPercentage={status.progress_percentage}
            status={status.status}
            steps={PR_REVIEW_STEPS}
            title="Reviewing Pull Request..."
          />
        )}

        {isTerminal && review && (
          <>
            <div className="rounded-xl border border-brand-500/20 bg-brand-500/10 px-4 py-3 text-sm text-brand-100">
              Review complete.{" "}
              <Link href="/pr-reviewer/investigations" className="underline">
                View all demo reviews
              </Link>
            </div>
            <PRReviewDetailView review={review} />
          </>
        )}
      </div>
    </AppShell>
  );
}
