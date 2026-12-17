import Link from "next/link";
import type { VipVideo } from "@/lib/vip";
import { duration, Lock, posterBg } from "./poster";
import { MyListButton } from "./my-list-button";

/** The big featured card at the top of the page, like a streaming app's home. */
export function Hero({ v, playable, inList, badge, signedIn = true }: { v: VipVideo; playable: boolean; inList: boolean; badge?: string; signedIn?: boolean }) {
  const playHref = v.sample ? "/watch/premium" : playable ? `/watch/v/${v.slug}?play=1` : `/watch/v/${v.slug}`;
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6">
      <div
        className="relative overflow-hidden rounded-2xl border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
        style={{ background: posterBg(v.id) }}
      >
        <div className="relative aspect-[3/4] sm:aspect-[16/8] lg:aspect-[16/7]">
          {v.thumbnail_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={v.thumbnail_url} alt="" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <>
              <div className="absolute inset-0 grain" aria-hidden />
              <div className="absolute inset-0" aria-hidden style={{ background: "radial-gradient(60% 50% at 70% 35%, rgba(255,90,31,0.35), transparent 70%)" }} />
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10 sm:bg-gradient-to-r sm:from-black/90 sm:via-black/40 sm:to-transparent" />
          <span className="display absolute left-4 top-3 text-4xl text-hot drop-shadow sm:left-6 sm:top-5 sm:text-5xl">FH</span>

          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center p-5 text-center sm:max-w-xl sm:items-start sm:p-10 sm:text-left">
            <h1 className="display text-5xl leading-[0.9] sm:text-7xl">{v.title}</h1>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold sm:justify-start">
              {badge && <span className="rounded bg-hot px-1.5 py-0.5 text-xs font-bold uppercase text-ink">{badge}</span>}
              <span className="text-paper/90">{v.collection}</span>
              {duration(v.duration_seconds) && <span className="text-paper/60">· {duration(v.duration_seconds)}</span>}
            </div>
            {v.description && <p className="mt-3 hidden max-w-md text-paper/85 sm:block">{v.description}</p>}
            <div className="mt-5 grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto">
              <Link href={playHref} className="flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-white px-3 py-3 text-base font-bold text-black hover:bg-white/85 sm:px-7 sm:text-lg">
                {playable ? (
                  <><svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden><path d="M7 4v16l13-8z" /></svg> Play</>
                ) : (
                  <><Lock className="h-5 w-5" /> {v.ppv_price_cents ? "Unlock" : "Get Premium"}</>
                )}
              </Link>
              <MyListButton videoId={v.id} inList={inList} disabled={v.sample && signedIn} signedIn={signedIn} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
