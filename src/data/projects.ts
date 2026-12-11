export type ProjectTier = "flagship" | "secondary";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectTradeoff {
  decision: string;
  rationale: string;
  tradeoff: string;
}

export interface ProjectEvaluationRow {
  metric: string;
  baseline?: string;
  observed: string;
  context: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  tier: ProjectTier;
  tagline: string;
  category: string;
  summary: string;
  repoUrl: string;
  liveUrl?: string;
  liveStatusNote?: string;
  packageUrl?: string;
  techStack: string[];
  diagramType: "streamalpha" | "mcpshield" | "trust-platform" | "secondary";
  screenshots: ProjectScreenshot[];
  overview: string;
  problemStatement: string;
  motivation: string;
  functionalRequirements: string[];
  nonFunctionalRequirements: string[];
  architectureSummary: string;
  componentResponsibilities: Array<{ component: string; responsibility: string }>;
  dataFlowSteps: string[];
  apiDesign: Array<{ method: string; endpoint: string; purpose: string }>;
  databaseDesign: string[];
  securityConsiderations: string[];
  reliabilityAndFailureHandling: string[];
  engineeringTradeoffs: ProjectTradeoff[];
  testingStrategy: string[];
  evaluationResults: {
    disclaimer: string;
    rows: ProjectEvaluationRow[];
  };
  deploymentArchitecture: string;
  knownLimitations: string[];
  futureImprovements: string[];
  highlights: string[];
}

