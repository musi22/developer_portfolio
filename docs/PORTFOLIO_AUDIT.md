# Portfolio V2 Audit — `musi22/developer_portfolio`

**Audit Date:** 2026-12-11  
**Target Production URL:** https://rashmishaw.vercel.app  
**Repository:** https://github.com/musi22/developer_portfolio  
**Base Branch Audited:** `main` (`8b59446af29eb4e14af39d39ae0fdf15f40b02ab`)  
**Primary Sources of Truth:** Attached `Rashmi_rubrik.pdf` resume and verified public GitHub repositories/PRs under `@musi22`.

---

## 1. Current Architecture

The existing portfolio is a **Next.js 16.2.10** (App Router, Turbopack) + **React 19.2.4** + **TypeScript 5** + **Tailwind CSS v4** application deployed on Vercel (`vercel[bot]` Git integration).

- **Routes:** `/` (single-page interactive command center), `/work/[slug]` (project case studies), `/api/contact`, `/api/github/profile`, `/api/github/repos`, `/robots.ts`, `/sitemap.ts`, `/not-found.tsx`.
- **Styling & Fonts:** `globals.css` uses external Google Fonts `@import url(...)` for Space Grotesk, Inter, and JetBrains Mono on a `#050607` background with `#61F4DE` neon cyan accents and heavy glassmorphism/scanline overlays.
- **Interactive Modules:** `InteractiveShell`, `ChatBot`, `VoiceAssistant`, `PortfolioTerminal`, `CommandPalette`, `RecruiterPanel`, `StatusPanel`, `AgentControlCore` (Three.js/R3F remnants), `CircuitGrid`, `DigitalSignalField`, `Tilt3D`.
- **Testing:** Vitest (`happy-dom`, `@testing-library/react`) with 4 test files and 1 Playwright smoke spec.

---

## 2. Existing Functionality

- Working Next.js 16 App Router build and Vercel production deployment pipeline.
- Dynamic `/work/[slug]` case study rendering with `generateStaticParams` and `generateMetadata`.
- Server-side `fetchGitHubUser` / `fetchGitHubRepos` in `src/lib/github.ts` with `revalidate: 3600` and static fallbacks.
- Zod-validated contact payload schema (`src/lib/validation.ts`) with honeypot field (`website_url`) and optional Resend integration.
- Security headers in `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`, `Referrer-Policy`).
- Accessible skip link and JSON-LD `Person` schema in `src/app/layout.tsx`.

---

## 3. Content Discrepancies & Source Verification

| Claim / Asset | Existing Portfolio / Live Site | Verified Source (`Rashmi_rubrik.pdf` & GitHub) | Action |
|---|---|---|---|
| **Positioning** | "AI Systems & Backend Engineer" / "AI Command Center" | `Software Engineer \| Backend & Distributed Systems \| AI Infrastructure` | Update positioning & hero copy |
| **Degree Title** | `B.Tech in Information Technology` (NIT Kurukshetra, 2022–2026, CGPA 8.0/10) | Resume confirms `B.Tech. in Information Technology`, `2022–2026`, `CGPA: 8.0/10` | Keep consistent; no Computer Engineering conflict |
| **StreamAlpha Tech Stack** | `README.md` claims **Go**, Kafka, WebAssembly | `musi22/StreamAlpha` is **Python 3.12+ / FastAPI**, Redpanda (`v24.1.8`), Redis 7, PostgreSQL 16, Next.js + FINOS Perspective WASM, Prometheus, Grafana | Fix stack & remove unverified Go claim |
| **StreamAlpha Throughput** | Claims "10,000+ events/sec with zero packet loss" and "5K+ concurrent-user load test" | `benchmark.py` runs in simulated mock mode offline; `websocket_manager.py` uses `asyncio.Queue(maxsize=1000)` evicting oldest messages on overflow | Report verified implementation & bounded-queue semantics honestly without inventing throughput |
| **Enterprise Agent Trust Platform Demo** | Links to `https://enterprise-ai-web-production.up.railway.app/` | Live HTTP probe returned **404 Not Found** | Omit broken live demo CTA; keep GitHub source link & clearly label 60%→100% as 20-scenario synthetic evaluation |
| **MCPShield** | Not featured as a flagship case study | `musi22/mcpshield` + `@rashmi2206/mcpshield` CLI + `https://mcpshield.onrender.com/` (returns HTTP 200 after cold start) | Promote to Flagship Project #2 with real screenshots & threat model |
| **NexusAgent (`nexus_ai`)** | Promoted as completed hybrid Qdrant + Elasticsearch RRF RAG engine | Source inspection of `musi22/nexus_ai/backend/app` shows `auth.py`, Alembic models, and `docker-compose.yml` / `requirements.txt` declarations, without implemented Qdrant/ES query routes | Move `nexus_ai` to Secondary / Early Prototype Archive with accurate status |
| **Open-Source Upstream PRs** | Generic repo grid without PR attribution or status filtering | Verified merged upstream: `NVIDIA/Model-Optimizer#3009` (co-author port of `#2484`), `openenv/OpenEnv#1325` (collaborator co-author), `temporalio/samples-python#368` (merged) + 19 other public PRs across `pipecat`, `agno`, `litellm`, `python-sdk`, `opensearch-agent-server`, `sdk-python`, `meridian-geox`, `adk-python`, `deepeval`, `langchain` | Build dedicated Open-Source system with strict status distinction (`merged`, `credited_upstream`, `open`, `draft`, `closed`) |
| **Phone Number** | `+91-9051307659` exposed in `personal.ts` & `README.md` | Present in unmodified `Rashmi_rubrik.pdf` | Keep PDF unmodified as `public/resume.pdf`; remove raw phone number from webpage copy & `README.md` |
| **Public OG Image** | References `/og-image.png` | File does not exist in `public/` | Generate dynamic `opengraph-image.tsx` & `twitter-image.tsx` |

