# Portfolio V2 Architecture

## Overview

`musi22/developer_portfolio` is a **Next.js 16.2.10** (App Router, Turbopack) + **React 19.2.4** + **TypeScript 5** + **Tailwind CSS v4** application designed around Server Components, zero client-side secret exposure, cached server-side GitHub synchronization, and verifiable proof-of-work case studies.

---

## Directory Structure

```text
src/
├── app/
│   ├── layout.tsx                 # Root HTML shell, Geist/Geist_Mono fonts, ThemeProvider, Person JSON-LD
│   ├── globals.css                # Tailwind v4 + dark/light CSS variables + prose & reduced-motion styles
│   ├── page.tsx                   # 9-section Homepage (revalidate = 3600)
│   ├── opengraph-image.tsx        # Dynamic 1200x630 OpenGraph PNG via next/og
│   ├── twitter-image.tsx          # Dynamic Twitter/X summary card
│   ├── robots.ts                  # Indexable on production; disallows "/" on VERCEL_ENV=preview
│   ├── sitemap.ts                 # Dynamic sitemap covering all static, project, and writing routes
│   ├── not-found.tsx              # Custom 404 page
│   ├── projects/                  # /projects filter grid & /projects/[slug] case studies
│   ├── work/[slug]/               # 308 permanent redirects from legacy V1 routes
│   ├── open-source/               # Filterable upstream PR & attribution dashboard
│   ├── journey/                   # "The Open Source Journey" engineering timeline
│   ├── writing/                   # Markdown article index & /writing/[slug] reader
│   ├── about/                     # Background, NIT Kurukshetra education, & Resume viewer
│   ├── contact/                   # Direct channels & optional Resend form
│   └── api/
│       ├── contact/route.ts       # Rate-limited, HTML-escaped Resend POST handler
│       └── github/{activity,profile,repos}/route.ts
├── components/
│   ├── layout/                    # SiteHeader, SiteFooter, ThemeProvider, ThemeToggle
│   ├── home/                      # 9 homepage sections
│   ├── projects/                  # ProjectsFilterGrid + SVG architecture diagrams
│   ├── open-source/               # OpenSourceDashboard client filter UI
│   ├── contact/                   # ContactForm
│   └── ui/                        # Container, Card, Badge, Button, StatusBadge, SectionHeader
├── content/
│   ├── journey/entries.ts         # Structured engineering journal entries
│   └── writing/*.md               # Technical articles with Zod-validated frontmatter
├── data/
│   ├── profile.ts                 # Positioning, education, social links, resume path
│   ├── contributions.ts           # Curated upstream attribution & PR problem/solution records
│   ├── projects.ts                # Verified Flagship, Secondary, and Archived repository data
│   └── skills.ts                  # 6 engineering capability groups linked to implementations
└── lib/
    ├── github/                    # types.ts, client.ts, fallback.ts, sync.ts
    ├── contact-utils.ts           # escapeHtml, sliding-window rate limiter, IP extraction
    ├── contributions-filter.ts    # Multi-axis PR filter & facet extraction helpers
    ├── writing.ts                 # Frontmatter parser + Markdown file loader
    ├── validation.ts              # Zod schema for contact inquiries
    └── utils.ts                   # cn, date formatting, slugify, reading time
```

---

## Rendering & Data Flow

1. **Server-First Rendering:** Pages (`/`, `/projects`, `/projects/[slug]`, `/open-source`, `/journey`, `/writing`, `/writing/[slug]`, `/about`, `/contact`) are Server Components. Client interactivity is scoped strictly to `SiteHeader`, `ThemeProvider`, `ThemeToggle`, `ProjectsFilterGrid`, `OpenSourceDashboard`, `CopyEmailButton`, and `ContactForm`.
2. **Cached GitHub Synchronization:** `getGitHubActivitySnapshot()` runs on the server (with `revalidate = 3600`), fetches public profile/repos/PRs from `api.github.com`, merges live statuses with curated attribution notes, and degrades gracefully to `src/lib/github/fallback.ts`.
3. **Static Case Studies & Writing:** Project case studies and Markdown articles are validated at build/load time using TypeScript and Zod, and rendered safely (`react-markdown` + `remark-gfm`, without `rehype-raw`).
4. **Contact Conditional Activation:** `/contact` checks `Boolean(process.env.RESEND_API_KEY)` on the server and passes only a boolean flag (`enabled`) to `<ContactForm />`. When unset, direct email (`mailto:` + copy button) is shown instead of a nonfunctional form.
