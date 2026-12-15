-- ============================================================ -- 0002_m1_hardening.sql — M1: triggers, indexes, RLS, seed -- Defensive + idempotent: every step checks the schema first, -- so this runs clean even if 0001 uses slightly different names. -- ============================================================
-- ---------- 1. updated_at helper function ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as 
f
u
n
c
func
begin
new.updated_at = now();
return new;
end;
f
u
n
c
func;

-- ---------- 2. updated_at triggers (only if column exists) ----------
do $$
begin
if to_regclass('public.people') is not null
and exists (select 1 from information_schema.columns
where table_schema = 'public'
and table_name = 'people'
and column_name = 'updated_at') then
execute 'drop trigger if exists people_updated_at on public.people';
execute 'create trigger people_updated_at
before update on public.people
for each row execute function public.set_updated_at()';
end if;

if to_regclass('public.universities') is not null
and exists (select 1 from information_schema.columns
where table_schema = 'public'
and table_name = 'universities'
and column_name = 'updated_at') then
execute 'drop trigger if exists universities_updated_at on public.universities';
execute 'create trigger universities_updated_at
before update on public.universities
for each row execute function public.set_updated_at()';
end if;
end $$;

-- ---------- 3. indexes (only if columns exist) ----------
do $$
begin
if to_regclass('public.people') is not null
and exists (select 1 from information_schema.columns
where table_schema = 'public'
and table_name = 'people'
and column_name = 'university_id') then
execute 'create index if not exists people_university_id_idx
on public.people (university_id)';
end if;

if to_regclass('public.universities') is not null
and exists (select 1 from information_schema.columns
where table_schema = 'public'
and table_name = 'universities'
and column_name = 'slug') then
execute 'create unique index if not exists universities_slug_key
on public.universities (slug)';
end if;
end $$;

-- ---------- 4. Row Level Security ----------
alter table public.universities enable row level security;
alter table public.people enable row level security;

-- read: catalog visible to everyone
drop policy if exists "universities_read" on public.universities;
create policy "universities_read"
on public.universities
for select
using (true);

drop policy if exists "people_read" on public.people;
create policy "people_read"
on public.people
for select
using (true);

-- write: signed-in users can only create/update their OWN people row
-- (auto-skipped if people.id is not a uuid tied to auth.users)
do $$
begin
if exists (select 1 from information_schema.columns
where table_schema = 'public'
and table_name = 'people'
and column_name = 'id'
and udt_name = 'uuid') then

VBNET

              Salin
            

              Unduh .vbnet
            
execute 'drop policy if exists "people_self_insert" on public.people';
execute 'create policy "people_self_insert"
           on public.people
           for insert
           to authenticated
           with check (auth.uid() = id)';

execute 'drop policy if exists "people_self_update" on public.people';
execute 'create policy "people_self_update"
           on public.people
           for update
           to authenticated
           using (auth.uid() = id)
           with check (auth.uid() = id)';
end if;
end $$;

-- ---------- 5. seed universities (auto-skipped if columns differ) ----------
do $$
begin
if to_regclass('public.universities') is not null
and exists (select 1 from information_schema.columns
where table_schema='public' and table_name='universities' and column_name='name')
and exists (select 1 from information_schema.columns
where table_schema='public' and table_name='universities' and column_name='slug') then

CSHARP

              Salin
            

              Unduh .csharp
            
if exists (select 1 from information_schema.columns
           where table_schema='public' and table_name='universities' and column_name='country') then
  insert into public.universities (name, slug, country) values
    ('Northwestern Polytechnical University', 'nwpu', 'China'),
    ('Universitas Indonesia',                 'ui',   'Indonesia')
  on conflict do nothing;
else
  insert into public.universities (name, slug) values
    ('Northwestern Polytechnical University', 'nwpu'),
    ('Universitas Indonesia',                 'ui')
  on conflict do nothing;
end if;
end if;
end $$;
