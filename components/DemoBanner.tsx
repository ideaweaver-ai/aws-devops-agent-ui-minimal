export function DemoBanner() {
  return (
    <div className="mb-6 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
      <p className="font-medium">Demo mode — all 4 agents</p>
      <p className="mt-1 text-xs leading-relaxed text-amber-200/90">
        Explore Kubernetes Debugging, AWS DevOps, Cloud Cost Detector, and PR Reviewer with sample
        data. Use the tabs above to switch agents. No backend or credentials required.
      </p>
    </div>
  );
}
