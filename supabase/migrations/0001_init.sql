-- ============================================
-- LinkedEM — M1 Schema
-- Columns match the M2 CSV headers exactly:
--   universities.csv → id, name, name_cn, city
--   sampledata.csv   → ID, Nama, Univ, Major, Year, photo, Socials, Background, source
-- Run in: Supabase Dashboard → SQL Editor → New query → Run
-- ============================================

-- 1) Universities
create table if not exists public.universities (
  id      text primary key,   -- comes from universities.csv "id"
  name    text not null,      -- e.g. Northwestern Polytechnical University
  name_cn text,               -- e.g. 西北工业大学
  city    text                -- e.g. Xi'an
);

-- 2) People  (sampledata.csv imports here)
create table if not exists public.people (
  "ID"         text primary key,  -- sampledata.csv "ID"
  "Nama"       text,              -- full name
  "Univ"       text,              -- university (plain text on purpose — no FK yet)
  "Major"      text,
  "Year"       text,              -- text for bulletproof import; cast to int in M3 if clean
  photo        text,              -- URL or file path
  "Socials"    text,              -- LinkedIn / WeChat / Instagram links
  "Background" text,
  source       text               -- where the data came from
);

-- 3) Indexes for the directory filters we'll build in M3
create index if not exists idx_people_univ  on public.people ("Univ");
create index if not exists idx_univ_name    on public.universities (name);

-- 4) RLS — public can browse, only logged-in admins can write
alter table public.universities enable row level security;
alter table public.people       enable row level security;

create policy "public read universities"
  on public.universities for select
  using (true);

create policy "public read people"
  on public.people for select
  using (true);

create policy "authenticated manage universities"
  on public.universities for all
  to authenticated
  using (true) with check (true);

create policy "authenticated manage people"
  on public.people for all
  to authenticated
  using (true) with check (true);
