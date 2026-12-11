import React from "react";
import type { ProjectCaseStudy } from "@/data/projects";

export function ProjectArchitectureDiagram({ project }: { project: ProjectCaseStudy }) {
  if (project.diagramType === "streamalpha") {
    return (
      <figure className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-5">
        <figcaption className="mb-3 font-mono text-xs text-[var(--text-secondary)]">
          Architecture Diagram — Verified from musi22/StreamAlpha (Redpanda + FastAPI + Redis + PostgreSQL + Prometheus)
        </figcaption>
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 880 300"
            className="h-auto w-full min-w-[640px]"
            role="img"
            aria-label="StreamAlpha system architecture diagram showing Market Simulator publishing to Redpanda, consumed by FastAPI Streaming API and Analytics Consumer, backed by Redis, PostgreSQL, Prometheus, and Next.js Perspective WASM"
          >
            <defs>
              <marker id="arrow-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
              </marker>
            </defs>

            {/* Market Simulator */}
            <rect x="20" y="105" width="145" height="72" rx="8" fill="#111C2C" stroke="#263244" strokeWidth="1.5" />
            <text x="92" y="135" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">Market Simulator</text>
            <text x="92" y="155" textAnchor="middle" fill="#94A3B8" fontSize="11">MarketTick producer</text>

            {/* Redpanda */}
            <rect x="210" y="105" width="150" height="72" rx="8" fill="#111C2C" stroke="#60A5FA" strokeWidth="1.5" />
            <text x="285" y="135" textAnchor="middle" fill="#60A5FA" fontSize="13" fontWeight="600">Redpanda / Kafka</text>
            <text x="285" y="155" textAnchor="middle" fill="#94A3B8" fontSize="11">Topic: market-ticks</text>

            {/* FastAPI Streaming Gateway */}
            <rect x="415" y="30" width="215" height="92" rx="8" fill="#111C2C" stroke="#4ADE80" strokeWidth="1.5" />
            <text x="522" y="58" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">FastAPI Streaming API</text>
            <text x="522" y="78" textAnchor="middle" fill="#94A3B8" fontSize="11">WebSocketManager</text>
            <text x="522" y="96" textAnchor="middle" fill="#4ADE80" fontSize="10.5">asyncio.Queue(maxsize=1000)</text>

            {/* Analytics Consumer */}
            <rect x="415" y="168" width="215" height="84" rx="8" fill="#111C2C" stroke="#A78BFA" strokeWidth="1.5" />
            <text x="522" y="196" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">Analytics Consumer</text>
            <text x="522" y="216" textAnchor="middle" fill="#94A3B8" fontSize="11">OHLCV (1s / 1m) &amp; VWAP</text>
            <text x="522" y="234" textAnchor="middle" fill="#A78BFA" fontSize="10.5">RollingAnalytics deque</text>

            {/* Redis + Frontend */}
            <rect x="690" y="20" width="170" height="54" rx="8" fill="#111C2C" stroke="#263244" strokeWidth="1.5" />
            <text x="775" y="44" textAnchor="middle" fill="#F8FAFC" fontSize="12.5" fontWeight="600">Redis 7 Cache</text>
            <text x="775" y="61" textAnchor="middle" fill="#94A3B8" fontSize="10.5">Latest symbol ticks</text>

            <rect x="690" y="92" width="170" height="62" rx="8" fill="#111C2C" stroke="#60A5FA" strokeWidth="1.5" />
            <text x="775" y="118" textAnchor="middle" fill="#F8FAFC" fontSize="12.5" fontWeight="600">Next.js + WASM</text>
            <text x="775" y="136" textAnchor="middle" fill="#94A3B8" fontSize="10.5">FINOS Perspective / WS</text>

            {/* PostgreSQL + Prometheus */}
            <rect x="690" y="170" width="170" height="54" rx="8" fill="#111C2C" stroke="#263244" strokeWidth="1.5" />
            <text x="775" y="194" textAnchor="middle" fill="#F8FAFC" fontSize="12.5" fontWeight="600">PostgreSQL 16</text>
            <text x="775" y="211" textAnchor="middle" fill="#94A3B8" fontSize="10.5">Persisted OHLCV candles</text>

            <rect x="690" y="238" width="170" height="46" rx="8" fill="#111C2C" stroke="#263244" strokeWidth="1.5" />
            <text x="775" y="265" textAnchor="middle" fill="#94A3B8" fontSize="11.5">Prometheus → Grafana</text>

            {/* Arrows */}
            <line x1="165" y1="141" x2="208" y2="141" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arrow-blue)" />
            <line x1="360" y1="126" x2="413" y2="76" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arrow-blue)" />
            <line x1="360" y1="156" x2="413" y2="210" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arrow-blue)" />
            <line x1="630" y1="54" x2="688" y2="47" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arrow-blue)" />
            <line x1="630" y1="92" x2="688" y2="120" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arrow-blue)" />
            <line x1="630" y1="210" x2="688" y2="197" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arrow-blue)" />
            <line x1="560" y1="122" x2="688" y2="255" stroke="#60A5FA" strokeWidth="1.2" strokeDasharray="4 4" markerEnd="url(#arrow-blue)" />
          </svg>
        </div>
      </figure>
    );
  }

  if (project.diagramType === "mcpshield") {
    return (
      <figure className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-5">
        <figcaption className="mb-3 font-mono text-xs text-[var(--text-secondary)]">
          Security Gateway Mediation Flow — Verified from musi22/mcpshield ARCHITECTURE.md &amp; gateway_service.py
        </figcaption>
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 880 310"
            className="h-auto w-full min-w-[640px]"
            role="img"
            aria-label="MCPShield gateway diagram showing AI Client sending HTTP JSON-RPC through Tenant Auth, SSRF Guard, Rate Limiter, DLP Inspector, Policy Engine, and Human Approval Gate before Upstream MCP Server and SHA-256 Audit Ledger"
          >
            <defs>
              <marker id="arrow-mcp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
              </marker>
            </defs>

            {/* AI Client */}
            <rect x="20" y="95" width="150" height="86" rx="8" fill="#111C2C" stroke="#263244" strokeWidth="1.5" />
            <text x="95" y="128" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="600">MCP Client / Agent</text>
            <text x="95" y="148" textAnchor="middle" fill="#94A3B8" fontSize="10.5">Claude / Cursor / SDK</text>
            <text x="95" y="165" textAnchor="middle" fill="#60A5FA" fontSize="10">POST /mcp/ws/srv</text>

            {/* Gateway Pipeline */}
            <rect x="220" y="20" width="380" height="240" rx="10" fill="#0B1018" stroke="#60A5FA" strokeWidth="1.5" />
            <text x="410" y="44" textAnchor="middle" fill="#60A5FA" fontSize="12.5" fontWeight="600">
              MCPShield Runtime Gateway (FastAPI)
            </text>

            <rect x="242" y="60" width="160" height="44" rx="6" fill="#111C2C" stroke="#263244" />
            <text x="322" y="86" textAnchor="middle" fill="#F8FAFC" fontSize="11.5">1. Auth &amp; Tenant Scope</text>

            <rect x="418" y="60" width="160" height="44" rx="6" fill="#111C2C" stroke="#263244" />
            <text x="498" y="86" textAnchor="middle" fill="#F8FAFC" fontSize="11.5">2. SSRF Guard</text>

            <rect x="242" y="118" width="160" height="44" rx="6" fill="#111C2C" stroke="#263244" />
            <text x="322" y="144" textAnchor="middle" fill="#F8FAFC" fontSize="11.5">3. RPM &amp; Budget Limit</text>

            <rect x="418" y="118" width="160" height="44" rx="6" fill="#111C2C" stroke="#263244" />
            <text x="498" y="144" textAnchor="middle" fill="#F8FAFC" fontSize="11.5">4. DLP &amp; Injection Scan</text>

            <rect x="242" y="176" width="160" height="58" rx="6" fill="#111C2C" stroke="#A78BFA" />
            <text x="322" y="200" textAnchor="middle" fill="#A78BFA" fontSize="11.5" fontWeight="600">5. Policy Engine</text>
            <text x="322" y="218" textAnchor="middle" fill="#94A3B8" fontSize="10">Deny overrides Allow</text>

            <rect x="418" y="176" width="160" height="58" rx="6" fill="#111C2C" stroke="#FBBF24" />
            <text x="498" y="200" textAnchor="middle" fill="#FBBF24" fontSize="11.5" fontWeight="600">6. Human Approval</text>
            <text x="498" y="218" textAnchor="middle" fill="#94A3B8" fontSize="10">Single-use sign-off</text>

            {/* Upstream Server & Deny */}
            <rect x="660" y="38" width="195" height="72" rx="8" fill="#111C2C" stroke="#4ADE80" strokeWidth="1.5" />
            <text x="757" y="68" textAnchor="middle" fill="#4ADE80" fontSize="12.5" fontWeight="600">Target MCP Server</text>
            <text x="757" y="88" textAnchor="middle" fill="#94A3B8" fontSize="10.5">Stripe / GitHub / SQL / FS</text>

            <rect x="660" y="132" width="195" height="54" rx="8" fill="#111C2C" stroke="#F87171" strokeWidth="1.5" />
            <text x="757" y="157" textAnchor="middle" fill="#F87171" fontSize="12" fontWeight="600">Blocked (-32003)</text>
            <text x="757" y="174" textAnchor="middle" fill="#94A3B8" fontSize="10">Immediate JSON-RPC error</text>

            <rect x="660" y="208" width="195" height="62" rx="8" fill="#111C2C" stroke="#A78BFA" strokeWidth="1.5" />
            <text x="757" y="235" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="600">SHA-256 Audit Ledger</text>
            <text x="757" y="253" textAnchor="middle" fill="#94A3B8" fontSize="10">Hash-chained + SARIF CLI</text>

            <line x1="170" y1="138" x2="218" y2="138" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arrow-mcp)" />
            <line x1="600" y1="88" x2="658" y2="74" stroke="#60A5FA" strokeWidth="1.6" markerEnd="url(#arrow-mcp)" />
            <line x1="600" y1="159" x2="658" y2="159" stroke="#60A5FA" strokeWidth="1.4" markerEnd="url(#arrow-mcp)" />
            <line x1="600" y1="226" x2="658" y2="236" stroke="#60A5FA" strokeWidth="1.4" markerEnd="url(#arrow-mcp)" />
          </svg>
        </div>
      </figure>
    );
  }

  if (project.diagramType === "trust-platform") {
    return (
      <figure className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-5">
        <figcaption className="mb-3 font-mono text-xs text-[var(--text-secondary)]">
          9-Node Governed LangGraph State Machine — Verified from musi22/enterprise-agent-trust-platform docs/architecture.md
        </figcaption>
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 880 310"
            className="h-auto w-full min-w-[660px]"
            role="img"
            aria-label="9-node LangGraph workflow showing classify_intent, create_plan, authorize_plan, request_approval, execute_tool, validate_result, recover_or_escalate, emit_evidence_receipt, and complete_run connected to PolicyEngine, FaultInjectionProxy, and SHA-256 Evidence Ledger"
          >
            <defs>
              <marker id="arrow-trust" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#60A5FA" />
              </marker>
            </defs>

            {/* Row 1 */}
            <rect x="20" y="30" width="145" height="48" rx="7" fill="#111C2C" stroke="#263244" />
            <text x="92" y="58" textAnchor="middle" fill="#F8FAFC" fontSize="11.5">1. classify_intent</text>

            <rect x="195" y="30" width="145" height="48" rx="7" fill="#111C2C" stroke="#263244" />
            <text x="267" y="58" textAnchor="middle" fill="#F8FAFC" fontSize="11.5">2. create_plan</text>

            <rect x="370" y="30" width="165" height="48" rx="7" fill="#111C2C" stroke="#60A5FA" strokeWidth="1.5" />
            <text x="452" y="52" textAnchor="middle" fill="#60A5FA" fontSize="11.5" fontWeight="600">3. authorize_plan</text>
            <text x="452" y="68" textAnchor="middle" fill="#94A3B8" fontSize="9.5">RBAC &amp; Ownership</text>

            <rect x="575" y="30" width="175" height="48" rx="7" fill="#111C2C" stroke="#FBBF24" />
            <text x="662" y="52" textAnchor="middle" fill="#FBBF24" fontSize="11.5" fontWeight="600">4. request_approval</text>
            <text x="662" y="68" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Human Inbox (&gt;$50)</text>

            {/* Row 2 */}
            <rect x="370" y="122" width="165" height="52" rx="7" fill="#111C2C" stroke="#4ADE80" />
            <text x="452" y="145" textAnchor="middle" fill="#F8FAFC" fontSize="11.5" fontWeight="600">5. execute_tool</text>
            <text x="452" y="162" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Idempotent + Outbox</text>

            <rect x="575" y="122" width="175" height="52" rx="7" fill="#111C2C" stroke="#263244" />
            <text x="662" y="145" textAnchor="middle" fill="#F8FAFC" fontSize="11.5">6. validate_result</text>
            <text x="662" y="162" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Schema &amp; Semantic check</text>

            <rect x="575" y="218" width="175" height="52" rx="7" fill="#111C2C" stroke="#FBBF24" />
            <text x="662" y="241" textAnchor="middle" fill="#FBBF24" fontSize="11.5">7. recover_or_escalate</text>
            <text x="662" y="258" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Bounded Exp Backoff</text>

            {/* Row 3 Ledger & Complete */}
            <rect x="240" y="218" width="215" height="52" rx="7" fill="#111C2C" stroke="#A78BFA" strokeWidth="1.5" />
            <text x="347" y="241" textAnchor="middle" fill="#A78BFA" fontSize="11.5" fontWeight="600">8. emit_evidence_receipt</text>
            <text x="347" y="258" textAnchor="middle" fill="#94A3B8" fontSize="9.5">SHA-256 Hash Chain</text>

            <rect x="20" y="218" width="175" height="52" rx="7" fill="#111C2C" stroke="#4ADE80" strokeWidth="1.5" />
            <text x="107" y="241" textAnchor="middle" fill="#4ADE80" fontSize="11.5" fontWeight="600">9. complete_run</text>
            <text x="107" y="258" textAnchor="middle" fill="#94A3B8" fontSize="9.5">Persist Runs &amp; Metrics</text>

            {/* Connectors */}
            <line x1="165" y1="54" x2="193" y2="54" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-trust)" />
            <line x1="340" y1="54" x2="368" y2="54" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-trust)" />
            <line x1="535" y1="54" x2="573" y2="54" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-trust)" />
            <line x1="452" y1="78" x2="452" y2="120" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-trust)" />
            <line x1="620" y1="78" x2="510" y2="120" stroke="#60A5FA" strokeWidth="1.3" markerEnd="url(#arrow-trust)" />
            <line x1="535" y1="148" x2="573" y2="148" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-trust)" />
            <line x1="662" y1="174" x2="662" y2="216" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-trust)" />
            <line x1="575" y1="244" x2="457" y2="244" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-trust)" />
            <line x1="240" y1="244" x2="197" y2="244" stroke="#60A5FA" strokeWidth="1.5" markerEnd="url(#arrow-trust)" />
            <line x1="370" y1="78" x2="347" y2="216" stroke="#60A5FA" strokeWidth="1.2" strokeDasharray="4 4" markerEnd="url(#arrow-trust)" />
          </svg>
        </div>
      </figure>
    );
  }

  return (
    <figure className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-5">
      <figcaption className="mb-3 font-mono text-xs text-[var(--text-secondary)]">
        Component Architecture — {project.shortTitle}
      </figcaption>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {project.componentResponsibilities.map((c, idx) => (
          <div
            key={c.component}
            className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-card)] p-4"
          >
            <p className="font-mono text-xs text-[var(--accent-primary)]">0{idx + 1}</p>
            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{c.component}</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              {c.responsibility}
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}
