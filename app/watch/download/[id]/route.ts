import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/auth";
import { adultSectionOpen } from "@/lib/adult";

const UUID = /^[0-9a-f-]{36}$/i;

/** Hands an entitled user a short-lived link to the file. The database decides who is entitled. */
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const back = NextResponse.redirect(new URL("/watch/downloads", request.nextUrl));
  if (!UUID.test(id)) return back;
  const profile = await getProfile();
  if (!profile) return NextResponse.redirect(new URL("/welcome?mode=login&next=/watch/downloads", request.nextUrl));

  const supabase = await createClient();
  const { data: item } = await supabase.from("downloads").select("adult").eq("id", id).maybeSingle();
  const staff = profile.role === "admin" || profile.role === "team";
  if (!item || (item.adult && !staff && !adultSectionOpen())) return back;

  const { data: path } = await supabase.rpc("download_file_path", { p_id: id });
  if (!path) return NextResponse.redirect(new URL("/watch/premium#plans", request.nextUrl));
  const { data: signed } = await supabase.storage.from("downloads").createSignedUrl(path as string, 60 * 5, { download: true });
  if (!signed?.signedUrl) return back;
  return NextResponse.redirect(signed.signedUrl);
}
