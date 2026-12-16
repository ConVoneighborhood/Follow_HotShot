import type { Metadata } from "next";
import { AuthShell } from "@/components/forms/ui";
import { PasswordForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = { title: "Change password", robots: { index: false } };

export default function PasswordPage() {
  return (
    <AuthShell title="New password">
      <PasswordForm />
    </AuthShell>
  );
}