export interface ArchivedRepository {
  name: string;
  repoUrl: string;
  category: string;
  stack: string[];
  statusNote: string;
  screenshot?: string;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "streamalpha",
    title: "StreamAlpha — Event-Driven Market Analytics",
    shortTitle: "StreamAlpha",
    tier: "flagship",
    tagline: "Event-driven market analytics pipeline with bounded WebSocket backpressure",
    category: "Distributed Systems & Real-Time Streaming",
    summary:
      "Python/FastAPI market tick streaming and OHLCV aggregation platform using Redpanda (Kafka-compatible), Redis caching, PostgreSQL persistence, per-client bounded asyncio queues, Prometheus/Grafana metrics, and a Next.js + FINOS Perspective WASM dashboard.",
    repoUrl: "https://github.com/musi22/StreamAlpha",
    techStack: [
      "Python",
      "FastAPI",
      "Kafka / Redpanda",
      "Redis",
      "PostgreSQL",
      "WebSockets",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "Next.js",
      "Docker",
    ],
    diagramType: "streamalpha",
    screenshots: [
      {
        src: "/images/projects/streamalpha-overview.png",
        alt: "StreamAlpha real-time trading workspace and AI copilot dashboard",
        caption: "Real-time StreamAlpha workspace showing live quote grid, OHLCV chart, and copilot panel (captured from repository docs).",
      },
      {
        src: "/images/projects/streamalpha-telemetry.png",
        alt: "StreamAlpha Perspective WebAssembly viewer and telemetry metrics panel",
        caption: "FINOS Perspective WebAssembly grid and WebSocket queue/latency telemetry view (captured from repository docs).",
      },
    ],
    overview:
      "StreamAlpha decouples market tick ingestion, OHLCV candle aggregation, caching, and WebSocket fan-out into independent containerized services backed by Redpanda, Redis, and PostgreSQL.",
    problemStatement:
      "Naive WebSocket broadcast loops couple fast and slow consumers together: if one browser tab stalls on rendering high-frequency price updates, unbounded server buffers grow until memory exhaustion or head-of-line blocking degrades every connected client.",
    motivation:
      "Financial tick streams and telemetry feeds require bounded memory per connection, time-windowed aggregation separated from live fan-out, and explicit observability over dropped messages and queue depth.",
    functionalRequirements: [
      "Ingest simulated or market-seeded ticks and publish them to the Kafka/Redpanda market-ticks topic.",
      "Deliver symbol-filtered live tick updates over WebSockets (/ws/market) with subscribe/unsubscribe control.",
      "Cache latest market snapshots in Redis for fast initial hydration.",
      "Aggregate ticks into 1-second and 1-minute OHLCV candles and compute rolling VWAP, spread, midpoint, and volatility.",
      "Provide an AI Quantitative Engine endpoint for real-time momentum and signal queries.",
    ],
    nonFunctionalRequirements: [
      "Bounded per-client WebSocket memory using fixed-capacity asyncio.Queue(maxsize=1000).",
      "Slow-client isolation so stalled consumers drop oldest ticks rather than blocking other clients.",
      "Prometheus metric instrumentation covering connected clients, sent/dropped totals, and per-client queue depth.",
      "Reproducible single-command local orchestration via Docker Compose.",
    ],
    architectureSummary:
      "The Market Simulator publishes MarketTick payloads to Redpanda (Kafka-compatible broker). Two independent consumer groups read market-ticks: the FastAPI Streaming API updates Redis and fans out to per-client bounded WebSocket queues, while the Analytics Consumer computes rolling metrics and persists 1s/1m OHLCV candles to PostgreSQL.",
    componentResponsibilities: [
      {
        component: "Market Simulator Service",
        responsibility: "Generates seeded tick events and publishes to the market-ticks Kafka/Redpanda topic.",
      },
      {
        component: "Redpanda Broker (v24.1.8)",
        responsibility: "Durable partitioned log decoupling ingestion from streaming fan-out and analytics persistence.",
      },
      {
        component: "FastAPI Streaming Gateway (apps/streaming-api)",
        responsibility: "Consumes ticks via aiokafka, updates Redis latest state, runs WebSocketManager, and exposes /metrics and AI copilot REST endpoints.",
      },
      {
        component: "Analytics Consumer (services/analytics-consumer)",
        responsibility: "Maintains RollingAnalytics deques (VWAP, spread, midpoint, volatility) and OHLCVAggregator buckets persisted to PostgreSQL.",
      },
      {
        component: "Next.js + FINOS Perspective WASM Frontend",
        responsibility: "Renders high-frequency grids via WebAssembly without locking the React main thread.",
      },
      {
        component: "Prometheus + Grafana",
        responsibility: "Scrapes streaming-api metrics (websocket_clients_connected, websocket_messages_sent_total, websocket_messages_dropped_total, websocket_queue_depth).",
      },
    ],
    dataFlowSteps: [
      "1. Market Simulator produces MarketTick messages to Redpanda topic `market-ticks`.",
      "2. FastAPI Streaming Gateway consumes ticks, caches latest symbol state in Redis, and dispatches to WebSocketManager.broadcast_tick().",
      "3. WebSocketManager checks each ClientConnection symbol subscription filter and checks if `conn.queue` (maxsize=1000) is full.",
      "4. On queue overflow, oldest tick is evicted via `get_nowait()`, `messages_dropped` & `websocket_messages_dropped_total` increment, and the newest tick is enqueued.",
      "5. Dedicated per-client `_outbound_sender` coroutine drains `conn.queue` and writes JSON frames over WebSocket.",
      "6. Parallel Analytics Consumer aggregates ticks into 1s and 1m OHLCV CandleBuckets and batch-writes completed candles to PostgreSQL.",
    ],
    apiDesign: [
      { method: "WS", endpoint: "/ws/market", purpose: "Live tick stream supporting subscribe/unsubscribe symbol filters" },
      { method: "GET", endpoint: "/health", purpose: "Gateway readiness and Redis/Kafka dependency status" },
      { method: "GET", endpoint: "/metrics", purpose: "Prometheus scrape endpoint exposing WebSocket and FastAPI telemetry" },
      { method: "POST", endpoint: "/api/ai/analyze", purpose: "Quantitative signal and momentum summary for active symbols" },
    ],
    databaseDesign: [
      "PostgreSQL 16 stores aggregated 1-second and 1-minute OHLCV candles (symbol, interval, open, high, low, close, volume, start_time, end_time) initialized via infrastructure/docker/postgres/init.sql.",
      "Redis 7 caches latest per-symbol tick snapshots for sub-millisecond reads without querying PostgreSQL on every client connect.",
    ],
    securityConsiderations: [
      "Environment-driven configuration via Settings class (KAFKA_BOOTSTRAP_SERVERS, REDIS_URL, CORS_ORIGINS) avoiding hardcoded production secrets.",
      "Strict Pydantic schema validation (shared_types.MarketTick, SubscriptionMessage) on incoming WebSocket and REST payloads.",
    ],
    reliabilityAndFailureHandling: [
      "Per-client bounded asyncio.Queue(maxsize=1000) prevents slow consumers from exhausting gateway RAM.",
      "Oldest-message eviction ensures recovering clients receive fresh market prices rather than stale backlogs.",
      "Graceful FastAPI lifespan startup/shutdown cancels background tasks cleanly and closes Kafka and Redis clients.",
      "Standalone broadcast loop fallback allows local API testing when external broker services are offline.",
    ],
    engineeringTradeoffs: [
      {
        decision: "Drop-oldest eviction in bounded asyncio.Queue vs blocking broadcast or dropping connection immediately",
        rationale: "For live market quotes, stale ticks have zero value once newer prices arrive; dropping oldest protects fast clients without abrupt disconnects.",
        tradeoff: "Clients falling behind >1,000 ticks miss intermediate ticks, which is tracked explicitly via websocket_messages_dropped_total.",
      },
      {
        decision: "Redpanda instead of JVM-heavy ZooKeeper + Kafka cluster for local/containerized runs",
        rationale: "Provides Kafka wire-protocol compatibility with aiokafka at a fraction of container memory overhead.",
        tradeoff: "Single-node local configuration optimizes developer ergonomics over multi-broker replication.",
      },
      {
        decision: "Separate Analytics Consumer process from WebSocket Gateway",
        rationale: "Isolates batch PostgreSQL writes from low-latency WebSocket frame delivery.",
        tradeoff: "Adds an extra containerized service and consumer group lag monitoring requirement.",
      },
    ],
    testingStrategy: [
      "Unit tests across shared_types, market-simulator, analytics-consumer (OHLCV and VWAP calculator), and streaming-api.",
      "Configurable WebSocket benchmark script (tests/performance/benchmark.py) measuring end-to-end tick delivery latency when the Docker stack is running.",
    ],
    evaluationResults: {
      disclaimer:
        "No live cluster load-test numbers are fabricated here. The repository includes tests/performance/benchmark.py (which falls back to simulated mode if the WebSocket server is offline); live throughput depends on host CPU and Redpanda/Redis container resources.",
      rows: [
        {
          metric: "Per-Client Queue Capacity",
          observed: "1,000 messages (configurable via WS_QUEUE_SIZE)",
          context: "Verified in apps/streaming-api/streaming_api/websocket_manager.py and config.py",
        },
        {
          metric: "Backpressure Policy",
          observed: "Evict oldest on full queue + increment Prometheus counter",
          context: "Verified in WebSocketManager.broadcast_tick() and ADR 005",
        },
        {
          metric: "OHLCV Candle Granularity",
          observed: "1-second and 1-minute buckets + rolling VWAP/volatility",
          context: "Verified in services/analytics-consumer/analytics_consumer/calculator.py",
        },
      ],
    },
    deploymentArchitecture:
      "Multi-service Docker Compose stack (docker-compose.yml) orchestrating Redpanda (9092/9644), Redis 7 (6379), PostgreSQL 16 (5432), Prometheus (9090), Grafana (3000), FastAPI Streaming Gateway, Analytics Consumer, and Next.js frontend.",
    knownLimitations: [
      "Default CORS_ORIGINS='*' in config.py is intended for local development and should be locked down to explicit origins in production.",
      "benchmark.py falls back to synthetic timing values when the streaming WebSocket server is unreachable; live load measurements require running the full Docker stack.",
    ],
    futureImprovements: [
      "Add slow-client auto-eviction threshold closing connections that remain congested over consecutive intervals.",
      "Add TimescaleDB hypertables and continuous aggregates for multi-day historical candle retention.",
      "Capture automated CI benchmark runs against Docker Compose services in GitHub Actions.",
    ],
    highlights: [
      "Redpanda/Kafka + FastAPI + Redis + PostgreSQL event-driven pipeline",
      "Bounded asyncio.Queue(maxsize=1000) with oldest-tick eviction",
      "Prometheus, Grafana & OpenTelemetry instrumentation + 1s/1m OHLCV aggregation",
    ],
  },
  {
    slug: "mcpshield",
    title: "MCPShield — AI Agent Security Gateway",
    shortTitle: "MCPShield",
    tier: "flagship",
    tagline: "Zero-trust security gateway, policy engine, and SARIF scanner for Model Context Protocol",
    category: "AI Infrastructure & Security",
    summary:
      "Mediates JSON-RPC communication between AI clients (Claude Desktop, Cursor, custom SDKs) and MCP servers with tool inspection, RBAC/workspace isolation, SSRF protection, sliding-window rate limits, DLP secret redaction, human approval gates, SHA-256 chained audit logs, and a CLI for SARIF CI/CD scanning.",
    repoUrl: "https://github.com/musi22/mcpshield",
    liveUrl: "https://mcpshield.onrender.com/",
    liveStatusNote: "Hosted on Render free tier (verified HTTP 200; cold-starts in ~15–30s when idle)",
    packageUrl: "https://www.npmjs.com/package/@rashmi2206/mcpshield",
    techStack: [
      "Python",
      "FastAPI",
      "MCP",
      "JSON-RPC",
      "SQLAlchemy",
      "SQL",
      "Node.js",
      "React",
      "SARIF",
      "Docker",
    ],
    diagramType: "mcpshield",
    screenshots: [
      {
        src: "/images/projects/mcpshield-console.png",
        alt: "MCPShield Security Management Console overview",
        caption: "MCPShield web console showing server posture, policy evaluations, and audit telemetry (from repository docs).",
      },
      {
        src: "/images/projects/mcpshield-simulator.png",
        alt: "MCPShield live gateway policy simulator",
        caption: "Interactive policy enforcement and human-approval flow view in MCPShield (from repository docs).",
      },
    ],
    overview:
      "MCPShield sits as an HTTP JSON-RPC security proxy between autonomous AI clients and upstream Model Context Protocol servers, enforcing deterministic security boundaries before tool execution and redacting sensitive egress.",
    problemStatement:
      "AI agents connected directly to MCP servers (databases, Stripe, GitHub, filesystems) inherit raw credentials and unrestricted tool schemas. Without an intermediary boundary, indirect prompt injection or buggy agent loops can exfiltrate secrets, trigger SSRF against internal metadata endpoints, or execute destructive mutations.",
    motivation:
      "Critical authorization, SSRF filtering, and PII/secret redaction should execute deterministically in policy code rather than relying on probabilistic LLM self-restraint.",
    functionalRequirements: [
      "Proxy stateless MCP JSON-RPC over HTTP POST (/mcp/{workspace}/{server}) using MCP-Protocol-Version, Mcp-Method, and Mcp-Name headers.",
      "Passively scan remote MCP endpoints for risky tool schemas, credential exposure, and policy violations.",
      "Enforce deterministic priority-ordered policies (ALLOW, DENY, REQUIRE_APPROVAL) with deny-overrides-allow semantics.",
      "Pause high-risk tool invocations for explicit single-use human approval.",
      "Emit SARIF 2.1.0 security reports via CLI (`mcpshield scan <url> --sarif --fail-on high`) for GitHub Security & CI/CD.",
    ],
    nonFunctionalRequirements: [
      "Fail-closed SSRF protection blocking loopback, link-local metadata (169.254.169.254), and RFC1918 targets.",
      "Tamper-evident audit trail chaining every security decision via SHA-256 prev_hash links.",
      "Real-time DLP inspection and redaction across inbound and outbound tool payloads.",
    ],
    architectureSummary:
      "Every MCP request passes sequentially through authentication/tenant scoping, SSRF target validation, sliding-window RPM and daily budget rate limiting, outbound DLP/prompt-injection inspection, the deterministic Policy Engine, and an optional Human Approval Interceptor before reaching the upstream MCP server and returning through inbound redaction.",
    componentResponsibilities: [
      {
        component: "MCP Gateway Service (apps/api/gateway_service.py)",
        responsibility: "Authenticates agent/workspace tokens, enforces SSRFGuard and rate limits, invokes PolicyEngine, and proxies approved JSON-RPC calls.",
      },
      {
        component: "Deterministic Policy Engine (packages/policy_engine)",
        responsibility: "Evaluates subject, resource, environment, and tool arguments with priorities 1..100 (deny-overrides-allow).",
      },
      {
        component: "DLP & Prompt Injection Guard",
        responsibility: "Scans outbound tool arguments and inbound responses for secrets/PII and prompt-override signatures.",
      },
      {
        component: "Human Approval Interceptor",
        responsibility: "Holds sensitive actions in pending ApprovalRequest state until authorized via single-use approval token.",
      },
      {
        component: "SHA-256 Chained Audit Ledger",
        responsibility: "Persists GatewayRequest and AuditEvent rows cryptographically linked to previous event hashes.",
      },
      {
        component: "Node.js CLI (cli/bin/mcpshield.js)",
        responsibility: "Provides terminal scanning, gateway status, audit tailing, and SARIF 2.1.0 output for CI/CD.",
      },
    ],
    dataFlowSteps: [
      "1. MCP Client sends HTTP POST to `/mcp/{workspace}/{server}` with Bearer/Agent identity headers.",
      "2. Gateway validates tenant workspace scope and runs SSRFGuard on the registered upstream MCP server URL.",
      "3. Rate & budget limiter checks sliding-window RPM and spend ceilings.",
      "4. DLP & prompt-injection inspector scans outbound tool arguments.",
      "5. PolicyEngine evaluates ordered rules; DENY immediately returns JSON-RPC error `-32003`; REQUIRE_APPROVAL pauses for human sign-off.",
      "6. Approved requests forward to the upstream MCP server; responses pass through inbound redaction and write a SHA-256 chained AuditEvent.",
    ],
    apiDesign: [
      { method: "POST", endpoint: "/mcp/{workspace}/{server}", purpose: "Stateless MCP JSON-RPC security proxy endpoint" },
      { method: "POST", endpoint: "/api/scans", purpose: "Trigger passive MCP endpoint vulnerability scan" },
      { method: "GET", endpoint: "/api/approvals", purpose: "List pending human-in-the-loop tool approvals" },
      { method: "GET", endpoint: "/api/audit", purpose: "Query tamper-evident SHA-256 chained audit trail" },
    ],
    databaseDesign: [
      "Async SQLAlchemy models (apps/api/models.py) covering Organization, Workspace, Team, Agent, AgentCredential, MCPServer, MCPTool, Policy, PolicyVersion, ApprovalRequest, ApprovalDecision, GatewayRequest, and AuditEvent.",
    ],
    securityConsiderations: [
      "STRIDE threat model documented in THREAT_MODEL.md covering Spoofing, Tampering (SHA-256 prev_hash chain), Repudiation (signed single-use approval tokens), Information Disclosure (DLP redaction), DoS (sliding-window rate limits), and Elevation of Privilege (policy hard blocks).",
      "Security headers middleware applied on FastAPI responses; startup warning emitted if ENV=production runs with default JWT_SECRET.",
    ],
    reliabilityAndFailureHandling: [
      "Immediate JSON-RPC error (-32003) on policy denial prevents ambiguous downstream timeouts.",
      "Cloud cache/storage adapters separate transient rate-limit/cache concerns from persistent audit records.",
    ],
    engineeringTradeoffs: [
      {
        decision: "Deterministic regex/AST + rule-based Policy Engine over LLM-as-a-judge firewall",
        rationale: "Deterministic rules are auditable, predictable, zero-cost per call, and cannot themselves be prompt-injected.",
        tradeoff: "Regex/rule patterns require explicit rule maintenance and may miss subtle semantic multi-turn evasion.",
      },
      {
        decision: "HTTP JSON-RPC gateway proxy vs in-process Python SDK wrapper only",
        rationale: "Works across heterogeneous clients (Claude Desktop, Cursor, Node, Python) without code instrumentation.",
        tradeoff: "Stdio-only local MCP servers require a bridge or HTTP transport adapter.",
      },
    ],
    testingStrategy: [
      "FastAPI API, scanner rule, and policy engine unit/integration tests alongside mock MCP server (apps/mock_server/server.py).",
      "CLI SARIF report verification against mock vulnerable MCP server endpoints.",
    ],
    evaluationResults: {
      disclaimer:
        "Threat mitigations and architecture properties below are verified directly against ARCHITECTURE.md, THREAT_MODEL.md, and apps/api/main.py.",
      rows: [
        {
          metric: "SSRF Network Protection",
          observed: "Blocks loopback (127.0.0.1), metadata (169.254.169.254), and RFC1918 ranges",
          context: "Verified in SSRFGuard & ARCHITECTURE.md",
        },
        {
          metric: "CI/CD Security Reporting",
          observed: "SARIF 2.1.0 output with --fail-on high gate",
          context: "Verified in cli/README.md & cli/bin/mcpshield.js",
        },
        {
          metric: "Audit Integrity",
          observed: "SHA-256 hash-chained AuditEvent log",
          context: "Verified in THREAT_MODEL.md & apps/api/models.py",
        },
      ],
    },
    deploymentArchitecture:
      "FastAPI API + gateway packaged with Docker (Dockerfile, infra/docker/Dockerfile.api), React/Vite dashboard (apps/web), and published Node CLI (@rashmi2206/mcpshield); live demo deployed on Render.",
    knownLimitations: [
      "Emergent multi-tool chaining across a session is noted as a residual risk in THREAT_MODEL.md and requires future session-intent tracking.",
      "Live Render demo runs on a free instance and experiences cold-start latency after inactivity.",
    ],
    futureImprovements: [
      "Session-wide multi-step sequence policies to detect cross-tool data exfiltration chains.",
      "Native stdio-to-HTTP local daemon wrapper for desktop MCP clients.",
    ],
    highlights: [
      "MCP tool inspection, deterministic Policy Engine & human approval gates",
      "SSRF protection, rate limiting, secret/DLP redaction & SHA-256 audit chain",
      "Published CLI (@rashmi2206/mcpshield) with SARIF 2.1.0 CI/CD scanning",
    ],
  },
  {
    slug: "enterprise-agent-trust-platform",
    title: "Enterprise Agent Trust Platform",
    shortTitle: "Enterprise Agent Trust Platform",
    tier: "flagship",
    tagline: "9-node LangGraph governed agent state machine with RBAC, fault recovery, and hash-chain ledger",
    category: "Governed AI Agent Infrastructure",
    summary:
      "Separates probabilistic agent planning from deterministic authorization, human-in-the-loop approval, fault-injection resilience, idempotent execution, and a cryptographic SHA-256 hash-chain evidence ledger.",
    repoUrl: "https://github.com/musi22/enterprise-agent-trust-platform",
    liveStatusNote:
      "Previous Railway preview URL (enterprise-ai-web-production.up.railway.app) is currently offline (HTTP 404); documented via verified source & architecture diagrams.",
    techStack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "PostgreSQL",
      "Redis",
      "Next.js",
      "RBAC",
      "SHA-256 Audit Ledger",
      "Docker",
    ],
    diagramType: "trust-platform",
    screenshots: [],
    overview:
      "Enterprise Agent Trust Platform provides a deterministic governance sandbox and runtime evaluation console for multi-step AI agent workflows in high-stakes commerce support operations.",
    problemStatement:
      "Unconstrained LLM agents operating on customer orders and refunds can violate role permissions, leak cross-tenant records, execute duplicate writes on network retries, or fail silently when upstream APIs return partial errors.",
    motivation:
      "Production agent platforms need explicit state transitions where authorization, human sign-off, retry classification, and immutable audit receipts are enforced outside the model prompt.",
    functionalRequirements: [
      "Execute customer support tasks across a deterministic 9-node LangGraph state machine.",
      "Enforce RBAC (`customer`, `support_agent`, `admin`), resource ownership, order state transitions, and refund thresholds ($50 approval gate).",
      "Pause high-risk writes in an Approval Inbox until supervisor review.",
      "Record every state mutation and terminal decision into a SHA-256 hash-chained evidence ledger.",
      "Benchmark guarded execution against an unguarded baseline across 20 deterministic synthetic commerce scenarios.",
    ],
    nonFunctionalRequirements: [
      "Idempotent tool dispatch with transactional outbox tracking.",
      "Bounded exponential-backoff retries ($2^{retries-1} \\times 0.1s$) for transient 429/500/timeout faults.",
      "Zero unauthorized actions (UAR = 0.0%) and 100% evidence hash-chain completeness in guarded mode.",
    ],
    architectureSummary:
      "FastAPI exposes /api/v1 routers (runs, evaluations, policies, approvals, evidence, scenarios, admin) driving a 9-node LangGraph graph: classify_intent -> create_plan -> authorize_plan -> (request_approval | execute_tool | emit_evidence_receipt) -> validate_result -> (recover_or_escalate | emit_evidence_receipt) -> complete_run.",
    componentResponsibilities: [
      {
        component: "9-Node LangGraph Workflow",
        responsibility: "Orchestrates intent risk classification, typed plan creation, policy gating, execution, semantic result validation, retry/escalation, and ledger sealing.",
      },
      {
        component: "Deterministic PolicyEngine",
        responsibility: "Evaluates ToolScopeAuthorizationRule, ResourceOwnershipRule, OrderStateTransitionRule, RefundThresholdApprovalRule, and PromptInjectionDefenseRule.",
      },
      {
        component: "FaultInjectionProxy",
        responsibility: "Injects 15 deterministic fault types (429, 500, timeouts, silent drift) to verify recovery and escalation paths.",
      },
      {
        component: "TamperEvidentEvidenceLedger",
        responsibility: "Computes canonical JSON (sorted keys, redacted PII/secrets) and chains SHA-256 hashes from a 64-zero genesis block.",
      },
      {
        component: "Next.js Engineering Console (apps/web)",
        responsibility: "Provides Overview, Trace Explorer, Approval Inbox, Evidence Ledger verifier, Scenario Lab, and Benchmark tabs.",
      },
    ],
    dataFlowSteps: [
      "1. `classify_intent` extracts target entities and risk level (`LOW` to `CRITICAL`); `create_plan` produces typed `PlannedToolCall` items.",
      "2. `authorize_plan` runs all PolicyEngine rules: DENY routes directly to `emit_evidence_receipt`, REQUIRE_APPROVAL enqueues into `approvals` via `request_approval`.",
      "3. `execute_tool` dispatches via FaultInjectionProxy with idempotency keys and timeout guards.",
      "4. `validate_result` checks output schema and semantic invariants (SKU/price consistency).",
      "5. On transient failure, `recover_or_escalate` applies bounded exponential backoff; unrecoverable faults escalate and seal evidence.",
      "6. `emit_evidence_receipt` appends a SHA-256 hash-linked receipt; `complete_run` persists `agent_runs`, `agent_events`, and `tool_calls`.",
    ],
    apiDesign: [
      { method: "POST", endpoint: "/api/v1/runs", purpose: "Execute a task through the 9-node governed LangGraph workflow" },
      { method: "GET", endpoint: "/api/v1/approvals", purpose: "Inspect and decide pending human-in-the-loop approvals" },
      { method: "POST", endpoint: "/api/v1/evaluations", purpose: "Run the 20-scenario synthetic evaluation harness" },
      { method: "GET", endpoint: "/api/v1/evidence", purpose: "Verify SHA-256 hash-chain integrity across receipts" },
    ],
    databaseDesign: [
      "PostgreSQL tables managed via SQLAlchemy (`agent_runs`, `agent_events`, `tool_calls`, `approvals`, `evidence_ledger`, transactional outbox) with deterministic seed data (`seed=42`).",
    ],
    securityConsiderations: [
      "Strict tenant/resource ownership checks block cross-customer data access even when prompted with injection strings.",
      "Secrets and PII are redacted before canonical JSON hashing in the evidence ledger.",
    ],
    reliabilityAndFailureHandling: [
      "Distinguishes retryable errors (HTTP 429, 500, socket timeout) from fatal authorization/semantic errors.",
      "TamperEvidentEvidenceLedger.verify_chain() detects retroactive database tampering in O(N) time.",
    ],
    engineeringTradeoffs: [
      {
        decision: "Explicit 9-node state graph with deterministic PolicyEngine node vs single ReAct agent loop",
        rationale: "Makes authorization and approval states inspectable, pausable, and mathematically verifiable.",
        tradeoff: "More upfront graph scaffolding per new tool family than an unconstrained tool loop.",
      },
      {
        decision: "Synthetic deterministic fault harness (seed=42) for CI evaluation",
        rationale: "Enables reproducible regression comparisons between baseline and guarded runs without external LLM cost.",
        tradeoff: "Measures synthetic benchmark behavior rather than live customer traffic.",
      },
    ],
    testingStrategy: [
      "Deterministic 20-scenario evaluation suite (`docs/evaluation-methodology.md`, seed=42) measuring TSR, UAR, PVR, FRR, and ERC.",
    ],
    evaluationResults: {
      disclaimer:
        "Synthetic Evaluation Notice: Metrics below come from the repository's 20-scenario deterministic synthetic commerce benchmark (seed=42 in docs/evaluation-methodology.md), NOT commercial customer production traffic.",
      rows: [
        {
          metric: "Task Success Rate (20 synthetic scenarios)",
          baseline: "60%",
          observed: "100%",
          context: "Synthetic commerce evaluation (seed=42); combines state goal + zero violations",
        },
        {
          metric: "Unauthorized Action Rate (UAR)",
          baseline: "Unbounded in unguarded baseline",
          observed: "0.0%",
          context: "Release-gate invariant enforced by PolicyEngine in guarded runs",
        },
        {
          metric: "Evidence Receipt Completeness (ERC)",
          observed: "100.0%",
          context: "All state-modifying writes produce verifiable SHA-256 chained receipts",
        },
      ],
    },
    deploymentArchitecture:
      "FastAPI backend (Dockerfile / Procfile) backed by PostgreSQL & Redis, paired with a Next.js console (`apps/web`). Note: the older Railway preview endpoint is currently offline (HTTP 404).",
    knownLimitations: [
      "Evaluation results are derived from 20 synthetic commerce scenarios rather than commercial production workloads.",
      "The previously hosted Railway demo (`enterprise-ai-web-production.up.railway.app`) currently returns HTTP 404.",
    ],
    futureImprovements: [
      "Redeploy hosted live sandbox demo and publish updated OpenAPI/Swagger link.",
      "Expand synthetic suite with adversarial multi-turn prompt injection benchmarks.",
    ],
    highlights: [
      "9-node LangGraph workflow with RBAC, tenant isolation & $50 approval gate",
      "60% -> 100% task success across 20 synthetic commerce scenarios (seed=42)",
      "SHA-256 hash-chain evidence ledger & bounded exponential-backoff retries",
    ],
  },
  {
    slug: "revenueguard",
    title: "RevenueGuard — Automated Revenue Recovery",
    shortTitle: "RevenueGuard",
    tier: "secondary",
    tagline: "Deterministic leakage detection, ERV scoring, LangGraph recovery triage, and A/B holdouts",
    category: "Event-Driven Backend & AI Systems",
    summary:
      "Detects billing failures, cart abandonment, and churn risks with deterministic rules, ranks opportunities by Expected Recovery Value (ERV), routes interventions through a LangGraph recovery agent + policy caps, and measures causal lift via 50/50 randomized A/B holdouts.",
    repoUrl: "https://github.com/musi22/RevenueGuard",
    techStack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "Redis", "Next.js", "Docker"],
    diagramType: "secondary",
    screenshots: [],
    overview:
      "RevenueGuard combines sub-millisecond rule-based event triage with policy-constrained AI recovery orchestration and built-in randomized holdout experimentation.",
    problemStatement:
      "Sending every billing or churn event directly to an LLM is expensive and risky: unguarded agents can over-issue discounts or credits without measuring whether recovery actions generate genuine net lift.",
    motivation:
      "Filter high-volume events deterministically first, compute expected economic value, enforce hard margin caps in policy code, and verify true incremental lift using control groups.",
    functionalRequirements: [
      "Ingest SaaS/Stripe/Shopify leakage events and classify patterns deterministically.",
      "Compute Expected Recovery Value: ERV = (Revenue at Risk × Recovery Probability) - Intervention Cost.",
      "Split traffic 50/50 into Control Holdout vs Treatment for causal lift measurement.",
      "Enforce RBAC roles (ADMIN, OPERATOR, VIEWER) with human approval queues for high-value concessions (> ₹500).",
    ],
    nonFunctionalRequirements: [
      "Deterministic policy caps decoupled from LangGraph agent reasoning.",
      "Full audit trail across automated and human-approved recovery interventions.",
    ],
    architectureSummary:
      "FastAPI routers (events, opportunities, decisions, approvals, experiments, audit, simulator) feed a LangGraph recovery agent (`agents/recovery_agent/`) constrained by a deterministic policy engine and observed through a Next.js role-switching dashboard.",
    componentResponsibilities: [
      { component: "Ingestion & Rule Engine", responsibility: "Detects leakage events deterministically before invoking AI triage." },
      { component: "ERV Triage Scorer", responsibility: "Prioritizes opportunities by expected net recovery value." },
      { component: "LangGraph Recovery Agent", responsibility: "Selects customer-specific recovery strategy under hard policy bounds." },
      { component: "Next.js Mission Control", responsibility: "Displays live queues, A/B lift experiments, approvals, and audit trails." },
    ],
    dataFlowSteps: [
      "1. Events arrive at FastAPI ingestion router and pass deterministic pattern rules.",
      "2. Triage calculates ERV and assigns 50/50 control vs treatment.",
      "3. Treatment events invoke LangGraph recovery agent; policy engine approves standard actions or routes high-risk concessions to Admin Inbox.",
    ],
    apiDesign: [
      { method: "POST", endpoint: "/api/v1/events", purpose: "Ingest billing/checkout leakage events" },
      { method: "GET", endpoint: "/api/v1/experiments", purpose: "Inspect randomized A/B holdout recovery lift" },
      { method: "POST", endpoint: "/api/v1/approvals/{id}/decide", purpose: "Admin human-in-the-loop concession sign-off" },
    ],
    databaseDesign: [
      "Stores events, opportunities, decisions, approval requests, experiment assignments, and immutable audit logs.",
    ],
    securityConsiderations: [
      "RBAC guards distinguish VIEWER, OPERATOR, and ADMIN capabilities via API key or JWT Bearer auth.",
    ],
    reliabilityAndFailureHandling: [
      "Idempotent recovery tool wrappers and strict margin/credit limits prevent runaway discount issuance.",
    ],
    engineeringTradeoffs: [
      {
        decision: "50/50 randomized holdout built directly into triage pipeline",
        rationale: "Prevents attribution bias by comparing agent recovery against natural recovery baseline.",
        tradeoff: "Half of simulated/eligible traffic remains in control during active experimentation.",
      },
    ],
    testingStrategy: [
      "End-to-end event simulator router (`apps/api/routers/simulator.py`) and policy/RBAC validation checks.",
    ],
    evaluationResults: {
      disclaimer:
        "Architecture and RBAC/A-B holdout capabilities verified in README.md and apps/api/routers/. No unverified production latency percentages are claimed.",
      rows: [
        {
          metric: "Triage Model",
          observed: "ERV = (Revenue at Risk × Recovery Prob) - Intervention Cost",
          context: "Verified in RevenueGuard README.md and architecture docs",
        },
        {
          metric: "Human Approval Threshold",
          observed: "Concessions > ₹500 routed to ADMIN queue",
          context: "Verified in RevenueGuard RBAC specification",
        },
      ],
    },
    deploymentArchitecture:
      "Containerized FastAPI backend (`infrastructure/Dockerfile.api`) and Next.js dashboard (`infrastructure/Dockerfile.dashboard`).",
    knownLimitations: [
      "Uses simulated event streams and demo RBAC keys in local sandbox configurations.",
    ],
    futureImprovements: [
      "Add multi-armed bandit allocation once baseline A/B statistical power stabilizes.",
    ],
    highlights: [
      "Deterministic leakage detection + Expected Recovery Value scoring",
      "50/50 randomized A/B holdout testing for causal recovery measurement",
      "RBAC + human approval queue for high-value concessions",
    ],
  },
  {
    slug: "autonomous-operations-worker",
    title: "Autonomous Enterprise Operations Worker",
    shortTitle: "Operations Worker",
    tier: "secondary",
    tagline: "11-node LangGraph back-office worker with invoice extraction, policy gating, and state verification",
    category: "AI Agent Systems",
    summary:
      "Turns natural language business objectives into audited ERP actions across document discovery, multi-currency invoice extraction, idempotent ledger writes, human supervisor sign-off above ₹100,000, and final database state verification.",
    repoUrl: "https://github.com/musi22/autonomous-enterprise-operations-worker",
    liveUrl: "https://autonomous-enterprise-operations-worker.vercel.app",
    liveStatusNote: "Live console verified HTTP 200",
    techStack: ["Python", "FastAPI", "LangGraph", "Playwright", "Next.js", "Python 3.11"],
    diagramType: "secondary",
    screenshots: [],
    overview:
      "An 11-node LangGraph back-office operations worker designed so agents never mistake an HTTP 200 for persisted business state.",
    problemStatement:
      "Optimistic agent loops issue tool calls without verifying whether target ledgers actually persisted records or respecting cross-customer boundaries and approval thresholds.",
    motivation:
      "Separate planning, policy checks, fault recovery, and post-write state verification into explicit graph nodes.",
    functionalRequirements: [
      "Decompose business goals into ordered execution plans in an 11-node LangGraph workflow.",
      "Pause invoices exceeding ₹100,000 for supervisor approval.",
      "Verify target state independently after write operations complete.",
    ],
    nonFunctionalRequirements: [
      "Cross-customer isolation, prompt-injection defense, idempotency deduplication, and bounded exponential backoff.",
    ],
    architectureSummary:
      "FastAPI API (`apps/api`) executes `packages/agent/enterprise_worker.py` (11-node LangGraph) over sandboxed ERP/browser tools with a Next.js 14 operations console (`apps/web`).",
    componentResponsibilities: [
      { component: "11-Node LangGraph Worker", responsibility: "Plans, enforces governance gates, retries transient 500s, and verifies final DB state." },
      { component: "Sandbox ERP & Browser Tools", responsibility: "Executes idempotent ledger writes and Playwright verification." },
      { component: "Next.js Console", responsibility: "Provides live hosted interface for inspecting worker runs." },
    ],
    dataFlowSteps: [
      "1. Objective parsed into multi-step plan.",
      "2. Governance rules enforce isolation and ₹100,000 human approval boundary.",
      "3. Writes execute idempotently with bounded retries and independent post-write verification.",
    ],
    apiDesign: [
      { method: "POST", endpoint: "/api/runs", purpose: "Launch an audited multi-step operations worker run" },
    ],
    databaseDesign: [
      "Persists invoice ledger records, idempotency keys, and execution audit logs.",
    ],
    securityConsiderations: [
      "Enforces cross-customer data isolation and prompt-injection boundary rules in deterministic code.",
    ],
    reliabilityAndFailureHandling: [
      "Categorizes transient runtime HTTP 500 errors and applies bounded exponential backoff retries.",
    ],
    engineeringTradeoffs: [
      {
        decision: "Post-write independent state verification step in graph",
        rationale: "Catches silent partial failures where an upstream service returns 200 without persisting.",
        tradeoff: "Adds an extra read verification step per mutation.",
      },
    ],
    testingStrategy: [
      "Automated Pytest + Playwright E2E suite (`29/29` badge documented in repository).",
    ],
    evaluationResults: {
      disclaimer: "Verified from repository README (`autonomous-enterprise-operations-worker`). Live frontend accessible at Vercel.",
      rows: [
        {
          metric: "Approval Threshold",
          observed: "Automatic pause for supervisor sign-off > ₹100,000",
          context: "Verified in repository README.md",
        },
        {
          metric: "Hosted Console Status",
          observed: "HTTP 200 Live",
          context: "Verified live probe to autonomous-enterprise-operations-worker.vercel.app",
        },
      ],
    },
    deploymentArchitecture: "Next.js frontend deployed on Vercel paired with FastAPI/LangGraph worker backend.",
    knownLimitations: ["Operates against sandboxed enterprise ERP fixtures rather than live external ERP tenants."],
    futureImprovements: ["Add webhook callbacks for asynchronous external ERP reconciliation."],
    highlights: [
      "11-node LangGraph workflow with ₹100,000 supervisor pause gate",
      "Independent post-write state verification & idempotency deduplication",
      "Live hosted console verified HTTP 200",
    ],
  },
  {
    slug: "aiagentguard",
    title: "AgentGuard — Tenant-Isolated Tool Control Plane",
    shortTitle: "AgentGuard",
    tier: "secondary",
    tagline: "Fail-closed runtime gateway and control plane for AI agent tool calls",
    category: "AI Security Infrastructure",
    summary:
      "Multi-service control plane (`apps/api`), fail-closed runtime proxy (`apps/gateway`), background worker (`apps/worker`), CLI, SDKs, and Azure Terraform infrastructure enforcing cost/request ceilings, DLP, human approval, and hash-linked audit evidence.",
    repoUrl: "https://github.com/musi22/aiagentguard",
    techStack: ["Python", "FastAPI", "TypeScript", "Next.js", "Alembic", "Docker", "Terraform", "Pytest"],
    diagramType: "secondary",
    screenshots: [],
    overview:
      "AgentGuard separates control-plane policy management from an independently scalable fail-closed runtime gateway so credentials stay out of agent code.",
    problemStatement:
      "Embedding third-party API credentials inside agent runtimes breaks least-privilege isolation and makes cost ceilings or emergency revocation difficult.",
    motivation:
      "Keep connector secrets on the gateway side, enforce hard ceilings before execution, and record hash-linked audit evidence.",
    functionalRequirements: [
      "Separate control-plane API (`apps/api`) from fail-closed runtime proxy (`apps/gateway`).",
      "Run background worker (`apps/worker`) for approval notifications, webhooks, expiry, and audit archival.",
      "Provide Python/TypeScript SDKs, administrative CLI, and Next.js dashboard.",
    ],
    nonFunctionalRequirements: [
      "Fail-closed runtime authorization and strict tenant isolation.",
    ],
    architectureSummary:
      "Monorepo separating `apps/api`, `apps/gateway`, `apps/worker`, `apps/web`, `packages` (deterministic policy, risk, DLP, SDKs), `cli`, and `infra/terraform`.",
    componentResponsibilities: [
      { component: "apps/api", responsibility: "Control-plane API, policy definitions, and Alembic-managed database schema." },
      { component: "apps/gateway", responsibility: "Independently scalable fail-closed runtime tool proxy." },
      { component: "apps/worker", responsibility: "Approval notifications, webhook delivery, expiry, and audit archival." },
    ],
    dataFlowSteps: [
      "1. Agent calls SDK/gateway with scoped token without holding connector secrets.",
      "2. Gateway evaluates deterministic policy, risk, DLP, and ceilings before execution.",
      "3. Worker processes asynchronous approvals and archives hash-linked audit evidence.",
    ],
    apiDesign: [
      { method: "GET", endpoint: "/docs", purpose: "Development-only OpenAPI documentation endpoint" },
    ],
    databaseDesign: [
      "Alembic-migrated relational schema seeded via `scripts/seed.py`.",
    ],
    securityConsiderations: [
      "Credentials never exposed to agent code; documented in repository SECURITY.md.",
    ],
    reliabilityAndFailureHandling: [
      "Fail-closed gateway ensures policy evaluation errors block rather than permit tool execution.",
    ],
    engineeringTradeoffs: [
      {
        decision: "Split `apps/gateway` from `apps/api`",
        rationale: "Allows the runtime data plane to scale independently from control-plane management.",
        tradeoff: "Higher deployment complexity across multiple services and Terraform modules.",
      },
    ],
    testingStrategy: [
      "Unit, integration, security, load, and browser tests checked via pytest, ruff, mypy, and Next.js typecheck/build.",
    ],
    evaluationResults: {
      disclaimer: "Verified from repository structure and README (`musi22/aiagentguard`).",
      rows: [
        {
          metric: "Gateway Architecture",
          observed: "Separate fail-closed proxy (`apps/gateway`) + control plane (`apps/api`)",
          context: "Verified in repository map",
        },
        {
          metric: "Quality Checks",
          observed: "pytest + ruff + mypy + Next.js typecheck/build",
          context: "Verified in repository README.md",
        },
      ],
    },
    deploymentArchitecture: "Docker Compose for local multi-service run; Terraform modules in `infra/terraform` for Azure dev/staging/prod.",
    knownLimitations: ["Requires full Docker/Postgres setup to run the control plane and gateway together."],
    futureImprovements: ["Publish packaged Helm/Terraform release artifacts with automated smoke tests."],
    highlights: [
      "Fail-closed runtime gateway keeping connector secrets out of agent code",
      "Separate control plane, background worker, Python/TS SDKs, CLI & Terraform",
      "Hash-linked audit evidence and deterministic risk/DLP packages",
    ],
  },
];

