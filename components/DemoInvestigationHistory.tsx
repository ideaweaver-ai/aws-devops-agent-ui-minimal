"use client";

import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";

interface DemoHistoryItem {
  id: string;
  title: string;
  status: string;
  createdAt: string;
  href?: string;
}

interface DemoInvestigationHistoryProps {
  agentLabel: string;
  items: DemoHistoryItem[];
}

export function DemoInvestigationHistory({ agentLabel, items }: DemoInvestigationHistoryProps) {
  return (
    <AppShell>
      <div className="panel-accent overflow-hidden">
        <div className="border-b border-white/[0.06] px-6 py-4">
          <p className="panel-subtitle mb-1">Investigations</p>
          <h2 className="panel-title">{agentLabel} — Demo History</h2>
          <p className="mt-1 text-xs text-slate-500">Sample past investigations for UI preview</p>
        </div>
        <ul className="divide-y divide-white/[0.04]">
          {items.map((item) => (
            <li key={item.id} className="px-6 py-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="mt-1 font-mono text-xs text-slate-500">{item.id}</p>
                </div>
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs text-emerald-200">
                  {item.status}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</p>
              {item.href && (
                <Link href={item.href} className="mt-2 inline-block text-xs text-brand-300 hover:underline">
                  View details →
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
