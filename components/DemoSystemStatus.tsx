export function DemoSystemStatus() {
  const checks = [
    { label: "UI demo", ok: true },
    { label: "sample data", ok: true },
    { label: "all 4 agents", ok: true },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/30" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
        </span>
        <div className="text-sm text-slate-300">
          <span className="text-slate-500">Demo Status</span>
          <span className="mx-1.5 text-slate-600">·</span>
          <span className="font-semibold text-emerald-400">Ready</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {checks.map((check) => (
          <span
            key={check.label}
            className="status-pill border border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {check.label}
          </span>
        ))}
      </div>
    </div>
  );
}
