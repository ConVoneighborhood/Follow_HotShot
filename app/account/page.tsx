import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getProfile, getUser } from "@/lib/auth";
import { signOut } from "@/app/actions";
import { DisplayNameForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

const tierLabel = { free: "Free", member: "Member", vip: "VIP" } as const;

export default async function AccountPage() {
  const user = await getUser();
  if (!user) redirect("/login?next=/account");
  const profile = await getProfile();
  const tier = profile?.tier ?? "free";
  const expires = profile?.tier_expires_at ? new Date(profile.tier_expires_at) : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hot">Your account</p>
      <h1 className="display mt-2 text-6xl">Hey, {profile?.display_name || "there"}</h1>

      <section className="mt-10 rounded-3xl border border-line bg-ink-2 p-6 sm:p-8">
        <h2 className="display text-2xl text-mute">Membership</h2>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <span className="display text-4xl">{tierLabel[tier]}</span>
          {expires && <span className="text-sm text-mute">Renews / ends {expires.toLocaleDateString("en-US")}</span>}
        </div>
        {tier === "free" && (
          <p className="mt-3 text-mute">
            Member payments open soon. We&apos;ll email {user.email} when they do. <Link href="/join" className="underline">See what&apos;s included</Link>.
          </p>
        )}
      </section>

      <section className="mt-6 space-y-6 rounded-3xl border border-line bg-ink-2 p-6 sm:p-8">
        <h2 className="display text-2xl text-mute">Profile</h2>
        <p className="text-sm"><span className="text-mute">Email:</span> {user.email}</p>
        <DisplayNameForm current={profile?.display_name ?? ""} />
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/account/password" className="rounded-full border border-line px-5 py-2.5 text-sm hover:border-paper/60">Change password</Link>
          <form action={signOut}>
            <button className="rounded-full border border-line px-5 py-2.5 text-sm hover:border-paper/60">Sign out</button>
          </form>
        </div>
      </section>
    </div>
  );
}
