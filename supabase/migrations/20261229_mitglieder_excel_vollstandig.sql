-- Mitglieder: Fehlende Spalten aus Excel-Liste ergänzen (firma, branche)
-- Ausführen im Supabase-Dashboard > SQL Editor oder via migration

alter table public.members add column if not exists firma text;
alter table public.members add column if not exists branche text;

-- Index für schnellere Suche nach Firmenname
create index if not exists idx_members_firma on public.members(firma);
create index if not exists idx_members_branche on public.members(branche);

comment on column public.members.firma is 'Geschäfts- oder Firmenname aus Excel-Liste';
comment on column public.members.branche is 'Branche aus Excel-Liste';