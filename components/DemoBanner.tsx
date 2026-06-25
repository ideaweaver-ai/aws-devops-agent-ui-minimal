export function DemoBanner() {
  return (
    <div className="mb-6 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
      <p className="font-medium">Demo mode</p>
      <p className="mt-1 text-xs leading-relaxed text-amber-200/90">
        This is a UI preview with sample data. No AWS credentials or backend API required.
        Select an account, region, and issue type — then click Troubleshoot to see simulated
        investigation results including Lambda timeout detection.
      </p>
    </div>
  );
}
