"use client";

import { useMemo } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { TopologyGraph } from "@/components/topology/TopologyGraph";

export default function KubernetesTopologyPage() {
  const graph = useMemo(
    () => ({
      relationships: [
        { source: "ingress/payments", target: "svc/payment-api", type: "routes", namespace: "payments" },
        { source: "svc/payment-api", target: "deploy/payment-api", type: "selects", namespace: "payments" },
        { source: "deploy/payment-api", target: "pod/payment-api-7f8b9c", type: "owns", namespace: "payments" },
      ],
      nodes: ["ingress/payments", "svc/payment-api", "deploy/payment-api", "pod/payment-api-7f8b9c"],
      graph_nodes: [
        { id: "ingress/payments", kind: "ingress", name: "payments-ingress", namespace: "payments" },
        { id: "svc/payment-api", kind: "service", name: "payment-api", namespace: "payments" },
        { id: "deploy/payment-api", kind: "deployment", name: "payment-api", namespace: "payments" },
        { id: "pod/payment-api-7f8b9c", kind: "pod", name: "payment-api-7f8b9c", namespace: "payments" },
      ],
    }),
    [],
  );

  return (
    <AppShell>
      <div className="panel-accent p-6">
        <p className="panel-subtitle mb-1">Topology</p>
        <h2 className="panel-title">Kubernetes Cluster Topology (Demo)</h2>
        <p className="mt-2 text-xs text-slate-500">Sample payment-api workload relationships</p>
        <div className="mt-6">
          <TopologyGraph data={graph} height={520} />
        </div>
      </div>
    </AppShell>
  );
}
