import type { Metadata } from "next";
import { AuthShell } from "@/components/forms/ui";
import { SignupForm } from "@/components/forms/auth-forms";
import { GoogleButton, OrDivider } from "@/components/forms/google-button";

export const metadata: Metadata = { title: "Register", robots: { index: false } };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <AuthShell title="Register" subtitle="Create your free account with Google or your email.">
      <GoogleButton next={next} label="Register with Google" />
      <OrDivider />
      <SignupForm next={next} />
    </AuthShell>
  );
}
