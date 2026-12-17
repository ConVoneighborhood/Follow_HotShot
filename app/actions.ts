"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/env";

export type FormState = { ok: boolean; message: string } | null;

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const notReady: FormState = { ok: false, message: "Sign-up isn't connected yet. Please try again soon." };

function safeNext(next: unknown) {
  const n = typeof next === "string" ? next : "";
  return n.startsWith("/") && !n.startsWith("//") ? n : "/account";
}

async function siteOrigin() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "https";
  return `${proto}://${host}`;
}

export async function subscribe(_prev: FormState, form: FormData): Promise<FormState> {
  if (!supabaseConfigured) return notReady;
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) return { ok: false, message: "Enter a valid email address." };

  let utm: Record<string, string> = {};
  try {
    utm = JSON.parse((await cookies()).get("fh_utm")?.value ?? "{}");
  } catch {}

  const supabase = await createClient();
  const { error } = await supabase.from("email_signups").insert({
    email,
    source: String(form.get("source") ?? "").slice(0, 40) || null,
    utm_source: utm.utm_source?.slice(0, 80) || null,
    utm_medium: utm.utm_medium?.slice(0, 80) || null,
    utm_campaign: utm.utm_campaign?.slice(0, 80) || null,
  });
  // 23505 = already on the list; treat as success so we don't reveal who's subscribed.
  if (error && error.code !== "23505") {
    console.error("subscribe", error.message);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
  return { ok: true, message: "You're on the list. Watch your inbox for new drops and live alerts." };
}

const USERNAME_RE = /^[a-z0-9_.]{3,20}$/;
const LOOKUP_KEY = process.env.USERNAME_LOOKUP_KEY ?? "";

export async function signIn(_prev: FormState, form: FormData): Promise<FormState> {
  if (!supabaseConfigured) return notReady;
  const supabase = await createClient();
  const login = String(form.get("login") ?? form.get("email") ?? "").trim();
  const wrong = { ok: false, message: "That username/email and password don't match. Forgot your password? Use the link below." } as const;

  // Username or email: usernames are looked up server-side (the lookup needs the server-only key).
  let email = login;
  if (!login.includes("@")) {
    if (!LOOKUP_KEY) return { ok: false, message: "Username login isn't switched on yet. Use your email for now." };
    const { data } = await supabase.rpc("email_for_username", { p_username: login.toLowerCase(), p_key: LOOKUP_KEY });
    if (!data) return wrong;
    email = data as string;
  }
  const { error } = await supabase.auth.signInWithPassword({ email, password: String(form.get("password") ?? "") });
  if (error) {
    if (error.code === "email_not_confirmed")
      return { ok: false, message: "This account hasn't been confirmed yet. Contact support and we'll switch it on." };
    return wrong;
  }
  redirect(safeNext(form.get("next")));
}

export async function signUp(_prev: FormState, form: FormData): Promise<FormState> {
  if (!supabaseConfigured) return notReady;
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const displayName = String(form.get("display_name") ?? "").trim().slice(0, 40);
  const usernameRaw = form.get("username");
  const username = String(usernameRaw ?? "").trim().toLowerCase();
  if (usernameRaw !== null && !USERNAME_RE.test(username))
    return { ok: false, message: "Usernames are 3–20 characters: letters, numbers, dots or underscores." };
  if (!EMAIL_RE.test(email)) return { ok: false, message: "Enter a valid email address." };
  if (password.length < 8) return { ok: false, message: "Use at least 8 characters for your password." };
  if (form.get("terms") !== "on") return { ok: false, message: "Please accept the Terms and Privacy Policy." };

  const supabase = await createClient();
  if (username && LOOKUP_KEY) {
    const { data: taken } = await supabase.rpc("username_taken", { p_username: username, p_key: LOOKUP_KEY });
    if (taken) return { ok: false, message: `@${username} is taken. Try another username.` };
  }
  const meta: Record<string, string> = {};
  if (displayName) meta.display_name = displayName;
  if (username) meta.username = username;
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: Object.keys(meta).length ? meta : undefined,
      emailRedirectTo: `${await siteOrigin()}/auth/confirm?next=${encodeURIComponent(safeNext(form.get("next")))}`,
    },
  });
  if (error) {
    if (error.code === "user_already_exists") return { ok: false, message: "That email already has an account. Tap Log in above." };
    return { ok: false, message: error.message };
  }
  if (data.session) redirect(safeNext(form.get("next")));
  // Supabase hides existing accounts by returning a user with no identities.
  if (data.user && data.user.identities?.length === 0)
    return { ok: false, message: "That email already has an account. Tap Log in above." };
  return { ok: true, message: `Check ${email} for a link to confirm your account.` };
}

export async function requestPasswordReset(_prev: FormState, form: FormData): Promise<FormState> {
  if (!supabaseConfigured) return notReady;
  const email = String(form.get("email") ?? "").trim();
  if (!EMAIL_RE.test(email)) return { ok: false, message: "Enter a valid email address." };
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await siteOrigin()}/auth/confirm?next=/account/password`,
  });
  return { ok: true, message: "If that email has an account, a reset link is on its way." };
}

export async function updatePassword(_prev: FormState, form: FormData): Promise<FormState> {
  if (!supabaseConfigured) return notReady;
  const password = String(form.get("password") ?? "");
  if (password.length < 8) return { ok: false, message: "Use at least 8 characters." };
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { ok: false, message: error.message };
  return { ok: true, message: "Password updated." };
}

export async function updateDisplayName(_prev: FormState, form: FormData): Promise<FormState> {
  if (!supabaseConfigured) return notReady;
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { ok: false, message: "Please sign in again." };
  const name = String(form.get("display_name") ?? "").trim().slice(0, 40);
  const { error } = await supabase.from("profiles").update({ display_name: name || null }).eq("id", data.user.id);
  if (error) return { ok: false, message: "Couldn't save. Try again." };
  return { ok: true, message: "Saved." };
}

export async function signOut() {
  if (supabaseConfigured) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/");
}

export async function reportContent(_prev: FormState, form: FormData): Promise<FormState> {
  if (!supabaseConfigured) return notReady;
  const type = String(form.get("report_type") ?? "");
  const details = String(form.get("details") ?? "").trim();
  if (!["non_consensual", "underage", "copyright", "other"].includes(type)) return { ok: false, message: "Choose a report type." };
  if (details.length < 10) return { ok: false, message: "Please tell us a bit more (at least 10 characters)." };
  const contact = String(form.get("contact_email") ?? "").trim();
  const supabase = await createClient();
  const { error } = await supabase.from("content_reports").insert({
    report_type: type,
    content_url: String(form.get("content_url") ?? "").trim().slice(0, 500) || null,
    details: details.slice(0, 5000),
    contact_email: EMAIL_RE.test(contact) ? contact : null,
  });
  if (error) {
    console.error("reportContent", error.message);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
  return { ok: true, message: "Report received. Reports of non-consensual or underage content are reviewed first and the content is taken down while we review it." };
}
