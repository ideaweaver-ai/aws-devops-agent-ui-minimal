"use client";

export function PRReviewerSetupGuide() {
  const webhookUrl = "https://your-backend.example.com/api/v1/pr-reviewer/webhook";

  return (
    <section className="panel-accent p-6">
      <h2 className="panel-title">Setup Instructions</h2>
      <p className="mt-2 text-sm text-slate-400">
        In production, configure a GitHub webhook on your repository to trigger automatic DevOps PR
        reviews. Demo mode skips live GitHub integration.
      </p>

      <dl className="mt-5 space-y-4 text-sm">
        <div>
          <dt className="font-medium text-slate-300">Webhook URL (production)</dt>
          <dd className="mt-1 rounded-lg border border-white/[0.08] bg-slate-900/60 px-3 py-2 font-mono text-xs text-brand-200">
            {webhookUrl}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-slate-300">Events</dt>
          <dd className="mt-1 text-slate-400">pull_request (opened, synchronize, reopened)</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-300">Required secrets</dt>
          <dd className="mt-1 text-slate-400">
            <code className="text-brand-200">GITHUB_TOKEN</code> and{" "}
            <code className="text-brand-200">GITHUB_WEBHOOK_SECRET</code> on the backend
          </dd>
        </div>
      </dl>
    </section>
  );
}