---

## 4. Technical Debt & Broken Features

1. **Template Placeholders Left in Production Code:**
   - `src/app/robots.ts` hardcodes `sitemap: "https://yourportfolio.dev/sitemap.xml"`.
   - `src/app/api/github/profile/route.ts` and `src/app/api/github/repos/route.ts` default `GITHUB_USERNAME` to `"yourusername"` and silently fail with HTTP 502 without fallback.
2. **Broken External Demo Link:**
   - `https://enterprise-ai-web-production.up.railway.app/` returns HTTP 404.
3. **Heavy Dependency Bloat:**
   - Unused/gimmick packages in `package.json`: `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`, `gsap`, `@gsap/react`, `framer-motion`, `ai`, `@ai-sdk/google`, `@ai-sdk/openai`, `@upstash/ratelimit`, `@upstash/redis`, `react-syntax-highlighter`, `rehype-raw`, `next-mdx-remote`, `@mdx-js/react`, `react-hook-form`, `@hookform/resolvers`, `class-variance-authority`, `nanoid`, `date-fns`.
   - Test dependencies (`vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`) are listed under `dependencies` instead of `devDependencies`.
4. **Security Gaps:**
   - `src/app/api/contact/route.ts` interpolates raw `name`, `email`, `company`, and `message` directly into HTML email markup (HTML injection / XSS in email clients), has no server-side rate limiting, and falls back to third-party `formsubmit.co` if `RESEND_API_KEY` is absent.
   - `next.config.ts` lacks a `Content-Security-Policy` header, `Strict-Transport-Security`, and `Permissions-Policy`, and leaks `X-Powered-By: Next.js`.
5. **UX / Design / Accessibility Issues:**
   - Overly busy "AI Command Center" gimmicks (`VoiceAssistant`, `ChatBot`, `PortfolioTerminal`, `DigitalSignalField`, `CircuitGrid`, `Tilt3D`, scanline overlays).
   - No light mode option (`html` hardcoded to `className="dark"`).
   - No dedicated `/projects`, `/open-source`, `/journey`, `/writing`, `/about`, or `/contact` routes.
   - `globals.css` uses render-blocking `@import url("https://fonts.googleapis.com/...")` instead of `next/font/google`.
   - Preview deployments are not blocked from search engine indexing in `robots.ts`.

---

## 5. Keep, Remove, Update, and Add Decisions

