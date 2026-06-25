"use client";

import { DemoBanner } from "@/components/DemoBanner";

export function DemoAppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-brand-600/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/3 h-[24rem] w-[24rem] rounded-full bg-indigo-600/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <header className="mb-8 animate-fade-in">
          <DemoBanner />

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-brand-200">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
              Open Source
            </div>
            <div className="inline-flex items-center rounded-full border border-orange-500/20 bg-orange-500/10 px-3.5 py-1.5 text-xs font-medium text-orange-200">
              Interactive Demo
            </div>
          </div>

          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-500/25 bg-gradient-to-br from-brand-500/20 to-brand-700/10 shadow-glow-sm">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-brand-300" aria-hidden>
                  <path
                    d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <h1 className="mb-2 bg-gradient-to-br from-white via-slate-100 to-slate-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
              AWS DevOps Agent
            </h1>
            <p className="text-base leading-relaxed text-slate-400 sm:text-lg">
              AI-powered AWS infrastructure troubleshooting — EC2, Lambda, S3, networking, and security
            </p>
            <p className="mt-3 text-sm font-medium text-orange-300">AWS Infrastructure Agent</p>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
