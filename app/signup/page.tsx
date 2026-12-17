import { redirect } from "next/navigation";

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  redirect(`/welcome?mode=signup${next ? `&next=${encodeURIComponent(next)}` : ""}`);
}
