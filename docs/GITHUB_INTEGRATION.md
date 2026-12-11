# GitHub Integration Architecture

## Overview

The portfolio synchronizes public GitHub data for `@musi22` entirely on the server inside `src/lib/github/` and exposes cached snapshots to pages and read-only JSON routes (`/api/github/activity`, `/api/github/profile`, `/api/github/repos`).

---

## Authentication & Secret Handling

- **Optional Server-Only Token:** `GITHUB_TOKEN` (read from `process.env.GITHUB_TOKEN` inside `src/lib/github/client.ts`).
- **Unauthenticated Mode:** Works out of the box using GitHub's public REST API (60 req/hr per IP), protected by Next.js `revalidate: 3600` caching.
- **Authenticated Mode:** Setting `GITHUB_TOKEN` (public-repo read-only scope) raises the rate limit to 5,000 req/hr.
- **Zero Client Exposure:** `GITHUB_TOKEN` is never referenced with `NEXT_PUBLIC_`, never returned in API JSON responses, and never logged.

---

## Endpoints & Data Filtering

1. **User Profile:** `GET https://api.github.com/users/musi22`
2. **Public Repositories:** `GET https://api.github.com/users/musi22/repos?type=owner&sort=pushed&per_page=100&page={1..3}`
   - Explicitly discards any entry with `private === true`.
   - Separates original repositories (`!isFork`) from forks when computing repository highlights.
3. **Public Pull Requests:** `GET https://api.github.com/search/issues?q=author:musi22+type:pr+is:public&per_page=100&sort=updated&order=desc&page={1..2}`

---

## Status Classification Rules

Implemented in `classifyPullRequestStatus()` (`src/lib/github/client.ts`):

| Condition | Assigned Status |
|---|---|
| `pull_request.merged_at` is truthy | `merged` |
| `state === "open"` and `draft === true` | `draft` |
| `state === "open"` and not draft | `open` |
| `state === "closed"` and `merged_at` is null/empty | `closed` (Closed without merge) |
| Curated upstream port with `Co-authored-by: musi22` (`#3009`, `#1325`) | `credited_upstream` |

**Invariant:** A closed PR without a `merged_at` timestamp is **never** classified as `merged`.

---

## Resilience, Caching & Fallback

- **Timeout:** Each GitHub REST call uses an `AbortController` with an `8000ms` timeout.
- **Bounded Retries:** Transient HTTP `5xx` responses or network errors retry up to 2 times with linear backoff (`150ms`, `300ms`).
- **Rate-Limit Fast Bailout:** HTTP `403` and `429` immediately throw `GitHubRateLimitError` without retrying, triggering instant fallback.
- **Validation:** All responses are validated with Zod (`rawUserSchema`, `rawRepoSchema`, `rawPullIssueSchema`).
- **Caching:** Next.js `fetch(..., { next: { revalidate: 3600 } })` plus HTTP `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400` on API routes — compatible with Vercel's free Hobby plan without paid cron or Redis add-ons.
- **Curated Attribution Preservation:** `mergeContributionsWithLivePRs()` merges live status updates onto curated records while preserving manual `problemAddressed`, `technicalSolution`, `attributionNote`, and `issueUrl` fields, and deduplicates superseded PRs (`#2484`, `#1214`) already represented by their merged upstream ports (`#3009`, `#1325`).
- **Static Fallback:** On any API or rate-limit failure, `getGitHubActivitySnapshot()` returns verified static data (`src/lib/github/fallback.ts`) with `dataSource: "fallback"` and `FALLBACK_SYNCED_AT`.
