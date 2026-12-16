import type { Metadata } from "next";
import { AuthShell } from "@/components/forms/ui";
import { ForgotForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = { title: "Reset password", robots: { index: false } };

export default function ForgotPage() {
  return (
    <AuthShell title="Reset password">
      <ForgotForm />
    </AuthShell>
  );
}
