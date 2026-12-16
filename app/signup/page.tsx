import type { Metadata } from "next";
import { AuthShell } from "@/components/forms/ui";
import { SignupForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = { title: "Create account", robots: { index: false } };

export default function SignupPage() {
  return (
    <AuthShell title="Create account">
      <SignupForm />
    </AuthShell>
  );
}
