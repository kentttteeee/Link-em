# LinkedEM — Current Project State

> Update this file at the end of every work session. Keep it factual.
> Replace “Not started” or “Unknown” only after confirming the state.

## 1. Current status

- Overall status: M0, M1, M2 and M4 complete. M3 in progress (handled by a teammate). M5 and M6 not started.
- Current milestone: M4 complete and merged. Waiting for M3 to merge, then verify M3 + M4 together before starting M5.
- Last updated: 2026-12-18
- Current blocker: None recorded
- Last known-good Git commit: b52cc3a (merge of pull request #7, feat/m4-profile-modal, into main)

## 2. Milestone checklist

| Milestone | Status | Acceptance checks |
|---|---|---|
| M0 — Foundation | Completed | App runs locally and renders one test row from Supabase |
| M1 — Schema and search | Completed (verify column names and function signature before relying on them) | Confirmed schema and search function return sensible test results |
| M2 — Seed data | Completed | Sample records imported and useful searches return results |
| M3 — Search UI | In progress (teammate) | Combined filters work; loading and empty states work; mobile layout checked |
| M4 — Profile details | Completed (PR #7 merged into main) | Profile view, direct link, social links, and ID/EN copy buttons work |
| M5 — Fixture crawler | Not started | Fixture extraction, database write, URL rejection, tests, and offline flow work |
| M6 — Demo hardening | Not started | Full demo rehearsed twice; fixture fallback and reset verified |

## 3. Confirmed project setup

- Repository path: C:\Users\ASUS\Projects\linkedem
- Git remote: GitHub repository Link-em (public), owner kentttteeee
- Operating system: Windows (PowerShell)
- Node.js version: v26.15.0
- Package manager: npm
- Python version: Unknown
- Next.js version: next@16.5.1
- Supabase project created: Yes
- Frontend starts successfully: Yes (npm run dev verified; M4 page tested at localhost:3000/people)
- Crawler starts successfully: Unknown (crawler not started)

## 4. Confirmed architecture and schema

Record only decisions or structures that have been verified.

- Frontend routing approach: Confirmed — Next.js App Router (src/app/). Home page (/) is still the old M0 health-check page; M4 work is at /people.
- Database provider: Confirmed — Supabase Postgres (live read verified)
- Search implementation: `search_profiles(...)` exists and returned results in the Supabase SQL Editor; exact signature to be re-confirmed before M3 and M4 depend on it
- Confirmed database tables: app_health, profiles (other planned tables — universities, social_links, crawl_jobs — to be checked before use)
- Confirmed profile columns (from the seed CSV header; verify against the live table): ID, Nama, Univ, Major, photo, social, background, source, source_url, needs_review, city, degree, StudyYear, EntryYear
- Confirmed source values: Planned — `seed`, `manual`, `crawl`; not yet confirmed in the live data
- Crawler mode: Fixture-only until URL safety checks and fixture tests pass
- Secrets exposed to browser: Must remain no

## 5. Environment-variable names

List variable names only. Never put secret values here.

| Variable name | Used by | Configured? |
|---|---|---|
| NEXT_PUBLIC_SUPABASE_URL | Next.js frontend (Supabase client) | Yes (each computer needs its own .env.local) |
| NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY | Next.js frontend (Supabase client) | Yes (each computer needs its own .env.local) |

Never commit .env.local to Git.

## 6. Repository file map

Update this list when files are added or removed.

```text
linkedem/
  docs/                      project state documentation
  public/images/             profile photos (note: 07-steven.jpg is about 2.9 MB; compress if the page loads slowly)
  sampledata/                seed data CSV files
  src/
    app/
      page.tsx               home page (still the M0 health check)
      people/
        page.tsx             M4 people page
        PeopleClient.tsx     M4 profile cards, modal, icebreaker copy buttons
    lib/
      profiles.ts            profile data and helpers
      supabase/
        middleware.ts        Supabase helper
  supabase/migrations/       database schema migrations
  next.config.ts
  package.json
  package-lock.json
  tsconfig.json
  eslint.config.mjs
  .gitignore
  AGENTS.md
  README.md
```

## 7. Next steps

1. Run `git checkout main`, `git pull`, then re-test /people from main.
2. Teammate finishes M3; confirm M3 and M4 work together after it is merged.
3. Then M5: crawler with approved sources, URL and resolved-IP validation, saved HTML fixtures, tests, and an offline demo path. No live crawling until the fixture workflow passes its tests.

## 8. Fixed rules

- Search only reads the database. It never starts a crawler or calls third-party services.
- Seed profiles are labeled "Sample data" and never presented as verified people.
- Do not invent social links or profile facts that are not stored in the database.
- No LinkedIn scraping or automation.
- Treat crawled HTML as untrusted input. Do not access private pages or bypass access controls.
- Never put secrets in chat or Git.