import { redirect } from "next/navigation";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next } = await searchParams;
  redirect(`/welcome?mode=login${next ? `&next=${encodeURIComponent(next)}` : ""}`);
}
