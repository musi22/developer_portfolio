# Portfolio V3 Release Report

**Release Branch:** `feat/engineering-universe-3d`  
**Pull Request:** *(Pending push & PR creation against `main`)*  
**Vercel Preview URL:** *(Pending Vercel Preview deployment on PR)*  
**Previous V2 Baseline Branch / PR:** `feat/portfolio-v2` ([PR #1](https://github.com/musi22/developer_portfolio/pull/1))  
**Previous Production Commit (Rollback Target):** `8b59446af29eb4e14af39d39ae0fdf15f40b02ab`  
**Production URL:** `https://rashmishaw.vercel.app` (held pending Preview verification and explicit user approval)  

---

## 1. Executive Summary

Portfolio V3 builds **Rashmi's Engineering Universe** (*Drive. Explore. Discover.*) directly on top of the Portfolio V2 Next.js `16.5.1` verified proof-of-work architecture. Visitors experience a progressive-loading 3D city powered by Three.js + React Three Fiber (`ssr: false`), complete with a 4-scene cinematic garage opening, an interactive electric pickup truck with AABB collision and boost/jump/horn controls, seven engineering landmarks (Introduction Plaza, StreamAlpha Data Factory, MCPShield Security Fortress, Open Source City, AI Agent Laboratory, NIT Kurukshetra Campus, and Contact Airport), interactive engineering simulators, Guided Tour, Mini-Map fast travel, zero-animation `/hire` Recruiter Mode, and automatic WebGL/reduced-motion 2D fallbacks.

---

## 2. Local Verification Summary (Next.js `16.5.1`, Node `v20.18.1`)

- **ESLint (`npm run lint`):** Passed (`0` errors, `0` warnings)
- **TypeScript (`npm run typecheck`):** Passed (`0` errors)
- **Vitest (`npm run test`):** `7` test files, `29` tests passed (`0` failed, `0` skipped)
- **Production Build (`npm run build`):** Passed cleanly (`29/29` routes/pages built, including `/` and `/hire`)
- **Playwright E2E (`npx playwright test`):** `12/12` E2E specs passed in `16.8s` (`6` standard/recruiter HTML + `6` 3D WebGL/physics/tour/mini-map/simulators/mobile/reduced-motion/fallback specs across `360px`–`1440px`, zero console errors)
- **3D Rendering Telemetry (Headless SwiftShader Software WebGL, `1440x900`):** Observed `20–60 FPS` under software rasterization alongside full desktop/mobile screenshots and a `1280x720` cinematic intro recording
- **Production Dependency Audit (`npm audit --omit=dev`):** `0` vulnerabilities found

---

## 3. Live Vercel Preview Verification

*(To be recorded immediately after Vercel Preview deployment on `feat/engineering-universe-3d`.)*

---

## 4. Remaining Known Limitations & Notes

1. **Enterprise Agent Trust Platform Live Demo:** `https://enterprise-ai-web-production.up.railway.app/` currently returns HTTP `404`; the active live demo button has been omitted on the portfolio (though the legacy URL remains inside the unmodified `public/resume.pdf` binary). The `60% -> 100%` figure is labeled clearly as a **synthetic commerce evaluation** across 20 scenarios.
2. **MCPShield Render Demo:** Hosted on Render free tier (`https://mcpshield.onrender.com/`); verified HTTP `200`, subject to ~15–30s cold-start latency after inactivity.
3. **Contact Form Delivery:** `/api/contact` activates transactional email sending only when `RESEND_API_KEY` is configured in Vercel; otherwise `/contact` displays direct `mailto:` and copy-email actions.
4. **GitHub API Rate Limits:** Without `GITHUB_TOKEN` configured in Vercel, GitHub REST API permits 60 unauthenticated requests/hour per IP, mitigated by `revalidate = 3600` caching and static fallback data (`src/lib/github/fallback.ts`).
5. **Local Node Version Constraint:** Local Windows workstation runs Node `v20.18.1` with `"overrides": { "magic-string": "0.30.21" }` in `package.json` for Tailwind v4 ESM/CJS compatibility; Vercel & GitHub Actions run Node `20.x`/`22.x` LTS.
