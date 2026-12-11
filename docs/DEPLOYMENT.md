# Deployment, Vercel Configuration & Rollback Guide

**Production Domain:** `https://rashmishaw.vercel.app`  
**Repository:** `https://github.com/musi22/developer_portfolio`  
**Vercel Integration:** Connected GitHub repository (`vercel[bot]`) building from `main` (Production) and Pull Request branches (Preview).  
**Previous Verified Production Commit (Rollback Target):** `8b59446af29eb4e14af39d39ae0fdf15f40b02ab`

---

## 1. Runtime & Build Compatibility

- **Framework:** Next.js `16.2.10` (App Router, Turbopack)
- **Node.js:** `20.x`
- **Package Manager:** `npm` (`package-lock.json`)
- **Build Command:** `npm run build`
- **Install Command:** `npm ci` / `npm install`

---

## 2. Environment Variables

Configure in Vercel Project Settings -> Environment Variables (never prefix secrets with `NEXT_PUBLIC_`):

| Variable | Scope | Required | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production / Preview | Recommended | Canonical base URL (`https://rashmishaw.vercel.app`). |
| `GITHUB_TOKEN` | Production & Preview (Server) | Optional | Public-repo read-only PAT raising GitHub API limit from 60 to 5,000 req/hr. |
| `RESEND_API_KEY` | Production (Server) | Optional | Enables `/api/contact` transactional email via Resend. When omitted, `/contact` gracefully displays direct email links. |

---

## 3. Local Development

```bash
git clone https://github.com/musi22/developer_portfolio.git
cd developer_portfolio
npm ci
cp .env.example .env.local   # optional
npm run dev
```

---

## 4. Preview Deployment Workflow

1. Work on feature branch `feat/portfolio-v2` (never push untested changes directly to `main`).
2. Push branch and open a Pull Request targeting `main`.
3. `vercel[bot]` automatically builds a Preview Deployment URL.
4. `src/app/robots.ts` sets `Disallow: /` whenever `VERCEL_ENV === "preview"`, preventing search engines from indexing preview builds.
5. Verify on the Preview URL:
   - HTTP 200 across `/`, `/projects`, `/projects/streamalpha`, `/projects/mcpshield`, `/projects/enterprise-agent-trust-platform`, `/open-source`, `/journey`, `/writing`, `/about`, `/contact`, `/resume.pdf`.
   - Security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`).
   - Theme switching, Open-Source filters, and desktop/mobile responsiveness.

---

## 5. Production Deployment

After explicit approval of the Preview Deployment:

1. Merge the approved Pull Request into `main`.
2. Vercel automatically deploys `main` to `https://rashmishaw.vercel.app`.
3. Run production smoke checks:
   - Confirm `https://rashmishaw.vercel.app` returns HTTP 200 with TLS and security headers.
   - Verify `/resume.pdf` returns `200` and `application/pdf`.
   - Verify `/robots.txt` allows crawling and points to `https://rashmishaw.vercel.app/sitemap.xml`.
   - Verify `/open-source` and `/api/github/activity` respond cleanly.

---

## 6. Rollback Strategy

### Option A — Instant Vercel Dashboard Rollback (Fastest)
1. Open the Vercel project dashboard -> **Deployments**.
2. Locate the previous production deployment corresponding to commit `8b59446af29eb4e14af39d39ae0fdf15f40b02ab`.
3. Click **... -> Instant Rollback** (or **Promote to Production**).

### Option B — Git Revert on `main`
```bash
git checkout main
git pull origin main
git revert --no-commit <merge-commit-sha>..HEAD
git commit -m "revert: restore previous portfolio production state"
git push origin main
```
Or reset/branch from `8b59446af29eb4e14af39d39ae0fdf15f40b02ab` via a new PR if full rollback is required without rewriting history.

### Environment Variable Recovery & Troubleshooting
- **GitHub Sync shows `Static Fallback`:** Check `GITHUB_TOKEN` expiration or anonymous IP rate-limit cooldown (`x-ratelimit-remaining: 0`). The site continues serving verified static data automatically (`revalidate = 3600`).
- **Contact Form disabled:** Verify `RESEND_API_KEY` is present in Vercel Production Environment Variables and trigger a redeploy.
- **500 on route:** Check Vercel Runtime Logs for the deployment SHA and confirm `NEXT_PUBLIC_SITE_URL` is a valid `https://` URL without trailing slash issues.
