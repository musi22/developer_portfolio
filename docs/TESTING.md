# Testing Strategy & Verification Results

## 1. Automated Test Architecture

| Layer | Runner | Files | Scope |
|---|---|---|---|
| **Lint** | ESLint (`eslint-config-next`) | `eslint.config.mjs` | React Hooks, Next.js Core Web Vitals, strict TypeScript |
| **Type Check** | TypeScript (`tsc --noEmit`) | `tsconfig.json` | Strict compilation across `src/` and `tests/` |
| **Unit & Integration** | Vitest (`happy-dom`) | `tests/github-sync.test.ts`, `tests/contributions-filter.test.ts`, `tests/content-validation.test.ts`, `tests/contact-api.test.ts`, `tests/navigation.test.tsx` | GitHub status classification, pagination, rate-limit fallback, 5xx retries, PR filtering, Markdown frontmatter, PDF header validation, contact XSS escaping & rate limiting, header/theme UI |
| **End-to-End** | Playwright (Chromium) | `tests/e2e/portfolio.spec.ts` | Production `next start` server across `/`, `/projects`, `/projects/[slug]`, `/open-source`, `/journey`, `/writing`, `/writing/[slug]`, `/about`, `/contact`, `/resume.pdf`, `/work/[slug]` redirect, 404, theme toggle, responsive viewports (`360px`–`1440px`), zero console errors |

---

## 2. Commands

```bash
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
npm audit --omit=dev --audit-level=high
```

---

## 3. Verified Results (Latest Run on `feat/portfolio-v2`, Next.js `16.5.1`)

- **ESLint (`npm run lint`):** Passed (`0` errors, `0` warnings)
- **TypeScript (`npm run typecheck`):** Passed (`0` errors)
- **Vitest (`npm run test`):** `5` test files passed, `20` tests passed (`0` failed, `0` skipped)
- **Production Build (`npm run build`):** Passed cleanly
- **Playwright E2E (`npx playwright test`):** `6` end-to-end specs passed (`0` failed)
- **Production Security Audit (`npm audit --omit=dev`):** `0` vulnerabilities found
