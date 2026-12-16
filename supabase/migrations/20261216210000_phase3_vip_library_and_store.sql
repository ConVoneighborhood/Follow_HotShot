-- 18+ self-attestation (click-through). age_verified_at stays reserved for third-party verification.
alter table public.profiles add column adult_confirmed_at timestamptz;

-- Hide playable sources of the public videos table: member-tier URLs must not leak to anon.
revoke select on public.videos from anon, authenticated;
grant select (id, slug, title, description, category, tier, thumbnail_url, duration_seconds, published_at, created_at)
  on public.videos to anon, authenticated;

-- VIP (adult) library. Nothing here is readable without VIP tier (or staff).
create table public.vip_videos (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  collection text not null default 'New',
  thumbnail_url text,
  video_url text,
  duration_seconds int,
  featured boolean not null default false,
  ppv_price_cents int,
  published_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.vip_videos enable row level security;
create policy "vip members read published vip videos" on public.vip_videos for select to authenticated
  using ((published_at is not null and published_at <= now() and public.current_tier() = 'vip') or public.is_staff());
create policy "staff manage vip videos" on public.vip_videos for all to authenticated
  using (public.is_staff()) with check (public.is_staff());
revoke all on public.vip_videos from anon;

-- Store: categories + variants (e.g. eBook / Paperback / Hardcover, or shirt sizes)
create type public.product_category as enum ('music', 'apparel', 'book', 'other');
alter table public.products add column slug text unique;
alter table public.products add column category public.product_category not null default 'other';

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  label text not null,
  kind text not null default 'physical' check (kind in ('digital', 'physical')),
  price_cents int,
  buy_url text,
  sku text,
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index product_variants_product_id_idx on public.product_variants(product_id);
alter table public.product_variants enable row level security;
create policy "anyone reads active variants" on public.product_variants for select to anon, authenticated using (active);
create policy "staff manage variants" on public.product_variants for all to authenticated
  using (public.is_staff()) with check (public.is_staff());
