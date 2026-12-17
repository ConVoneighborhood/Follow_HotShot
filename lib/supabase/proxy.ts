import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_KEY, SUPABASE_URL, supabaseConfigured } from "./env";
import { ADULT_COOKIE } from "@/lib/adult";

const PROTECTED = ["/account"];
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;

export async function updateSession(request: NextRequest) {
  // The 18+ question is the first thing anyone sees, on every page.
  const p = request.nextUrl.pathname;
  const exempt = p === "/age" || p.startsWith("/auth/") || p === "/report" || p === "/robots.txt" || p === "/sitemap.xml";
  if (!exempt && request.cookies.get(ADULT_COOKIE)?.value !== "1") {
    const url = request.nextUrl.clone();
    url.pathname = "/age";
    url.search = `?next=${encodeURIComponent(p + request.nextUrl.search)}`;
    return NextResponse.redirect(url);
  }

  let response = NextResponse.next({ request });

  if (supabaseConfigured) {
    const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    });

    const { data } = await supabase.auth.getClaims();
    const path = request.nextUrl.pathname;
    if (!data?.claims && PROTECTED.some((p) => path === p || path.startsWith(p + "/"))) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.search = `?next=${encodeURIComponent(path)}`;
      return NextResponse.redirect(url);
    }
  }

  // Remember where a visitor came from (first touch) so signups can be credited to a channel.
  const params = request.nextUrl.searchParams;
  if (params.get("utm_source") && !request.cookies.get("fh_utm")) {
    const utm = Object.fromEntries(UTM_KEYS.map((k) => [k, params.get(k) ?? ""]));
    response.cookies.set("fh_utm", JSON.stringify(utm), {
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
      sameSite: "lax",
    });
  }

  return response;
}
