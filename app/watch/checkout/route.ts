import { NextResponse, type NextRequest } from "next/server";
import { getUser } from "@/lib/auth";
import { checkoutEnv, plans } from "@/lib/payments";

const UUID = /^[0-9a-f-]{36}$/i;

/**
 * Sends the buyer to the processor's hosted checkout (CCBill / Segpay), tagged with their account id so the
 * payment webhook can switch access on. Until a checkout link is configured, returns to the plans with a notice.
 */
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const back = (q: string) => NextResponse.redirect(new URL(`/watch/premium?${q}#plans`, url));
  const user = await getUser();
  if (!user) return NextResponse.redirect(new URL(`/welcome?mode=login&next=${encodeURIComponent("/watch/premium")}`, url));

  const plan = url.searchParams.get("plan");
  const item = url.searchParams.get("item");
  const id = url.searchParams.get("id") ?? "";
  let envName: string | undefined;
  if (plan && plans.some((p) => p.key === plan)) envName = checkoutEnv[plan as keyof typeof checkoutEnv];
  else if ((item === "ppv" || item === "download") && UUID.test(id)) envName = checkoutEnv[item];
  if (!envName) return back("");

  const base = process.env[envName];
  if (!base) return back(`soon=${plan ?? item}`);
  const dest = new URL(base);
  dest.searchParams.set("fh_user", user.id);
  if (item) dest.searchParams.set("fh_item", `${item}:${id}`);
  return NextResponse.redirect(dest);
}