| Category | Keep | Remove | Update | Add |
|---|---|---|---|---|
| **Framework & Tooling** | Next.js 16.2.10, React 19, Tailwind v4, TypeScript strict, Vitest, Playwright, Zod, Resend, Lucide | `three`, R3F, `gsap`, `framer-motion`, `ai`, `@ai-sdk/*`, `upstash`, `rehype-raw`, `next-mdx-remote`, `react-syntax-highlighter`, `react-hook-form` | Move test libs to `devDependencies`; add `typecheck` & `test:e2e` scripts | Clean `next/font/google` (`Geist` & `Geist_Mono`) |
| **Routes & Pages** | `/`, `/api/contact`, `/api/github/*`, `robots.ts`, `sitemap.ts`, `not-found.tsx` | Broken Railway CTA | Redirect `/work/[slug]` → `/projects/[slug]`; fix `robots.ts` & `sitemap.ts` | `/projects`, `/projects/[slug]`, `/open-source`, `/journey`, `/writing`, `/writing/[slug]`, `/about`, `/contact`, `/api/github/activity`, `opengraph-image.tsx`, `twitter-image.tsx` |
| **Components** | Core semantic page landmark pattern | `ChatBot`, `VoiceAssistant`, `PortfolioTerminal`, `CommandPalette`, `RecruiterPanel`, `StatusPanel`, `AgentControlCore`, `CircuitGrid`, `DigitalSignalField`, `Tilt3D`, starter SVGs | Replace navbar/footer/sections with Linear/Vercel-grade dark-first + optional light mode components | Architecture SVG diagrams, Open-Source filter dashboard, Journal timeline, Markdown reader |
| **Data & Content** | `public/avatar.jpg`, verified NIT Kurukshetra info | Unverified 10k/5K+ claims, Go claim on StreamAlpha, raw phone number on pages | Replace `public/resume.pdf` with exact `Rashmi_rubrik.pdf`; fix all project & PR attributions | `src/lib/github/` cached sync + fallback, `src/data/*`, `src/content/writing/*.md`, `src/content/journey/entries.ts`, authentic screenshots |

---

## 6. Proposed Architecture

- **Presentation Layer (`src/app/**`, `src/components/**`):** Server Components by default for SEO, speed, and zero secret leakage. Minimal client components strictly for theme toggling, mobile menu, open-source filtering, project filtering, copy-email button, and contact form submission (only active when `RESEND_API_KEY` is configured).
- **GitHub Sync Layer (`src/lib/github/**`):** Server-only REST API integration using optional `GITHUB_TOKEN`, bounded retries, 8s timeouts, rate-limit handling, Next.js `revalidate: 3600` caching, Zod response validation, and merge with curated upstream attribution records.
- **Content & Data Layer (`src/data/**`, `src/content/**`):** Strictly typed TypeScript data for profile, capabilities, projects, curated PRs, and journal entries, plus Markdown files in `src/content/writing/` validated at load time and rendered safely without raw HTML injection.
- **Quality & CI Layer (`tests/**`, `.github/workflows/ci.yml`):** Unit, integration, and Playwright E2E tests covering `360px`–`1440px` viewports, console errors, API fallbacks, and build checks.

---

## 7. Implementation Priorities

1. **P0 (Foundation & Truthfulness):** Replace `public/resume.pdf`, remove bloat/gimmicks, establish Linear/Vercel design system, fix broken/placeholder routes & metadata.
2. **P1 (Proof of Work):** Build cached GitHub PR/repo sync + Open-Source attribution dashboard (`/open-source`) and verified Flagship case studies (`/projects/[slug]`) with authentic screenshots & SVG diagrams.
3. **P2 (Content & Discoverability):** Add `/journey`, `/writing`, `/about`, `/contact`, dynamic OG images, `robots.ts` preview protection, and `sitemap.ts`.
4. **P3 (Hardening & Verification):** Security headers/CSP, contact form rate limiting & HTML escaping, Vitest + Playwright tests, GitHub Actions CI, and Vercel Preview verification.

---

## 8. Deployment Risks

- **Vercel Preview Protection:** If Vercel account-level Deployment Protection is enabled, external unauthenticated probes against the preview URL may hit an auth wall; verification scripts will document exact HTTP status and verify the production build locally via `next start` as well.
- **Unauthenticated GitHub Rate Limits:** Without `GITHUB_TOKEN` configured in Vercel, GitHub REST API limits unauthenticated calls to 60 requests/hour per IP. Next.js `revalidate: 3600` caching + static fallback dataset prevents outages even under rate-limit exhaustion.
- **External Demo Availability:** Free-tier Render hosting (`mcpshield.onrender.com`) experiences cold starts (~15–30s), and Railway (`enterprise-ai-web-production.up.railway.app`) currently returns 404. Portfolio links must accurately reflect availability rather than linking dead demos as active.
