export interface CapabilityItem {
  name: string;
  proofLabel: string;
  proofHref: string;
}

export interface EngineeringCapabilityGroup {
  id: string;
  title: string;
  description: string;
  items: CapabilityItem[];
}

export const ENGINEERING_CAPABILITY_GROUPS: EngineeringCapabilityGroup[] = [
  {
    id: "backend-engineering",
    title: "Backend Engineering",
    description:
      "Typed API services, concurrent I/O pipelines, relational modeling, and bidirectional real-time transport.",
    items: [
      { name: "Python", proofLabel: "StreamAlpha / MCPShield", proofHref: "/projects/streamalpha" },
      { name: "FastAPI", proofLabel: "StreamAlpha Gateway", proofHref: "/projects/streamalpha" },
      { name: "REST APIs", proofLabel: "Trust Platform API v1", proofHref: "/projects/enterprise-agent-trust-platform" },
      { name: "asyncio", proofLabel: "Pipecat #7332 / WS Queues", proofHref: "/open-source" },
      { name: "Node.js", proofLabel: "MCPShield CLI", proofHref: "/projects/mcpshield" },
      { name: "Express.js", proofLabel: "Backend Services", proofHref: "/projects" },
      { name: "SQLAlchemy", proofLabel: "MCPShield Async DB", proofHref: "/projects/mcpshield" },
      { name: "WebSockets", proofLabel: "OpenEnv #1325 / StreamAlpha", proofHref: "/open-source" },
    ],
  },
  {
    id: "distributed-systems",
    title: "Distributed Systems",
    description:
      "Decoupled event streaming, bounded backpressure controls, slow-client isolation, and safe retry semantics.",
    items: [
      { name: "Kafka", proofLabel: "StreamAlpha Ingestion", proofHref: "/projects/streamalpha" },
      { name: "Redpanda", proofLabel: "StreamAlpha Broker", proofHref: "/projects/streamalpha" },
      { name: "Event-Driven Architecture", proofLabel: "RevenueGuard / StreamAlpha", proofHref: "/projects/revenueguard" },
      { name: "Backpressure", proofLabel: "Bounded WS Queues", proofHref: "/writing/understanding-backpressure-in-event-driven-systems" },
      { name: "Asynchronous Programming", proofLabel: "OpenEnv / Pipecat", proofHref: "/open-source" },
      { name: "Idempotency", proofLabel: "Trust Platform / LiteLLM #44524", proofHref: "/projects/enterprise-agent-trust-platform" },
    ],
  },
  {
    id: "data-infrastructure",
    title: "Data Infrastructure",
    description:
      "Transactional persistence, time-bucketed aggregations, low-latency caching, and schema migrations.",
    items: [
      { name: "PostgreSQL", proofLabel: "OHLCV & Audit Ledgers", proofHref: "/projects/streamalpha" },
      { name: "Redis", proofLabel: "Tick Cache & Rate Limits", proofHref: "/projects/streamalpha" },
      { name: "SQL", proofLabel: "Relational Schemas & Indexes", proofHref: "/projects/mcpshield" },
    ],
  },
  {
    id: "ai-infrastructure",
    title: "AI Infrastructure",
    description:
      "Protocol-level tool governance, stateful orchestration, human approval pauses, and durable workflows.",
    items: [
      { name: "MCP", proofLabel: "MCPShield / OpenEnv #1325", proofHref: "/projects/mcpshield" },
      { name: "JSON-RPC", proofLabel: "OpenEnv #1325 / MCP Gateway", proofHref: "/open-source" },
      { name: "LangGraph", proofLabel: "9-Node State Machine", proofHref: "/projects/enterprise-agent-trust-platform" },
      { name: "LangChain", proofLabel: "Core PR #40680", proofHref: "/open-source" },
      { name: "RAG", proofLabel: "Retrieval Prototyping", proofHref: "/projects" },
      { name: "Human-in-the-Loop Workflows", proofLabel: "Temporal #368 / Trust Platform", proofHref: "/open-source" },
    ],
  },
  {
    id: "reliability-security",
    title: "Reliability & Security",
    description:
      "Zero-trust boundary controls, SSRF/DLP defenses, cryptographic audit trails, and runtime telemetry.",
    items: [
      { name: "RBAC", proofLabel: "Trust Platform / RevenueGuard", proofHref: "/projects/enterprise-agent-trust-platform" },
      { name: "Tenant Isolation", proofLabel: "Workspace Scoping", proofHref: "/projects/mcpshield" },
      { name: "Audit Logging", proofLabel: "SHA-256 Hash Chains", proofHref: "/projects/mcpshield" },
      { name: "Bounded Retries", proofLabel: "Exponential Backoff", proofHref: "/projects/enterprise-agent-trust-platform" },
      { name: "Prometheus", proofLabel: "StreamAlpha WS Metrics", proofHref: "/projects/streamalpha" },
      { name: "Grafana", proofLabel: "StreamAlpha Dashboards", proofHref: "/projects/streamalpha" },
      { name: "OpenTelemetry", proofLabel: "Service Instrumentation", proofHref: "/projects/streamalpha" },
    ],
  },
  {
    id: "infrastructure-testing",
    title: "Infrastructure & Testing",
    description:
      "Containerized environments, deterministic offline test suites, CI pipelines, and end-to-end verification.",
    items: [
      { name: "Docker", proofLabel: "Multi-Service Stacks", proofHref: "/projects/streamalpha" },
      { name: "Linux", proofLabel: "Container & Runtime Env", proofHref: "/projects" },
      { name: "GitHub Actions", proofLabel: "CI & SARIF Pipelines", proofHref: "/projects/mcpshield" },
      { name: "Pytest", proofLabel: "Model-Optimizer / Temporal", proofHref: "/open-source" },
      { name: "Integration Testing", proofLabel: "OpenSearch #168 / OpenEnv", proofHref: "/open-source" },
      { name: "Playwright", proofLabel: "Operations Worker & Portfolio E2E", proofHref: "/projects/autonomous-operations-worker" },
    ],
  },
];
