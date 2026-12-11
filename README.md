# Rashmi Shaw — Engineering Portfolio & 3D Universe (V3)

> **Live Production Site:** [rashmishaw.vercel.app](https://rashmishaw.vercel.app)  
> **Recruiter Mode (Fast HTML View):** [`/hire`](https://rashmishaw.vercel.app/hire)  
> **Resume:** [`public/resume.pdf`](./public/resume.pdf)  
> **Positioning:** Software Engineer | Backend & Distributed Systems | AI Infrastructure

**Rashmi's Engineering Universe** (*Drive. Explore. Discover.*) is an interactive 3D WebGL engineering city explored via a custom low-poly electric pickup truck, paired with a zero-animation `/hire` Recruiter Mode and deep proof-of-work routes.

---

## Architecture & Technology Stack

- **Framework:** Next.js `16.5.1` (App Router, Turbopack, React 19)
- **3D Engine:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), procedural TypeScript vehicle physics & Web Audio synthesizer
- **Language:** TypeScript (strict mode)
- **Styling & Fonts:** Tailwind CSS v4, CSS custom properties (dark-first + light mode), `Geist` & `Geist_Mono` via `next/font/google`
- **Content & Validation:** Zod, `react-markdown`, `remark-gfm` (safe Markdown rendering without raw HTML injection)
- **Testing:** Vitest, React Testing Library, Playwright E2E (SwiftShader WebGL + responsive `360px`–`1440px`)
- **Deployment:** Vercel (connected to `musi22/developer_portfolio`)

### Key Routes
- `/` — Interactive 3D Engineering Universe (Cinematic Garage Intro, 7 Destination Zones, Guided Tour, Mini-Map, Simulators, 2D WebGL Fallback)
- `/hire` — Fast, zero-animation Recruiter Mode executive overview
- `/projects` & `/projects/[slug]` — Engineering case studies, SVG architecture diagrams, and repository archive
- `/open-source` — Filterable upstream PR & attribution dashboard backed by cached GitHub sync
- `/journey` — *The Open Source Journey* building-in-public engineering log
- `/writing` & `/writing/[slug]` — Technical articles from verified implementations
- `/about` — Background, NIT Kurukshetra education (B.Tech. IT, 2022–2026, CGPA 8.0/10), and Resume viewer
- `/contact` — Direct contact channels and conditional Resend inquiry form

---

## Local Setup

```bash
git clone https://github.com/musi22/developer_portfolio.git
cd developer_portfolio
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

See [`.env.example`](./.env.example):
- `NEXT_PUBLIC_SITE_URL` — Public canonical URL (`https://rashmishaw.vercel.app`)
- `GITHUB_TOKEN` *(optional, server-only)* — Increases GitHub REST API rate limits from 60/hr to 5,000/hr
- `RESEND_API_KEY` *(optional, server-only)* — Enables transactional email submission via `/api/contact`

---

## Development & Verification Commands

```bash
npm run lint        # ESLint check
npm run typecheck   # TypeScript compiler check
npm run test        # Vitest unit & integration suite
npm run build       # Production Next.js build
npm run test:e2e    # Playwright end-to-end suite
```

---

## Documentation

- [`docs/PORTFOLIO_AUDIT.md`](./docs/PORTFOLIO_AUDIT.md) — V1 audit and architectural decisions
- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) — Color palette, typography, spacing, and accessibility
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Routes, components, and data flow
- [`docs/CONTENT_INVENTORY.md`](./docs/CONTENT_INVENTORY.md) — Verified claims and attribution matrix
- [`docs/GITHUB_INTEGRATION.md`](./docs/GITHUB_INTEGRATION.md) — Caching, rate limits, and fallback design
- [`docs/TESTING.md`](./docs/TESTING.md) — Test strategy and verified results
- [`docs/SECURITY.md`](./docs/SECURITY.md) — CSP, headers, secret handling, and threat model
- [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) — Vercel setup, preview workflow, and rollback plan
- [`docs/MAINTENANCE.md`](./docs/MAINTENANCE.md) — Content and dependency maintenance guide
- [`docs/RELEASE_REPORT.md`](./docs/RELEASE_REPORT.md) — Verification evidence and release summary

---

## Contact

- **Email:** [shawrashmi7@gmail.com](mailto:shawrashmi7@gmail.com)
- **GitHub:** [github.com/musi22](https://github.com/musi22)
- **LinkedIn:** [linkedin.com/in/rashmi-shaw-92b444230](https://www.linkedin.com/in/rashmi-shaw-92b444230)
