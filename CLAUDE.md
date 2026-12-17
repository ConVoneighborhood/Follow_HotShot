# Follow Hotshot — Website Build Brief

Client: **Follow Hotshot** (always write his name this way, not "HotShot" or "Hotshot").
Built by: ConVo Neighborhood (CVN). Owner contact: Minister Mcneece.
Source: "Hotshot Platform & Workstation — System Blueprint" (CVN doc).

## What we're building
A platform he owns, like a small Netflix: free vlog/travel/animation/music content up front, a paid Member tier, and an age-verified Adult VIP tier. Plus scheduled live streams, an admin panel, and a metrics dashboard.

Background: his YouTube channels were banned and that content is lost. Nothing on this site should depend on a platform that can ban him.

## Stack (decided)
- Code: GitHub repo; hosting: Vercel
- Domain: Hostinger (domain only; his current site lives on Hostinger and is being rebuilt)
- Auth + database: Supabase (register/login for him, members, and the CVN team)
- Payments: CCBill or Segpay hosted checkout (adult-friendly). Keep the other approved as backup.
- Video: separate video host/CDN for streaming + cold object storage archive (different company) + his home NAS
- Every host (site, video, archive) must allow legal adult content in its acceptable use policy, in writing. Confirm Vercel's and Supabase's policies before the adult section goes live; if they don't allow it, the adult section is served from an adult-friendly host.

## Access tiers
| Tier | Who | Includes |
|---|---|---|
| Free | Anyone | Vlog/travel clips, animation, music, live schedule, email signup |
| Member | Signed-in, paid | Full vlogs and travel series, behind the scenes, no ads |
| Adult VIP | Paid + age-verified 18+ | Adult library, adult live streams, pay-per-view, direct messages |

Plans: monthly, annual, plus one-time pay-per-view purchases. Prices TBD.

## Pages / features
Public (safe for work only — no explicit thumbnails, previews, or homepage images):
- Home, Vlogs, Travel, Animation, Music, Live calendar, Shop (products also go to Instagram @Followhotshots shop tags)
- Branded link page on his domain (replaces Linktree)
- Email signup; pricing/join page
- Legal: Terms, Privacy, Refund & cancellation, DMCA/takedown, abuse/non-consensual content report form, zero-tolerance policy, 18 U.S.C. 2257 notice page

Members:
- Register/login (Supabase), account page, subscription status
- Member library; VIP library (gated by payment + age verification)
- Live player (VIP player for adult segments), live chat, tips, pay-per-view rooms

Admin (him + CVN team):
- Upload videos, set tier, schedule releases and live streams
- Metrics dashboard
- 2257 records area (restricted; custodian of records)

## Payments wiring
- Hosted checkout only — card data never touches our server.
- Webhooks from CCBill/Segpay turn access on/off instantly on payment, renewal, cancellation, chargeback.
- Merchant approval requires the compliance pages to be live first.

## Compliance (adult section cannot launch until all done)
- Third-party age verification (ID or face age estimation) before entering the adult section
- Location check: stricter states/countries get the right verification or are blocked
- ID + signed consent/model release for every performer (including him), consent per video, revocable
- 2257 records with a named custodian of records
- LLC + business bank account
- Adult-industry attorney sign-off before launch

## Live streaming
- Scheduled on site calendar; email + Discord/Telegram alerts 24h and 15 min before
- OBS → site live player; restream service copies safe-for-work segments to Kick/Twitch/Instagram (never YouTube)
- Adult segment only on site VIP player (and adult cam platforms); outside feeds end with a "continue on my site" screen
- Recordings auto-save to archive and become VIP replays

## Tracking + dashboard
- UTM tag on every outbound link, by channel (Instagram, TikTok, X, Reddit, Kick/Twitch, cam platforms, email, Discord/Telegram)
- Dashboard metrics: visitors by channel, free-to-paid conversion, MRR, churn, revenue per subscriber, watch time/completion, live attendance + revenue, email list growth
- Designed for a 10-minute Monday review; later packaged as a "Creator Growth Audit" service for other creators

## Video storage rules (3-2-1)
- Raw files uploaded to archive the same day they're filmed
- Archive and streaming host with different companies
- Versioning + deletion lock on archive
- Naming: `YYYY-MM-DD_type_title` (type = vlog, travel, adult, live)

## Build order
1. **Foundation:** domain, hosts confirmed, repo + Vercel + Supabase, archive set up
2. **Free site live:** brand design, content pages, free tier, email list, link page, UTM tracking. Gate: safe for work + archive working
3. **Paid + adult launch:** member accounts, CCBill/Segpay, age verification, 2257 + policy pages, VIP library. Gate: attorney sign-off + processor approval
4. **Live + dashboard:** live calendar, OBS/restream, VIP live player, metrics dashboard

