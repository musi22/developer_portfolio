# Changelog

All notable changes to Rashmi Shaw's engineering portfolio (`musi22/developer_portfolio`) are documented in this file.

## [3.0.0] — Rashmi's Engineering Universe (Interactive 3D Portfolio)

### Added
- **Interactive 3D Engineering Universe (`/`)**: Built with Three.js, React Three Fiber, and Drei isolated client-side (`next/dynamic` `ssr: false`) with automatic `<WebGLFallbackView />` on unsupported/failed contexts.
- **4-Scene Cinematic Opening Sequence:** Garage awakening (sequential lights, opening shutter, headlights), Central Avenue journey, Introduction Plaza with giant 3D block-letter **RASHMI SHAW** typography, and smooth world reveal with Skip Intro + `localStorage` persistence.
- **Custom Low-Poly Electric Pickup Truck & Physics (`src/lib/world/physics.ts`):** Lavender/white truck with cargo server crates, RS badges, 4-wheel spin/steer, suspension pitch/roll, boost, brake, reverse, hop, AABB wall-sliding collisions, and respawn.
- **7 Architectural Zones & Interactive Simulators:** Introduction Plaza, StreamAlpha Data Factory (with interactive Backpressure Simulator), MCPShield Security Fortress (with Policy & SSRF Checkpoint Simulator), Open Source City (live-synced GitHub PR towers), AI Agent Laboratory (with 9-node LangGraph Simulator), NIT Campus, and Contact Airport (with animated Target Roles Departure Board).
- **Guided Tour, Mini-Map, Mobile Touch Controls, Visitor Achievements & Procedural Web Audio:** Full autopilot tour with manual takeover, click-to-fast-travel SVG mini-map (`M`), Day/Night lighting, Low/Medium/High/Auto quality presets, muted-by-default Web Audio synthesizer, and local visitor exploration achievements.
- **Recruiter Mode (`/hire`):** Fast, animation-free executive summary view preserving direct access to Resume PDF, verified PRs, flagship systems, and contact channels.
- **3D Documentation:** Added 11 architecture and testing guides (`WORLD_DESIGN.md`, `WORLD_MAP.md`, `VEHICLE_PHYSICS.md`, `CINEMATIC_INTRO.md`, `CAMERA_SYSTEM.md`, `ASSET_PIPELINE.md`, `ASSET_LICENSES.md`, `CONTROLS.md`, `GUIDED_TOUR.md`, `3D_PERFORMANCE.md`, `3D_TESTING.md`).

## [2.0.0] — Portfolio V2 Redesign & Verification Overhaul

### Added
- **Multi-Route Architecture:** Added `/projects`, `/projects/[slug]`, `/open-source`, `/journey` (*The Open Source Journey*), `/writing`, `/writing/[slug]`, `/about`, and `/contact`, with 308 permanent redirects from `/work/[slug]` to `/projects/[slug]`.
- **Linear/Vercel-Grade Design System:** Dark-first palette (`#0B1018`, `#111827`, `#111C2C`, `#263244`, `#60A5FA`, `#4ADE80`, `#A78BFA`) with accessible light mode toggle, `Geist` / `Geist_Mono` fonts via `next/font/google`, and `prefers-reduced-motion` support.
- **Open-Source Contribution Dashboard & GitHub Sync:** Cached server-side GitHub REST synchronization (`src/lib/github/`) with pagination, bounded retries, rate-limit fast bailout, Zod validation, and static fallback; strict status taxonomy (`Merged`, `Credited Upstream`, `Open`, `Draft`, `Closed without merge`); interactive multi-axis filters.
- **Verified Engineering Case Studies & Diagrams:** Dedicated 14-section case studies and custom SVG architecture diagrams for **StreamAlpha**, **MCPShield**, **Enterprise Agent Trust Platform**, **RevenueGuard**, **Autonomous Enterprise Operations Worker**, and **AgentGuard**, plus authentic screenshots from repository docs.
- **Technical Writing & Engineering Journal:** Markdown-driven technical articles in `src/content/writing/` rendered safely without `rehype-raw`, plus structured open-source journal entries with LinkedIn and X share links.
- **SEO & Security Hardening:** Dynamic `opengraph-image.tsx` and `twitter-image.tsx`, `sitemap.ts`, preview-aware `robots.ts`, `Content-Security-Policy`, `Strict-Transport-Security`, `Permissions-Policy`, sliding-window rate limiting and HTML escaping on `/api/contact`, and `.env.example`.
- **Automated Quality & CI:** Vitest unit/integration tests, Playwright E2E suite (`360px`–`1440px`), and `.github/workflows/ci.yml`.
- **Comprehensive Documentation:** `PORTFOLIO_AUDIT.md`, `DESIGN_SYSTEM.md`, `ARCHITECTURE.md`, `CONTENT_INVENTORY.md`, `GITHUB_INTEGRATION.md`, `TESTING.md`, `SECURITY.md`, `DEPLOYMENT.md`, `MAINTENANCE.md`, and `RELEASE_REPORT.md`.

### Changed
- Replaced `public/resume.pdf` with the latest approved `Rashmi_rubrik.pdf` resume (`B.Tech. in Information Technology`, NIT Kurukshetra, 2022–2026, CGPA `8.0/10`).
- Corrected StreamAlpha tech stack (Python/FastAPI/Redpanda rather than Go), removed unverified throughput/latency statistics, moved incomplete `nexus_ai` prototype to the repository archive, and omitted the offline Railway demo URL from active CTAs.
- Replaced template placeholder `"yourusername"` and `"yourportfolio.dev"` strings in GitHub API routes and `robots.ts`.

### Removed
- Heavy unused dependencies and gimmicks (`three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `framer-motion`, `ai`, `@ai-sdk/*`, `@upstash/*`, `rehype-raw`, `ChatBot`, `VoiceAssistant`, `PortfolioTerminal`, `AgentControlCore`, `Tilt3D`, `formsubmit.co` fallback, and raw phone number from webpage copy).
