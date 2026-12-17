-- Watch app: browsable premium catalog, pay-per-view purchases, downloads, My List, Continue Watching.

-- 1. Signed-in users can BROWSE published premium videos (titles + safe-for-work posters).
--    The video file is never selectable; it comes only from vip_video_source() for entitled users.
drop policy if exists "vip members read published vip videos" on public.vip_videos;
create policy "signed-in users browse published vip videos" on public.vip_videos for select to authenticated
  using ((published_at is not null and published_at <= now()) or public.is_staff());
revoke select on public.vip_videos from authenticated;
grant select (id, slug, title, description, collection, thumbnail_url, duration_seconds, featured, ppv_price_cents, published_at, created_at)
  on public.vip_videos to authenticated;

-- 2. Downloads (videos, eBooks, audio). The file lives in the private "downloads" storage bucket.
create type public.download_kind as enum ('video', 'ebook', 'audio', 'other');
create table public.downloads (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  kind public.download_kind not null default 'ebook',
  cover_url text,
  file_path text,               -- object name inside the "downloads" bucket
  file_size_bytes bigint,
  access public.access_tier not null default 'vip', -- lowest plan that includes it ('free' = any signed-in user)
  price_cents int,              -- optional one-time price to buy it on its own
  adult boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.downloads enable row level security;
create policy "signed-in users browse published downloads" on public.downloads for select to authenticated
  using ((published_at is not null and published_at <= now()) or public.is_staff());
create policy "staff manage downloads" on public.downloads for all to authenticated
  using (public.is_staff()) with check (public.is_staff());
revoke all on public.downloads from anon;
revoke select on public.downloads from authenticated;
grant select (id, slug, title, description, kind, cover_url, file_size_bytes, access, price_cents, adult, published_at, created_at)
  on public.downloads to authenticated;

-- 3. One-time purchases (pay-per-view video or a single download). Written by the payment webhook (service role) only.
create table public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  vip_video_id uuid references public.vip_videos(id) on delete cascade,
  download_id uuid references public.downloads(id) on delete cascade,
  provider text,
  provider_ref text unique,
  amount_cents int,
  currency text not null default 'USD',
  created_at timestamptz not null default now(),
  check (num_nonnulls(vip_video_id, download_id) = 1)
);
create index purchases_user_idx on public.purchases(user_id);
alter table public.purchases enable row level security;
create policy "read own purchases or staff" on public.purchases for select to authenticated
  using (user_id = (select auth.uid()) or public.is_staff());
revoke all on public.purchases from anon;
revoke insert, update, delete on public.purchases from authenticated;

-- 4. Entitlement checks.
create or replace function public.vip_video_source(p_slug text)
returns text language sql stable security definer set search_path = '' as $$
  select v.video_url from public.vip_videos v
  where v.slug = p_slug
    and (public.is_staff() or (
      v.published_at is not null and v.published_at <= now() and (
        public.current_tier() = 'vip'
        or exists (select 1 from public.purchases p where p.user_id = (select auth.uid()) and p.vip_video_id = v.id))));
$$;

create or replace function public.can_download(p_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.downloads d
    where d.id = p_id and (public.is_staff() or (
      d.published_at is not null and d.published_at <= now() and (select auth.uid()) is not null and (
        public.current_tier() >= d.access
        or exists (select 1 from public.purchases p where p.user_id = (select auth.uid()) and p.download_id = d.id)))));
$$;

create or replace function public.download_file_path(p_id uuid)
returns text language sql stable security definer set search_path = '' as $$
  select d.file_path from public.downloads d where d.id = p_id and public.can_download(p_id);
$$;

revoke execute on function public.vip_video_source(text) from public, anon;
revoke execute on function public.can_download(uuid) from public, anon;
revoke execute on function public.download_file_path(uuid) from public, anon;
grant execute on function public.vip_video_source(text) to authenticated;
grant execute on function public.can_download(uuid) to authenticated;
grant execute on function public.download_file_path(uuid) to authenticated;

-- 5. Private bucket; a signed link can only be made for files the user is entitled to.
insert into storage.buckets (id, name, public) values ('downloads', 'downloads', false) on conflict (id) do nothing;
create policy "entitled users read download files" on storage.objects for select to authenticated
  using (bucket_id = 'downloads' and exists (
    select 1 from public.downloads d where d.file_path = name and public.can_download(d.id)));
create policy "staff manage download files" on storage.objects for all to authenticated
  using (bucket_id = 'downloads' and public.is_staff()) with check (bucket_id = 'downloads' and public.is_staff());

-- 6. My List + Continue Watching (each user sees only their own).
create table public.my_list (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  vip_video_id uuid not null references public.vip_videos(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, vip_video_id)
);
create table public.watch_progress (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  vip_video_id uuid not null references public.vip_videos(id) on delete cascade,
  position_seconds int not null default 0 check (position_seconds >= 0),
  duration_seconds int check (duration_seconds is null or duration_seconds > 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, vip_video_id)
);
alter table public.my_list enable row level security;
alter table public.watch_progress enable row level security;
create policy "own list" on public.my_list for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "own progress" on public.watch_progress for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
revoke all on public.my_list from anon;
revoke all on public.watch_progress from anon;