Start with phase 1–2: the safe-for-work public site with Supabase login.

## Connected services (set up 2026-12-16)
- GitHub repo: ConVoneighborhood/Follow_HotShot (branch: main)
- Vercel project: `follow-hotshot` (team ConVo Neighborhood), linked to this repo — every push to main deploys
- Supabase project: `follow-hotshot` (ref tykqqjghszttkqthacfl, region us-east-2)
- Vercel env vars already set (production, preview, development):
  - NEXT_PUBLIC_SUPABASE_URL=https://tykqqjghszttkqthacfl.supabase.co
  - NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (publishable, client-safe; also in Supabase dashboard → API keys)
- Never commit secret/service-role keys; set them in Vercel env vars only.

## Build status
- 2026-12-16: Phase 1–2 site live on Vercel (Next.js 16, Tailwind 4, Supabase SSR auth). Schema in `supabase/migrations/` (profiles w/ tier+role, email_signups w/ UTM, videos, live_events, products, content_reports; RLS on all).
- Brand assets (Dec 17): all images from the old followhotshot.com (Hostinger/Zyro) are in `public/brand/` (logo, his photos, album/single covers, tees, eBook, booking flyer, tip jar). Real catalog (singles + prices, albums, tees, events, bio photos) in `lib/catalog.ts`; products seeded in Supabase `products`/`product_variants`. Two nude images exist only as pre-blurred files (`uncensored-*-blur.jpg`); never add the originals to `public/`. Business email HotShotForBusiness@gmail.com.
- Brand placeholders: search `TODO(brand)` (lib/site.ts, logo, hero photo). Legal drafts: search `TODO(legal)`; pages show a "draft pending legal review" banner.
- Sign-up `/welcome` (optional): the site is open to the public after the 18+ gate; signing up is optional. `/welcome` has Sign up / Log in (Google, Apple or username/email) in a compact white card over a blurred, moving background: `site.gateVideo` (loop) or `site.gateImages` (cross-fade slideshow), plus "Continue without an account". Signed-out visitors who tap + My List are sent to sign up; `/account` needs login. `site.gateImage` is the home hero shot.
- Watch area `/watch` (website pages under the normal site header, Netflix-style): chip bar (Home, Premium, Downloads, My List, Categories, Search); big featured poster card with Play / + My List; rows: Continue Watching (`watch_progress`, saved by the player every 15s), My List (`my_list`), one row per `vip_videos.collection`, Download Videos & Books. Pages: `/watch`, `/watch/premium` (plans + "Continue to payment" + rows, `?c=` filters a category), `/watch/downloads` (videos/eBooks/music from `downloads` table; files in private Storage bucket `downloads`, served by `/watch/download/[id]` as a 5-minute signed link only if `can_download()`), `/watch/my-list`, `/watch/search`, `/watch/v/[slug]` (player or locked screen with Get Premium / PPV unlock). While tables are empty, marked "Sample" placeholders from `lib/watch-samples.ts` show instead (not playable). Anyone past the 18+ gate can browse titles/posters (keep posters SFW); the video file comes only from RPC `vip_video_source()` (VIP tier, PPV `purchases` row, or staff). Playback/adult downloads also require env `ADULT_SECTION_ENABLED=true` (staff can preview). Payments: `/watch/checkout?plan=…|item=ppv|download&id=…` redirects to the processor's hosted checkout from env `CHECKOUT_URL_VIP_MONTHLY`, `_VIP_ANNUAL`, `_MEMBER_MONTHLY`, `_PPV`, `_DOWNLOAD` (adds `fh_user`, `fh_item`); unset = "opening soon". Webhook that writes `profiles.tier` / `purchases` not built yet (needs processor). 18+ gate at `/age` (cookie `fh_18`, browser-session only) — a click-through, NOT legal age verification.
- Store: `products` (category music/apparel/book/adult_toy; home page has Shop aisles: T-Shirts, Books, Adult Toys, Music) + `product_variants` (eBook = digital, Paperback/Hardcover = physical, each with its own price + buy_url). Checkout/print-on-demand provider not chosen yet; buy_url links out.
- Not built yet: admin panel (add content via Supabase Table Editor for now), payments/webhooks, third-party age verification, live player + dashboard (phase 4).
- Login: "Username or email" + password. `profiles.username` (3–20 a-z0-9_.), set at sign-up. Username→email lookup runs server-side via RPC `email_for_username(username, key)`; key = Vercel sensitive env `USERNAME_LOOKUP_KEY`, only its sha256 stored in `private.server_keys`. Google + Apple buttons always shown; each works automatically once its provider is enabled in Supabase (checked via /auth/v1/settings every 5 min); until then a tap shows "being switched on".
- Owner actions: enable Google provider in Supabase (Auth → Providers) with a Google OAuth client; add the production domain to Supabase Auth → URL configuration.
