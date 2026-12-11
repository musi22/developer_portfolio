"use client";

import React, { useState } from "react";
import { profile } from "@/data/profile";

export function StreamAlphaSimulator() {
  const [ingestRate, setIngestRate] = useState(1200);
  const [consumerDrain, setConsumerDrain] = useState(900);

  const queueCapacity = 1000;
  const overflowPerSec = Math.max(0, ingestRate - consumerDrain);
  const queueDepth = overflowPerSec > 0 ? queueCapacity : Math.min(queueCapacity, Math.round(ingestRate * 0.18));
  const fillPct = Math.round((queueDepth / queueCapacity) * 100);

  return (
    <div className="rounded-xl border border-[#263244] bg-[#0B1018] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4ADE80]">
          Interactive Backpressure &amp; Bounded Queue Simulator
        </h3>
        <span className="font-mono text-[11px] text-[#94A3B8]">
          asyncio.Queue(maxsize=1000)
        </span>
      </div>
      <p className="mt-1 text-xs text-[#94A3B8]">
        Local interactive model of StreamAlpha&apos;s slow-client eviction policy (oldest ticks drop on overflow so gateway RAM stays bounded).
      </p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sa-ingest" className="flex justify-between font-mono text-xs text-[#F8FAFC]">
            <span>Producer Tick Rate</span>
            <span>{ingestRate} ticks/s</span>
          </label>
          <input
            id="sa-ingest"
            type="range"
            min={200}
            max={2500}
            step={100}
            value={ingestRate}
            onChange={(e) => setIngestRate(Number(e.target.value))}
            className="mt-2 w-full accent-[#4ADE80]"
          />
        </div>

        <div>
          <label htmlFor="sa-drain" className="flex justify-between font-mono text-xs text-[#F8FAFC]">
            <span>Slow Client Drain Speed</span>
            <span>{consumerDrain} ticks/s</span>
          </label>
          <input
            id="sa-drain"
            type="range"
            min={200}
            max={2500}
            step={100}
            value={consumerDrain}
            onChange={(e) => setConsumerDrain(Number(e.target.value))}
            className="mt-2 w-full accent-[#60A5FA]"
          />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex justify-between font-mono text-xs">
          <span className="text-[#94A3B8]">
            Queue Depth: <strong className="text-[#F8FAFC]">{queueDepth} / {queueCapacity}</strong>
          </span>
          <span className={overflowPerSec > 0 ? "text-[#FBBF24]" : "text-[#4ADE80]"}>
            {overflowPerSec > 0
              ? `Evicting ${overflowPerSec} stale ticks/s`
              : "Healthy (0 dropped)"}
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#111C2C]">
          <div
            className={`h-full transition-all ${
              overflowPerSec > 0 ? "bg-[#FBBF24]" : "bg-[#4ADE80]"
            }`}
            style={{ width: `${fillPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

interface AuditEntry {
  id: number;
  action: string;
  decision: "ALLOW" | "DENY (-32003)" | "REQUIRE_APPROVAL" | "RATE_LIMITED (429)";
  hashPrefix: string;
}

export function MCPShieldSimulator() {
  const [auditLog, setAuditLog] = useState<AuditEntry[]>([
    {
      id: 1,
      action: "github.list_issues",
      decision: "ALLOW",
      hashPrefix: "sha256:9f2c...81e4",
    },
  ]);

  const simulateScenario = (
    action: string,
    decision: AuditEntry["decision"],
    hashPrefix: string
  ) => {
    setAuditLog((prev) => [
      { id: prev.length + 1, action, decision, hashPrefix },
      ...prev.slice(0, 4),
    ]);
  };

  return (
    <div className="rounded-xl border border-[#263244] bg-[#0B1018] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
          MCPShield Policy &amp; SSRF Checkpoint Simulator
        </h3>
        <span className="font-mono text-[11px] text-[#94A3B8]">
          Deterministic PolicyEngine
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() =>
            simulateScenario("postgres.read_orders", "ALLOW", "sha256:3a91...c04b")
          }
          className="rounded-lg border border-[#4ADE80]/40 bg-[#4ADE80]/10 px-2.5 py-1.5 font-mono text-xs text-[#4ADE80]"
        >
          Authorized Request
        </button>
        <button
          type="button"
          onClick={() =>
            simulateScenario("http.fetch(169.254.169.254)", "DENY (-32003)", "sha256:7d12...e910")
          }
          className="rounded-lg border border-[#F87171]/40 bg-[#F87171]/10 px-2.5 py-1.5 font-mono text-xs text-[#F87171]"
        >
          Block SSRF / Restricted
        </button>
        <button
          type="button"
          onClick={() =>
            simulateScenario("stripe.refund($500)", "REQUIRE_APPROVAL", "sha256:8e44...19ad")
          }
          className="rounded-lg border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-2.5 py-1.5 font-mono text-xs text-[#FBBF24]"
        >
          Human Approval Gate
        </button>
        <button
          type="button"
          onClick={() =>
            simulateScenario("burst.calls > RPM", "RATE_LIMITED (429)", "sha256:5b01...44fc")
          }
          className="rounded-lg border border-[#60A5FA]/40 bg-[#60A5FA]/10 px-2.5 py-1.5 font-mono text-xs text-[#60A5FA]"
        >
          Rate Limit Burst
        </button>
      </div>

      <div className="mt-3 space-y-1.5 font-mono text-xs">
        {auditLog.map((entry) => (
          <div
            key={entry.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#263244] bg-[#111C2C] px-3 py-1.5"
          >
            <span className="text-[#F8FAFC]">{entry.action}</span>
            <span className="text-[#94A3B8]">{entry.decision}</span>
            <span className="text-[#A78BFA]">{entry.hashPrefix}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const LANGGRAPH_NODES = [
  "1. classify_intent",
  "2. create_plan",
  "3. authorize_plan (RBAC)",
  "4. request_approval",
  "5. execute_tool (Idempotent)",
  "6. validate_result",
  "7. recover_or_escalate",
  "8. emit_evidence_receipt",
  "9. complete_run",
];

export function AgentLabSimulator() {
  const [stepIdx, setStepIdx] = useState(2);

  return (
    <div className="rounded-xl border border-[#263244] bg-[#0B1018] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
          9-Node LangGraph Trace Simulator (Local Synthetic Demo)
        </h3>
        <button
          type="button"
          onClick={() => setStepIdx((prev) => (prev + 1) % LANGGRAPH_NODES.length)}
          className="rounded-md bg-[#60A5FA] px-2.5 py-1 font-mono text-xs font-semibold text-[#0B1018]"
        >
          Step Next Node
        </button>
      </div>
      <p className="mt-1 text-xs text-[#94A3B8]">
        Interactive local simulation — synthetic evaluation metrics (60% → 100% across 20 scenarios, seed=42) are separate from commercial production traffic.
      </p>

      <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
        {LANGGRAPH_NODES.map((node, idx) => {
          const active = idx === stepIdx;
          return (
            <button
              key={node}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`rounded-lg border px-2.5 py-1.5 text-left font-mono text-[11px] transition-colors ${
                active
                  ? "border-[#60A5FA] bg-[#60A5FA]/20 text-[#F8FAFC]"
                  : "border-[#263244] bg-[#111C2C] text-[#94A3B8]"
              }`}
            >
              {node}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function AirportDepartureBoard() {
  return (
    <div className="rounded-xl border border-[#263244] bg-[#0B1018] p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4ADE80]">
          Target Engineering Roles — Departure Board
        </h3>
        <span className="font-mono text-[11px] text-[#94A3B8]">Open to Opportunities</span>
      </div>
      <div className="mt-3 divide-y divide-[#263244] font-mono text-xs">
        {profile.targetRoles.map((role, idx) => (
          <div key={role} className="flex items-center justify-between py-1.5">
            <span className="text-[#F8FAFC]">{role}</span>
            <span className="text-[#4ADE80]">GATE 0{idx + 1} · READY</span>
          </div>
        ))}
      </div>
    </div>
  );
}
