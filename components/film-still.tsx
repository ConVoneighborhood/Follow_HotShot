import { site } from "@/lib/site";

/**
 * The "movie shot" background. Uses site.gateImage when set; until then a cinematic placeholder.
 * blurred=true for the sign-up wall, false once signed in.
 */
export function FilmStill({ blurred, fixed = false }: { blurred: boolean; fixed?: boolean }) {
  return (
    <div className={`${fixed ? "fixed" : "absolute"} inset-0 overflow-hidden bg-ink`} aria-hidden>
      {site.gateImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={site.gateImage}
          alt=""
          className={`h-full w-full object-cover transition-[filter] duration-700 ${blurred ? "scale-110 blur-2xl brightness-75" : ""}`}
        />
      ) : (
        <div className={`h-full w-full ${blurred ? "scale-110 blur-2xl" : ""}`}>
          <div
            className="h-full w-full"
            style={{
              background:
                "radial-gradient(28% 55% at 30% 55%, #d9895a 0%, transparent 70%), radial-gradient(24% 50% at 52% 50%, #f0b48a 0%, transparent 70%), radial-gradient(26% 55% at 72% 58%, #b8673f 0%, transparent 70%), radial-gradient(60% 40% at 50% 100%, #3a1d12 0%, transparent 80%), linear-gradient(160deg, #2a1610 0%, #120b08 60%, #0c0b0a 100%)",
            }}
          />
        </div>
      )}
      {/* letterbox bars + grain = "movie shot" */}
      <div className="absolute inset-x-0 top-0 h-[8vh] bg-black/80" />
      <div className="absolute inset-x-0 bottom-0 h-[8vh] bg-black/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />
    </div>
  );
}
