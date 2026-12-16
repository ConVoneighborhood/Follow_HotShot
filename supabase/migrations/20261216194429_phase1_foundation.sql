-- Tiers: free < member < vip. Roles: user / team / admin.
create type public.access_tier as enum ('free', 'member', 'vip');
create type public.app_role as enum ('user', 'team', 'admin');
create type public.content_category as enum ('vlog', 'travel', 'animation', 'music', 'behind_the_scenes', 'live_replay');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role public.app_role not null default 'user',
  tier public.access_tier not null default 'free',
  tier_expires_at timestamptz,
  age_verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role in ('team','admin'));
$$;

create or replace function public.current_tier()
returns public.access_tier language sql stable security definer set search_path = '' as $$
  select coalesce(
    (select case when p.tier_expires_at is null or p.tier_expires_at > now() then p.tier else 'free'::public.access_tier end
       from public.profiles p where p.id = (select auth.uid())),
    'free'::public.access_tier);
$$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)));
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Users may edit only their display name; tier/role/age are set by webhooks or staff.
create or replace function public.guard_profile_update()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_staff() and (select auth.role()) <> 'service_role' then
    new.role := old.role; new.tier := old.tier;
    new.tier_expires_at := old.tier_expires_at; new.age_verified_at := old.age_verified_at;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
create trigger guard_profile_update before update on public.profiles
  for each row execute function public.guard_profile_update();

alter table public.profiles enable row level security;
create policy "read own profile or staff" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or public.is_staff());
create policy "update own profile or staff" on public.profiles for update to authenticated
  using (id = (select auth.uid()) or public.is_staff());

-- Email list
create table public.email_signups (
  id bigint generated always as identity primary key,
  email text not null unique check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  source text,
  utm_source text, utm_medium text, utm_campaign text,
  created_at timestamptz not null default now()
);
alter table public.email_signups enable row level security;
create policy "anyone can sign up" on public.email_signups for insert to anon, authenticated with check (true);
create policy "staff read signups" on public.email_signups for select to authenticated using (public.is_staff());

-- Videos (adult content is NOT stored here; the adult library gets its own host + schema at phase 3)
create table public.videos (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  category public.content_category not null,
  tier public.access_tier not null default 'free' check (tier in ('free','member')),
  thumbnail_url text,
  video_url text,
  duration_seconds int,
  published_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.videos enable row level security;
create policy "published free/member videos are listed" on public.videos for select to anon, authenticated
  using (published_at is not null and published_at <= now());
create policy "staff manage videos" on public.videos for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

-- Live schedule
create table public.live_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  tier public.access_tier not null default 'free' check (tier in ('free','member')),
  platforms text[] not null default '{}',
  created_at timestamptz not null default now()
);
alter table public.live_events enable row level security;
create policy "anyone reads live schedule" on public.live_events for select to anon, authenticated using (true);
create policy "staff manage live" on public.live_events for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

-- Shop
create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price_cents int,
  image_url text,
  buy_url text,
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.products enable row level security;
create policy "anyone reads active products" on public.products for select to anon, authenticated using (active);
create policy "staff manage products" on public.products for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

-- Abuse / non-consensual content / takedown reports
create table public.content_reports (
  id bigint generated always as identity primary key,
  report_type text not null check (report_type in ('non_consensual','underage','copyright','other')),
  content_url text,
  details text not null,
  contact_email text,
  created_at timestamptz not null default now()
);
alter table public.content_reports enable row level security;
create policy "anyone can report" on public.content_reports for insert to anon, authenticated with check (true);
create policy "staff read reports" on public.content_reports for select to authenticated using (public.is_staff());

revoke execute on function public.handle_new_user() from anon, authenticated, public;
revoke execute on function public.guard_profile_update() from anon, authenticated, public;