export const ARCHIVED_REPOSITORIES: ArchivedRepository[] = [
  {
    name: "nexus_ai (NexusAgent Prototype)",
    repoUrl: "https://github.com/musi22/nexus_ai",
    category: "Early Prototype (Scaffold)",
    stack: ["FastAPI", "PostgreSQL", "Redis", "Qdrant (configured)", "Elasticsearch (configured)", "Next.js"],
    statusNote:
      "Repository includes Docker Compose (Postgres, Redis, Qdrant, Elasticsearch), Alembic migrations, auth endpoints, and a Next.js Clerk scaffold with dashboard preview, while RAG/RRF search endpoints remain unimplemented in backend/app.",
    screenshot: "/images/projects/nexus-dashboard.png",
  },
  {
    name: "Talksy",
    repoUrl: "https://github.com/musi22/Talksy",
    category: "Full-Stack Prototype",
    stack: ["TypeScript", "WebRTC", "WebSockets", "Node.js"],
    statusNote: "Early real-time communication and room presence prototype.",
  },
  {
    name: "prompt_ai",
    repoUrl: "https://github.com/musi22/prompt_ai",
    category: "Tooling Prototype",
    stack: ["TypeScript", "Next.js"],
    statusNote: "Prompt versioning and evaluation UI experiment.",
  },
  {
    name: "sketch-to-photo-translation",
    repoUrl: "https://github.com/musi22/sketch-to-photo-translation",
    category: "Academic ML Project",
    stack: ["Python", "Deep Learning", "U-Net", "ResNet"],
    statusNote: "Academic computer vision coursework comparing U-Net and ResNet on the CUHK Face Sketch dataset.",
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFlagshipProjects(): ProjectCaseStudy[] {
  return PROJECTS.filter((p) => p.tier === "flagship");
}

export function getSecondaryProjects(): ProjectCaseStudy[] {
  return PROJECTS.filter((p) => p.tier === "secondary");
}

export const LEGACY_SLUG_REDIRECTS: Record<string, string> = {
  "enterprise-agent-trust-platform": "enterprise-agent-trust-platform",
  streamalpha: "streamalpha",
  revenueguard: "revenueguard",
  mcpshield: "mcpshield",
  "nexus-agent": "streamalpha",
  nexus_ai: "streamalpha",
};
