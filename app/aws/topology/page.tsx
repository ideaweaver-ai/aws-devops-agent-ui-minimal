"use client";

import { useMemo } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { TopologyGraph } from "@/components/topology/TopologyGraph";
import { awsTopologyToGraph } from "@/lib/awsTopologyAdapter";
import { buildDemoInvestigationResult } from "@/lib/demoData";

export default function AwsTopologyPage() {
  const graph = useMemo(() => {
    const result = buildDemoInvestigationResult("696364089559", "us-west-2", "full_scan", null);
    return awsTopologyToGraph(result.topology);
  }, []);

  return (
    <AppShell>
      <div className="panel-accent p-6">
        <p className="panel-subtitle mb-1">Topology</p>
        <h2 className="panel-title">AWS Infrastructure Topology (Demo)</h2>
        <p className="mt-2 text-xs text-slate-500">Sample EC2, Lambda, S3, and security group relationships</p>
        <div className="mt-6">
          <TopologyGraph data={graph} variant="aws" height={520} />
        </div>
      </div>
    </AppShell>
  );
}
