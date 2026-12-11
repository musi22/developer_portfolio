---
slug: building-secure-mcp-gateways
title: Building Secure MCP Gateways: Deterministic Policy Before Tool Execution
summary: Mediating JSON-RPC traffic between AI clients and Model Context Protocol servers with SSRF filtering, DLP redaction, human approval gates, and SHA-256 audit chains.
publishedAt: 2026-11-24
category: AI Security
attributionScope: Personal project engineering — verified against musi22/mcpshield
tags: [MCP, FastAPI, Security, SSRF, Policy Engine]
---

As AI coding assistants and autonomous agents adopt the Model Context Protocol (MCP), they gain direct JSON-RPC access to corporate databases, payment APIs, source repositories, and local filesystems. Relying solely on system-prompt instructions to prevent unsafe tool calls mixes untrusted model context with security enforcement.

## Separating Planning from Enforcement

In [MCPShield](https://github.com/musi22/mcpshield), the LLM client never talks directly to high-privilege upstream MCP servers. Instead, requests flow through a FastAPI gateway endpoint (`/mcp/{workspace}/{server}`) that applies deterministic checks before forwarding any call:

1. **Authentication & Tenant Isolation:** Validates Bearer/API-key identity and scopes lookups to the target workspace.
2. **SSRF Guard:** Validates registered upstream endpoints before egress, blocking loopback (`127.0.0.1`), cloud metadata (`169.254.169.254`), and private RFC1918 ranges.
3. **Rate & Budget Limiting:** Enforces sliding-window requests-per-minute and spend caps per agent and workspace.
4. **DLP & Prompt-Injection Inspection:** Scans outbound arguments and inbound server responses for API keys, credentials, and override signatures.
5. **Deterministic Policy Engine:** Evaluates priority-ordered rules (`1..100`) where explicit `DENY` overrides `ALLOW`, returning an immediate JSON-RPC `-32003` error on denial.
6. **Human Approval Interceptor:** Pauses sensitive mutations in an approval queue until an authorized reviewer issues a single-use approval decision.

## Tamper-Evident Audit Records

Every allowed, denied, or human-approved gateway decision is persisted as an `AuditEvent` linked to the previous record via `SHA-256(prev_hash || canonical_payload)`. Combined with the `mcpshield scan --sarif` CLI for CI/CD pipelines, teams get both static configuration checks and a verifiable runtime ledger.

## Honest Residual Risks

Deterministic gateways close single-call SSRF, secret leakage, and unauthorized tool invocation gaps cleanly, but they do not automatically catch **emergent multi-tool chaining** across dozens of individually benign calls. Closing that gap requires session-level sequence rules—an active area for future iterations.
