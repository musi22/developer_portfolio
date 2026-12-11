---
slug: testing-ai-infrastructure-without-external-llm-credentials
title: Testing AI Infrastructure Without External LLM Credentials
summary: Lessons from Temporal's LangGraph HITL samples and deterministic synthetic agent evaluation harnesses—how to make workflow tests fast, repeatable, and offline.
publishedAt: 2026-10-05
category: Testing & Reliability
attributionScope: Upstream open-source work (temporalio/samples-python#368) and personal evaluation harness (enterprise-agent-trust-platform)
tags: [Temporal, LangGraph, Pytest, Determinism, HITL]
---

Many AI agent repositories have fragile CI pipelines because their integration tests either call live LLM APIs (flaky, slow, and blocked without secrets) or mock away the entire workflow graph.

## Model-Free HITL Workflows in Temporal

While contributing [PR #368 to temporalio/samples-python](https://github.com/temporalio/samples-python/pull/368), maintainer review feedback highlighted an important principle for developer samples: human-in-the-loop (HITL) orchestration samples should run out of the box without requiring external Anthropic API keys.

In both the LangGraph Functional API and Graph API Temporal workflows, the durable execution mechanics—pausing for human input, accepting approval signals, or looping through revision notes—have nothing to do with an external model call:

- A deterministic draft generator creates an initial structured payload.
- The workflow pauses cleanly for terminal approval or revision feedback.
- Unit tests exercise both **approve immediately** and **revise then approve** paths deterministically inside `pytest` with zero network dependencies.

## Deterministic Fault & Policy Harnesses

I applied the same separation in [Enterprise Agent Trust Platform](https://github.com/musi22/enterprise-agent-trust-platform). Instead of testing policy enforcement against stochastic LLM responses, the evaluation suite uses a seeded synthetic commerce fixture (`seed=42`) and a `FaultInjectionProxy` capable of injecting 15 deterministic failure modes (HTTP 429, 500, socket timeouts, silent drift).

That lets CI assert hard invariants—**0.0% unauthorized actions** and **100% SHA-256 hash-chain completeness** across 20 synthetic scenarios—deterministically on every run, while keeping synthetic evaluation results clearly separated from live production behavior.
