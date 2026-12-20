-- Run once in Meterline's Supabase SQL editor after intake.sql.
begin;
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  snapshot jsonb not null check (octet_length(snapshot::text) <= 60000)
);
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null unique references public.reports(id) on delete cascade,
  created_at timestamptz not null default now(),
  email varchar(254) not null,
  company varchar(100), role_title varchar(80), spend_band varchar(32),
  interest text check (interest in ('call','alerts','report'))
);
alter table public.reports enable row level security;
alter table public.leads enable row level security;
revoke all on public.reports, public.leads from public, anon, authenticated;
grant select on public.reports to service_role;

-- One transaction reserves quota and saves a public snapshot and optional private lead.
create or replace function public.save_meterline(
  client_key text, recipient_key text, payload jsonb, contact jsonb
) returns uuid language plpgsql security definer set search_path = '' as $$
declare
  stamp text := (now() at time zone 'UTC')::date::text;
  prefix text := stamp || case when contact is null then '/share/' else '/mail/' end;
  result uuid;
begin
  perform pg_catalog.pg_advisory_xact_lock(812474);
  delete from public.intake_usage where created_at < now() - interval '2 days';
  if exists (select 1 from public.intake_usage where
      (bucket = prefix and used >= case when contact is null then 500 else 80 end)
      or (bucket = prefix || client_key and used >= case when contact is null then 20 else 5 end)
      or (contact is not null and bucket = prefix || 'to/' || recipient_key and used >= 3))
  then return null; end if;
  insert into public.intake_usage as u(bucket,used)
    values (prefix,1),(prefix || client_key,1)
    on conflict(bucket) do update set used = u.used + 1;
  insert into public.reports(snapshot) values (payload) returning id into result;
  if contact is not null then
    insert into public.intake_usage as u(bucket,used) values(prefix || 'to/' || recipient_key,1)
      on conflict(bucket) do update set used = u.used + 1;
    insert into public.leads(report_id,email,company,role_title,spend_band,interest)
      values(result,contact->>'email',contact->>'company',contact->>'role',contact->>'band',contact->>'interest');
  end if;
  return result;
end;
$$;
revoke all on function public.save_meterline(text,text,jsonb,jsonb) from public, anon, authenticated;
grant execute on function public.save_meterline(text,text,jsonb,jsonb) to service_role;
commit;
