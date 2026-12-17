import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_KEY, SUPABASE_URL, supabaseConfigured } from "./env";
import { ADULT_COOKIE } from "@/lib/adult";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;

// Reachable before the 18+ question.
const AGE_EXEMPT = ["/age", "/auth", "/report", "/robots.txt", "/sitemap.xml"];
// Reachable without an account: the sign-up wall itself, password reset, and the legal pages
// (payment processors and the sign-up checkbox need these public).
const LOGIN_EXEMPT = [
  ...AGE_EXEMPT, "/welcome", "/login", "/signup", "/forgot-password",
  "/terms", "/privacy", "/refunds", "/dmca", "/zero-tolerance", "/2257",
];

const matches = (path: string, list: string[]) => list.some((p) => path === p || path.startsWith(p + "/"));

export async function updateSession(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const here = path + request.nextUrl.search;
  let response = NextResponse.next({ request });

  const redirectTo = (pathname: string, next?: string) => {
    const url = request.nextUrl.clone();
    url.pathname = pathname;
    url.search = next ? `?next=${encodeURIComponent(next)}` : "";
    const r = NextResponse.redirect(url);
    response.cookies.getAll().forEach((c) => r.cookies.set(c)); // keep refreshed session cookies
    return r;
  };

  let signedIn = false;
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
    signedIn = Boolean(data?.claims);
  }

  let result: NextResponse = response;
  // 1. "Are you 18 or older?" comes first, on every page.
  if (!matches(path, AGE_EXEMPT) && request.cookies.get(ADULT_COOKIE)?.value !== "1") {
    result = redirectTo("/age", here);
  }
  // 2. Then sign up or log in before seeing the site.
  else if (supabaseConfigured && !signedIn && !matches(path, LOGIN_EXEMPT)) {
    result = redirectTo("/welcome", here);
  }
  // Already signed in: skip the wall.
  else if (signedIn && (path === "/welcome" || path === "/login" || path === "/signup")) {
    const next = request.nextUrl.searchParams.get("next");
    result = redirectTo(next && next.startsWith("/") && !next.startsWith("//") ? next.split("?")[0] : "/");
  }

  // Remember where a visitor came from (first touch), even when they're sent to the gates first.
  const params = request.nextUrl.searchParams;
  if (params.get("utm_source") && !request.cookies.get("fh_utm")) {
    const utm = Object.fromEntries(UTM_KEYS.map((k) => [k, params.get(k) ?? ""]));
    result.cookies.set("fh_utm", JSON.stringify(utm), { maxAge: 60 * 60 * 24 * 30, path: "/", sameSite: "lax" });
  }
  return result;
}
