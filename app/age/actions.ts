"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADULT_COOKIE, ADULT_COOKIE_MAX_AGE } from "@/lib/adult";
import { createClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/env";

export async function confirmAdult(form: FormData) {
  const jar = await cookies();
  jar.set(ADULT_COOKIE, "1", { maxAge: ADULT_COOKIE_MAX_AGE, path: "/", sameSite: "lax", httpOnly: true, secure: true });

  // Keep a record on the account too, when signed in.
  if (supabaseConfigured) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      await supabase.from("profiles").update({ adult_confirmed_at: new Date().toISOString() }).eq("id", data.user.id);
    }
  }
  const next = String(form.get("next") ?? "/");
  redirect(next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/age") ? next : "/");
}
