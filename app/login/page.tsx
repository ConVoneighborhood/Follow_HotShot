import type { Metadata } from "next";
import { AuthShell } from "@/components/forms/ui";
import { LoginForm } from "@/components/forms/auth-forms";
import { GoogleButton, OrDivider } from "@/components/forms/google-button";

export const metadata: Metadata = { title: "Login", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return (
    <AuthShell title="Login" subtitle="Welcome back. Login with Google or your email and password.">
      <GoogleButton next={next} />
      <OrDivider />
      <LoginForm next={next} error={error === "link" ? "That link has expired or was already used. Login or request a new one." : undefined} />
    </AuthShell>
  );
}
