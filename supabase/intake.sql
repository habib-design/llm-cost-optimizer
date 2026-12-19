-- Apply once in the Supabase SQL editor. Only the server can reserve calls.
create table if not exists public.intake_usage (
  bucket text primary key,
  used integer not null,
  created_at timestamptz not null default now()
);
alter table public.intake_usage enable row level security;
revoke all on public.intake_usage from anon, authenticated, public;
create or replace function public.reserve_intake(client_hash text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  today text := (now() at time zone 'UTC')::date::text;
  client text := today || '/' || client_hash;
begin
  perform pg_catalog.pg_advisory_xact_lock(812473);
  delete from public.intake_usage where created_at < now() - interval '2 days';
  if exists (select 1 from public.intake_usage where
    (bucket = today and used >= 160) or (bucket = client and used >= 10))
    then return false;
  end if;
  insert into public.intake_usage as u (bucket, used) values (today,1), (client,1)
    on conflict (bucket) do update set used = u.used + 1;
  return true;
end;
$$;
revoke all on function public.reserve_intake(text) from public, anon, authenticated;
grant execute on function public.reserve_intake(text) to service_role;
