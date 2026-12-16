# Follow Hotshot

Official site for Follow Hotshot. Built by ConVo Neighborhood. See `CLAUDE.md` for the full brief.

**Stack:** Next.js 16 (App Router) · Tailwind CSS 4 · Supabase (auth + Postgres) · Vercel (push to `main` deploys)

## Run locally

```bash
cp .env.example .env.local   # fill in the publishable key
npm install
npm run dev
```

## Where things live

| What | Where |
|---|---|
| Brand name, tagline, socials, prices | `lib/site.ts` (search `TODO(brand)`) |
| Colors + fonts | `app/globals.css` (`@theme`) and `app/layout.tsx` |
| Logo | `components/logo.tsx` |
| Legal text | `app/{terms,privacy,refunds,dmca,zero-tolerance,2257}/page.tsx` (search `TODO(legal)`) |
| Server actions (signup, login, email list, reports) | `app/actions.ts` |
| Database schema | `supabase/migrations/` |

## Adding content (until the admin panel exists)

Insert rows in Supabase → Table Editor:
- `videos`: `slug`, `title`, `category` (vlog/travel/animation/music/…), `tier` (free/member), `thumbnail_url`, `video_url`, `published_at` (set it to publish)
- `live_events`: `title`, `starts_at`, `platforms`
- `products`: `name`, `slug`, `category` (book/apparel/music), `image_url`
- `product_variants`: one row per format, e.g. `eBook` (kind `digital`), `Paperback` / `Hardcover` (kind `physical`), each with `price_cents` and `buy_url`
- `vip_videos` (subscriber library): `slug`, `title`, `collection` (row name), `thumbnail_url`, `video_url` (MP4 or HLS .m3u8 from the video host), `featured`, `published_at`

To make someone staff: set `profiles.role` to `admin` or `team`.

The subscriber library (`/watch`) is behind an 18+ disclaimer, login and VIP tier, and stays closed until `ADULT_SECTION_ENABLED=true` is set in Vercel. Don't set it until age verification, 2257 records, attorney sign-off and processor approval are done (see CLAUDE.md).
