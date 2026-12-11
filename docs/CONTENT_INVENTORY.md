# Portfolio V2 Content Inventory & Verification Matrix

Every claim, metric, link, and attribution published on `https://rashmishaw.vercel.app` is mapped below to its primary source of truth.

---

## 1. Identity, Education & Positioning

| Claim | Source | Verification Status |
|---|---|---|
| Name: Rashmi Shaw | `Rashmi_rubrik.pdf`, GitHub `@musi22` | Verified |
| Positioning: Software Engineer \| Backend & Distributed Systems \| AI Infrastructure | User prompt + `Rashmi_rubrik.pdf` | Verified |
| Education: National Institute of Technology, Kurukshetra (2022–2026) | `Rashmi_rubrik.pdf`, existing `personal.ts` | Verified |
| Degree: B.Tech. in Information Technology | `Rashmi_rubrik.pdf` + existing `personal.ts` (no conflict) | Verified |
| CGPA: 8.0/10 | `Rashmi_rubrik.pdf`, existing `personal.ts` | Verified |
| Contact: `shawrashmi7@gmail.com` | `Rashmi_rubrik.pdf`, GitHub commits | Verified |
| LinkedIn: `https://www.linkedin.com/in/rashmi-shaw-92b444230` | `Rashmi_rubrik.pdf` embedded URI | Verified |
| Resume PDF: `public/resume.pdf` | Exact unmodified copy of attached `Rashmi_rubrik.pdf` (`123,813` bytes, `%PDF-` valid, all 13 hyperlinks verified) | Verified |
| Phone number (`+91-9051307659`) | Present in unmodified `public/resume.pdf` | Preserved in unmodified PDF per instructions; omitted from webpage copy and `README.md` |

---

## 2. Open-Source Upstream Contributions

| Organization / Repo | PR(s) | Verified Status | Attribution & Evidence |
|---|---|---|---|
| **NVIDIA / Model-Optimizer** | Original `#2484` → Ported upstream `#3009` | **Credited Upstream (Merged)** (`2026-10-26T08:24:23Z`) | `gh api repos/NVIDIA/Model-Optimizer/pulls/3009` confirms `merged: true`, fixes `#2482`, body & commit explicitly carry `Co-authored-by: musi22 <shawrashmi7@gmail.com>`. |
| **OpenEnv / OpenEnv** | Original `#1214`, `mugenkyou/OpenEnv#1` & `#2` (merged) → Upstream `#1325` | **Credited Upstream (Merged)** (`2026-10-26T18:54:17Z`) | `gh api repos/openenv/OpenEnv/pulls/1325` confirms `merged: true`, fixes `#1212`, commit `75f36aa` carries `Co-authored-by: musi22 <shawrashmi7@gmail.com>`. |
| **Temporal / samples-python** | `#368` | **Merged** (`2026-09-16T21:18:07Z`) | Directly authored by `@musi22`, `merged_at: 2026-09-16T21:18:07Z`. |
| **Pipecat / pipecat** | `#7332` | **Open** | `gh api search/issues` (`2026-12-10`). |
| **Agno / agno** | `#12334`, `#12324` | **Open** | `gh api search/issues` (`2026-12-10`). |
| **LiteLLM / litellm** | `#42210`, `#44524`, `#42156` | **Open** | `gh api search/issues`. |
| **LiteLLM / litellm** | `#48346` | **Draft** | `gh api search/issues` (`draft: true`). |
| **LiteLLM / litellm** | `#45446`, `#48341`, `#42144` | **Closed without merge** | `merged_at: null`; strictly labeled `closed`. |
| **MCP / python-sdk** | `#3516` (`open`), `#3660` (`closed`) | **Open / Closed without merge** | `gh api search/issues`. |
| **OpenSearch / opensearch-agent-server** | `#168`, `#167` | **Open** | `gh api search/issues`. |
| **Google / meridian-geox** | `#16` | **Open** | `gh api search/issues`. |
| **Confident AI / deepeval** | `#3306` | **Open** | `gh api search/issues`. |
| **Temporal / sdk-python** | `#2022` | **Closed without merge** | `merged_at: null`. |
| **Google / adk-python** | `#7123` | **Closed without merge** | `merged_at: null`. |
| **LangChain / langchain** | `#40680` | **Closed without merge** | `merged_at: null`. |

---

## 3. Engineering Projects

| Project | Tier | Verified Source & Implementation Facts |
|---|---|---|
| **StreamAlpha** (`musi22/StreamAlpha`) | Flagship 1 | Python FastAPI (`apps/streaming-api`), Redpanda `v24.1.8`, Redis 7, PostgreSQL 16, Next.js + FINOS Perspective WASM, `asyncio.Queue(maxsize=1000)` oldest-tick eviction (`websocket_manager.py`), Prometheus metrics, 1s/1m OHLCV (`calculator.py`). Real screenshots `streamalpha-overview.png`, `streamalpha-telemetry.png`. Unverified V1 Go & 10k/5K+ claims removed. |
| **MCPShield** (`musi22/mcpshield`) | Flagship 2 | Python FastAPI gateway (`apps/api/gateway_service.py`), SSRFGuard, DLP/injection guard, PolicyEngine (deny overrides allow), human approval interceptor, SHA-256 chained `AuditEvent`, Node CLI (`@rashmi2206/mcpshield`) with SARIF 2.1.0, STRIDE `THREAT_MODEL.md`. Live demo `https://mcpshield.onrender.com/` verified HTTP 200 (after Render cold start). Real screenshots `mcpshield-console.png`, `mcpshield-simulator.png`. |
| **Enterprise Agent Trust Platform** (`musi22/enterprise-agent-trust-platform`) | Flagship 3 | FastAPI, 9-node LangGraph (`docs/architecture.md`), PolicyEngine, FaultInjectionProxy, SHA-256 evidence ledger. 60% → 100% task success across 20 synthetic scenarios (`seed=42` in `docs/evaluation-methodology.md`), explicitly labeled **synthetic evaluation**. Previous Railway link `enterprise-ai-web-production.up.railway.app` returned HTTP 404 and is omitted as an active Demo button (still exists inside unmodified `public/resume.pdf`). |
| **RevenueGuard** (`musi22/RevenueGuard`) | Secondary | FastAPI, LangGraph recovery agent, ERV formula, RBAC (`ADMIN`/`OPERATOR`/`VIEWER`), 50/50 A/B holdout. Unverified "65% latency reduction" removed. |
| **Autonomous Enterprise Operations Worker** (`musi22/autonomous-enterprise-operations-worker`) | Secondary | 11-node LangGraph, FastAPI, Next.js, Playwright, ₹100,000 supervisor gate. Live demo `https://autonomous-enterprise-operations-worker.vercel.app` verified HTTP 200. |
| **AgentGuard** (`musi22/aiagentguard`) | Secondary | Fail-closed proxy (`apps/gateway`), control plane (`apps/api`), worker (`apps/worker`), CLI, SDKs, Azure Terraform. |
| **nexus_ai** (`musi22/nexus_ai`) | Archived Prototype | `docker-compose.yml` & `requirements.txt` configure Postgres, Redis, Qdrant, Elasticsearch, LangGraph, LiteLLM; `backend/app` currently implements auth & Alembic models with dashboard preview (`nexus-dashboard.png`), without implemented RAG/RRF query routes. |
