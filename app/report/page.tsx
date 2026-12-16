import type { Metadata } from "next";
import { ReportForm } from "@/components/forms/report-form";

export const metadata: Metadata = { title: "Report content" };

export default function Page() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hot">Trust &amp; safety</p>
      <h1 className="display mt-2 text-5xl sm:text-6xl">Report content</h1>
      <p className="mt-4 text-mute">
        Report non-consensual content, anyone who may be under 18, copyright infringement or anything else that breaks our rules. No account needed.
        Non-consensual and underage reports are handled first, and the content is disabled while we review it.
      </p>
      <div className="mt-8 rounded-3xl border border-line bg-ink-2 p-6 sm:p-8">
        <ReportForm />
      </div>
      <p className="mt-6 text-sm text-mute">
        If someone is in immediate danger, call 911 or your local emergency number. Child sexual exploitation can also be reported to NCMEC at{" "}
        <a href="https://report.cybertip.org" target="_blank" rel="noopener noreferrer" className="underline">report.cybertip.org</a>.
      </p>
    </div>
  );
}
