# LinkedEM — Current Project State

> Update this file at the end of every work session. Keep it factual.
> Replace “Not started” or “Unknown” only after confirming the state.

## 1. Current status

- Overall status: M0 Complete
- Current milestone: M1 — Schema and search
- Last updated: 2026-12-11
- Current blocker: None recorded
- Last known-good Git commit: 40aa98d

## 2. Milestone checklist

| Milestone | Status | Acceptance checks |
|---|---|---|
| M0 — Foundation | Completed | App runs locally and renders one test row from Supabase |
| M1 — Schema and search | Not started | Confirmed schema and search function return sensible test results |
| M2 — Seed data | Not started | Sample records imported and useful searches return results |
| M3 — Search UI | Not started | Combined filters work; loading and empty states work; mobile layout checked |
| M4 — Profile details | Not started | Profile view, direct link, social links, and ID/EN copy buttons work |
| M5 — Fixture crawler | Not started | Fixture extraction, database write, URL rejection, tests, and offline flow work |
| M6 — Demo hardening | Not started | Full demo rehearsed twice; fixture fallback and reset verified |

## 3. Confirmed project setup

- Repository path: C:\Users\ASUS\Projects\linkedem
- Git remote: Unknown
- Operating system: Windows (PowerShell)
- Node.js version: v26.15.0
- Package manager:npm
- Python version: Unknown
- Next.js version: next@16.5.1
- Supabase project created: Yes
- Frontend starts successfully: Yes (npm run dev verified, live DB row rendered)
- Crawler starts successfully: Unknown

## 4. Confirmed architecture and schema

Record only decisions or structures that have been verified.

- Frontend routing approach: Confirmed — Next.js App Router (src/app/page.tsx renders)
- Database provider: Confirmed — Supabase Postgres (live read verified)
- Search implementation: Planned — `search_profiles(...)`; schema and signature not yet confirmed
- Confirmed database tables: Confirmed database tables: app_health
- Confirmed profile columns: None yet
- Confirmed source values: Planned — `seed`, `manual`, `crawl`; not yet confirmed
- Crawler mode: Fixture-only until URL safety checks and fixture tests pass
- Secrets exposed to browser: Must remain no

## 5. Environment-variable names

List variable names only. Never put secret values here.

| Variable name | Used by | Configured? |
|---|---|---|
| Unknown | Unknown | No |

## 6. Repository file map

Update this list when files are added or removed.

```text
Repository not created yet.
