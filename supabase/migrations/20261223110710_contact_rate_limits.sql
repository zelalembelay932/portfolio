create table if not exists public.contact_rate_limits (
  identifier_hash text primary key
    check (identifier_hash ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0),
  updated_at timestamptz not null default now()
);

alter table public.contact_rate_limits enable row level security;
revoke all on table public.contact_rate_limits from public, anon, authenticated;
create index if not exists contact_rate_limits_updated_at_idx
  on public.contact_rate_limits (updated_at);

create or replace function public.consume_contact_rate_limit(
  p_identifier_hash text,
  p_window_seconds integer,
  p_max_requests integer
)
returns table (allowed boolean, retry_after_seconds integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_now timestamptz := clock_timestamp();
  v_window_start timestamptz;
  v_request_count integer;
begin
  if p_identifier_hash is null
    or p_identifier_hash !~ '^[0-9a-f]{64}$'
    or p_window_seconds is null
    or p_window_seconds < 60
    or p_window_seconds > 3600
    or p_max_requests is null
    or p_max_requests < 1
    or p_max_requests > 20
  then
    raise exception 'Invalid contact rate-limit parameters';
  end if;

  insert into public.contact_rate_limits (
    identifier_hash,
    window_started_at,
    request_count,
    updated_at
  )
  values (p_identifier_hash, v_now, 1, v_now)
  on conflict (identifier_hash) do update
  set
    window_started_at = case
      when public.contact_rate_limits.window_started_at
        <= v_now - make_interval(secs => p_window_seconds)
      then v_now
      else public.contact_rate_limits.window_started_at
    end,
    request_count = case
      when public.contact_rate_limits.window_started_at
        <= v_now - make_interval(secs => p_window_seconds)
      then 1
      else public.contact_rate_limits.request_count + 1
    end,
    updated_at = v_now
  returning
    public.contact_rate_limits.window_started_at,
    public.contact_rate_limits.request_count
  into v_window_start, v_request_count;

  delete from public.contact_rate_limits
  where updated_at < v_now - interval '24 hours';

  return query
  select
    v_request_count <= p_max_requests,
    greatest(
      0,
      ceil(
        extract(
          epoch from (
            v_window_start + make_interval(secs => p_window_seconds) - v_now
          )
        )
      )::integer
    );
end;
$$;

revoke all on function public.consume_contact_rate_limit(text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.consume_contact_rate_limit(text, integer, integer)
  to service_role;
