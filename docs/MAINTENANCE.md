# Portfolio Maintenance Guide

## 1. Adding a New Engineering Project
1. Edit `src/data/projects.ts` and append a `ProjectCaseStudy` object to `PROJECTS` (or `ARCHIVED_REPOSITORIES` for early scaffolds).
2. Add any verified screenshots under `public/images/projects/`.
3. Verify `slug` is unique and lowercase kebab-case; `sitemap.ts` and `generateStaticParams` pick it up automatically.
4. Run `npm run typecheck`, `npm run test`, and `npm run build`.

## 2. Adding or Updating Open-Source Contributions
1. Live public PRs authored by `@musi22` synchronize automatically via `src/lib/github/sync.ts`.
2. To add rich context (problem, solution, issue link, or `credited_upstream` attribution), add an entry to `CURATED_CONTRIBUTIONS` (or `FEATURED_UPSTREAM_CONTRIBUTIONS`) in `src/data/contributions.ts`.
3. Update `src/lib/github/fallback.ts` periodically if you want offline fallback metrics refreshed.

## 3. Publishing a Journal Entry ("The Open Source Journey")
1. Edit `src/content/journey/entries.ts` and prepend a new `JournalEntry` to `JOURNAL_ENTRIES`.
2. Ensure `date`, `prNumber`, `prUrl`, and `status` match the real GitHub PR.

## 4. Publishing a Technical Article
1. Create a new `.md` file in `src/content/writing/<slug>.md` with required frontmatter:
   ```yaml
   ---
   slug: your-article-slug
   title: Article Title
   summary: Concise technical summary.
   publishedAt: 2026-12-15
   category: Distributed Systems
   attributionScope: Personal engineering project — verified against musi22/...
   tags: [Python, FastAPI]
   ---
   ```
2. The `slug` frontmatter must match the filename (`<slug>.md`). Zod validates this on load and in `tests/content-validation.test.ts`.

## 5. Replacing the Resume
1. Replace `public/resume.pdf` with the new approved PDF file (keeping the exact filename `public/resume.pdf`).
2. Verify hyperlinks and rendering in a browser and confirm `tests/content-validation.test.ts` passes (`%PDF-` check).
3. Update `docs/CONTENT_INVENTORY.md` if education, positioning, or metrics changed.

## 6. Updating Professional Information
- Edit `src/data/profile.ts` for positioning, target roles, email, LinkedIn, or GitHub URLs.
- Edit `src/data/skills.ts` for Engineering Expertise capability groups and linked proof URLs.

## 7. Troubleshooting GitHub Synchronization
- Inspect `/api/github/activity` JSON output (`dataSource` and `syncedAt`).
- If `dataSource` is `"fallback"`, check whether anonymous GitHub REST rate limits were hit (60/hr) and add a public-scope `GITHUB_TOKEN` in `.env.local` / Vercel server environment variables.

## 8. Maintaining Dependencies
- Run `npm outdated` and `npm audit --omit=dev` regularly.
- Keep CI checks (`lint`, `typecheck`, `test`, `build`, `playwright`) green on every dependency bump PR.
