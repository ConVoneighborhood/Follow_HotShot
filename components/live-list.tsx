import type { LiveEvent } from "@/lib/content";

const fmtDay = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "America/New_York" });
const fmtTime = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York", timeZoneName: "short" });

export function LiveList({ events }: { events: LiveEvent[] }) {
  if (events.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line p-8 text-mute">
        No streams on the calendar yet. Sign up below and you&apos;ll get an email 24 hours and 15 minutes before the next one.
      </div>
    );
  }
  const now = Date.now();
  return (
    <ol className="divide-y divide-line rounded-2xl border border-line bg-ink-2">
      {events.map((e) => {
        const start = new Date(e.starts_at);
        const end = e.ends_at ? new Date(e.ends_at) : new Date(start.getTime() + 2 * 3600_000);
        const live = start.getTime() <= now && now < end.getTime();
        return (
          <li key={e.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:gap-6">
            <div className="w-36 shrink-0">
              <div className="display text-2xl">{fmtDay.format(start)}</div>
              <div className="text-sm text-mute">{fmtTime.format(start)}</div>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">
                {live && <span className="mr-2 inline-flex items-center gap-1 rounded-full bg-hot px-2 py-0.5 text-xs font-bold uppercase text-ink"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink" />Live</span>}
                {e.title}
              </h3>
              {e.description && <p className="mt-1 text-sm text-mute">{e.description}</p>}
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              {e.tier === "member" && <span className="rounded-full bg-gold px-2.5 py-1 font-bold uppercase text-ink">Members</span>}
              {e.platforms.map((p) => (
                <span key={p} className="rounded-full border border-line px-2.5 py-1 text-mute">{p}</span>
              ))}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
