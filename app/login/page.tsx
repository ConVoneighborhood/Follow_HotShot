import type { Metadata } from "next";
import { AuthShell } from "@/components/forms/ui";
import { LoginForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return (
    <AuthShell title="Sign in">
      <LoginForm next={next} error={error === "link" ? "That link has expired or was already used. Sign in or request a new one." : undefined} />
    </AuthShell>
  );
}
