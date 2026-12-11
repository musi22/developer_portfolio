# Security Architecture & Threat Model

## 1. Security Headers & Content Security Policy

Configured in `next.config.ts`:
- `poweredByHeader: false` (removes `X-Powered-By: Next.js`).
- `Content-Security-Policy`:
  - `default-src 'self'`
  - `script-src 'self' 'unsafe-inline'` (required for Next.js App Router hydration & inline JSON-LD `<script type="application/ld+json">`)
  - `style-src 'self' 'unsafe-inline'`
  - `img-src 'self' data: https://avatars.githubusercontent.com`
  - `font-src 'self' data:` (fonts bundled via `next/font/google`)
  - `connect-src 'self'`
  - `frame-ancestors 'none'` (overridden to `'self'` on `/resume.pdf` so browsers can render the PDF cleanly)
  - `base-uri 'self'`, `form-action 'self'`
- `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` (`SAMEORIGIN` on `/resume.pdf`)
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`

---

## 2. Secret Handling

- Server-only secrets (`GITHUB_TOKEN`, `RESEND_API_KEY`) are read exclusively inside Server Components and API Route Handlers.
- `.gitignore` ignores `.env*` while allowing `!.env.example` (template with empty values only).
- No confidential repository data, private GitHub repos, or NDA-protected employer architecture is included anywhere in the codebase.

---

## 3. Input Validation, XSS & Abuse Prevention

- **Markdown Rendering:** Technical articles in `src/content/writing/*.md` are rendered via `react-markdown` + `remark-gfm` **without** `rehype-raw`. Raw HTML inside Markdown is escaped rather than executed.
- **Contact Form & API (`src/app/api/contact/route.ts`):**
  - Zod schema (`contactFormSchema`) enforces min/max lengths and email format.
  - Honeypot field (`website_url`) silently discards automated bot payloads.
  - In-memory sliding-window rate limiter (`5 requests / 15 minutes` per client IP) returns HTTP `429`.
  - All interpolated user strings (`name`, `email`, `company`, `message`) pass through `escapeHtml()` before constructing the email HTML body, and newlines are stripped from the `subject` header.
  - Third-party `formsubmit.co` fallback was removed; when `RESEND_API_KEY` is unset, `/api/contact` returns HTTP `503` and `/contact` renders direct email links instead.
- **External Links:** All outbound `target="_blank"` links include `rel="noopener noreferrer"`.

---

## 4. Known Limitations

- The sliding-window contact rate limiter in `src/lib/contact-utils.ts` is per-serverless-instance memory; under distributed multi-region bursts on Vercel serverless functions, each warm instance tracks its own window unless backed by external Redis/KV.
- `public/resume.pdf` preserves the unmodified attached `Rashmi_rubrik.pdf` binary (which includes Rashmi's phone number and an older Railway link inside the PDF itself). The web pages omit the phone number and dead Railway demo link.
