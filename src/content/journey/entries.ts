import type { ContributionStatus } from "@/lib/github/types";

export interface JournalEntry {
  id: string;
  date: string;
  repository: string;
  repoUrl: string;
  title: string;
  status: ContributionStatus;
  prNumber: number;
  prUrl: string;
  engineeringProblem: string;
  investigation: string;
  implementation: string;
  testing: string;
  lessonsLearned: string[];
}

export const JOURNEY_DESCRIPTION =
  "Contributing to real engineering systems, documenting what I learn, and building my career through public proof of work.";

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "pipecat-mcpclient-cancellation",
    date: "2026-12-10",
    repository: "pipecat-ai/pipecat",
    repoUrl: "https://github.com/pipecat-ai/pipecat",
    title: "Releasing MCPClient sessions when asyncio start() cancels after readiness",
    status: "open",
    prNumber: 7332,
    prUrl: "https://github.com/pipecat-ai/pipecat/pull/7332",
    engineeringProblem:
      "In async voice/agent pipelines, cancelling MCPClient.start() right after the internal ready event resolves could leave the underlying MCP session and background task open.",
    investigation:
      "Traced the startup handshake around the asyncio.Event readiness boundary and mapped the narrow window where CancelledError fires between ready.set() and caller handoff.",
    implementation:
      "Added explicit cancellation cleanup on the post-ready boundary so the spawned MCP session context tears down deterministically before propagating CancelledError.",
    testing:
      "Verified cancellation behavior across readiness boundaries without leaking background session tasks.",
    lessonsLearned: [
      "Async startup barriers need cleanup paths after readiness resolves, not just before.",
      "Always re-raise asyncio.CancelledError after deterministic resource teardown.",
    ],
  },
  {
    id: "openenv-mode-aware-mcp",
    date: "2026-10-26",
    repository: "openenv/OpenEnv",
    repoUrl: "https://github.com/openenv/OpenEnv",
    title: "Mode-aware MCP tool routing, session isolation, and JSON-RPC transports",
    status: "credited_upstream",
    prNumber: 1325,
    prUrl: "https://github.com/openenv/OpenEnv/pull/1325",
    engineeringProblem:
      "Tools registered specifically for production vs simulation modes were missing or uncallable across HTTP /mcp and WebSocket JSON-RPC transports, and sessions lacked mode isolation.",
    investigation:
      "Started with initial investigation in PR #1214 and followed up through collaborator PRs (mugenkyou/OpenEnv#1 and #2) examining FastMCP tool shadowing, set_mode failures, and timeout propagation.",
    implementation:
      "Collaborated on routing mode-aware tools through MCPEnvironment handlers while keeping shared tools on FastMCP, enforcing session-level mode binding on creation/close, and validating arguments and timeouts.",
    testing:
      "Added regression coverage for HTTP /mcp, direct WebSocket /mcp, /ws transport, tool shadowing, and cross-mode session isolation (incorporated into #1325 with co-author credit).",
    lessonsLearned: [
      "Silent fallbacks on mode switching hide subtle cross-environment bugs; fail explicitly with JSON-RPC error codes.",
      "Collaborating across forked PRs and transport regression suites accelerates complex upstream merges.",
    ],
  },
  {
    id: "nvidia-model-optimizer-head-dim",
    date: "2026-10-26",
    repository: "NVIDIA/Model-Optimizer",
    repoUrl: "https://github.com/NVIDIA/Model-Optimizer",
    title: "Honoring explicit head_dim in Puzzletron KV-cache memory estimates",
    status: "credited_upstream",
    prNumber: 3009,
    prUrl: "https://github.com/NVIDIA/Model-Optimizer/pull/3009",
    engineeringProblem:
      "calculate_kv_dim always computed n_embd // n_head, mispricing KV-cache memory for models with explicit head_dim (Mistral-Small-24B, gpt-oss-20b, Gemma-3-12B) and for hidden-size-pruned candidates.",
    investigation:
      "Audited Puzzletron memory estimation in PR #2484 against issue #2482 and verified how pruning hidden_size preserves per-head dimension while shrinking n_embd.",
    implementation:
      "Added an optional head_dim parameter reading language-model config head_dim first with backward-compatible fallback to n_embd // n_head; ported from feature/puzzletron_v2 onto main in PR #3009 with co-author credit.",
    testing:
      "Wrote unit tests covering explicit smaller/larger head_dim values, unset fallback behavior, and invariance across pruned hidden sizes.",
    lessonsLearned: [
      "Never infer architectural dimensions via division when model configs expose explicit attributes.",
      "Small, self-contained unit tests make porting fixes across diverged feature branches straightforward.",
    ],
  },
  {
    id: "litellm-anthropic-oauth-scope",
    date: "2026-09-21",
    repository: "BerriAI/litellm",
    repoUrl: "https://github.com/BerriAI/litellm",
    title: "Scoping Anthropic OAuth token forwarding to verified official API hosts",
    status: "open",
    prNumber: 42210,
    prUrl: "https://github.com/BerriAI/litellm/pull/42210",
    engineeringProblem:
      "Custom base_url overrides could cause OAuth authorization credentials intended for Anthropic to be transmitted to unintended third-party endpoints.",
    investigation:
      "Inspected request header construction for Anthropic provider calls and evaluated URL hostname parsing edge cases.",
    implementation:
      "Restricted OAuth token forwarding strictly to parsed official Anthropic API hostnames rather than trusting arbitrary base URLs.",
    testing:
      "Verified credential forwarding succeeds on official endpoints and is withheld on custom/non-Anthropic hosts.",
    lessonsLearned: [
      "Always validate parsed URL hostnames (not substring checks) before attaching sensitive OAuth bearer headers.",
    ],
  },
  {
    id: "temporal-langgraph-hitl-samples",
    date: "2026-09-16",
    repository: "temporalio/samples-python",
    repoUrl: "https://github.com/temporalio/samples-python",
    title: "Deterministic, model-free testing for Temporal + LangGraph HITL workflows",
    status: "merged",
    prNumber: 368,
    prUrl: "https://github.com/temporalio/samples-python/pull/368",
    engineeringProblem:
      "The LangGraph Functional API human-in-the-loop sample lacked interactive terminal approval parity with the Graph API version and required live Anthropic credentials to run tests.",
    investigation:
      "Reviewed maintainer feedback on #146 and #324 and compared both Functional and Graph API signal/query handlers.",
    implementation:
      "Implemented interactive approval and revision note prompts across both samples with deterministic draft generation and revision logic requiring zero external LLM calls.",
    testing:
      "Added deterministic unit tests covering approval and revision loops offline and updated sample READMEs (merged into main).",
    lessonsLearned: [
      "Decoupling orchestration and human-approval state machines from live LLM calls makes workflow test suites fast and deterministic.",
    ],
  },
];
