"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/auth";

const UUID = /^[0-9a-f-]{36}$/i;

/** Add or remove a video from My List. Returns the new state. */
export async function toggleMyList(videoId: string, add: boolean): Promise<boolean> {
  const user = await getUser();
  if (!user || !UUID.test(videoId)) return !add;
  const supabase = await createClient();
  const { error } = add
    ? await supabase.from("my_list").upsert({ user_id: user.id, vip_video_id: videoId })
    : await supabase.from("my_list").delete().eq("user_id", user.id).eq("vip_video_id", videoId);
  if (error) return !add;
  revalidatePath("/watch", "layout");
  return add;
}

/** Remember where they stopped, for Continue Watching. */
export async function saveProgress(videoId: string, position: number, duration: number) {
  const user = await getUser();
  if (!user || !UUID.test(videoId) || !Number.isFinite(position)) return;
  const supabase = await createClient();
  await supabase.from("watch_progress").upsert({
    user_id: user.id,
    vip_video_id: videoId,
    position_seconds: Math.max(0, Math.floor(position)),
    duration_seconds: Number.isFinite(duration) && duration > 0 ? Math.floor(duration) : null,
    updated_at: new Date().toISOString(),
  });
}
