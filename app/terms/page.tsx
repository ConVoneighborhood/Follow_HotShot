import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms of Service" };

export default function Page() {
  return (
    <LegalPage title="Terms of Service">
      <p>These terms govern your use of the Follow Hotshot website and memberships (the &ldquo;Service&rdquo;). By creating an account or using the Service you agree to them.</p>
      <h2>Eligibility</h2>
      <p>You must be at least 13 years old to create a free account, and at least 18 (or the age of majority where you live) to buy a membership. Any age-restricted area requires separate age verification and is closed to anyone under 18.</p>
      <h2>Your account</h2>
      <p>Keep your login private. You are responsible for activity on your account. One person per account; sharing is not allowed.</p>
      <h2>Memberships and payments</h2>
      <p>Paid memberships are billed by a third-party payment processor through its hosted checkout. We never see or store your full card number. Subscriptions renew automatically until cancelled. See the <Link href="/refunds">Refund &amp; Cancellation Policy</Link>.</p>
      <h2>Content and license</h2>
      <p>All videos, music, animation and other content belong to Follow Hotshot or its licensors. Your membership gives you a personal, non-transferable license to stream content for private viewing. You may not download, record, re-upload, resell or redistribute any content.</p>
      <h2>Conduct</h2>
      <ul>
        <li>No harassment, hate, threats, spam or impersonation in chat, comments or messages.</li>
        <li>No attempts to bypass paywalls, age gates or security.</li>
        <li>No sharing of anyone&apos;s private information or images without consent.</li>
      </ul>
      <p>We may suspend or close accounts that break these rules. See also the <Link href="/zero-tolerance">Zero-Tolerance Policy</Link>.</p>
      <h2>Disclaimers</h2>
      <p>The Service is provided &ldquo;as is.&rdquo; To the extent allowed by law, we are not liable for indirect or consequential damages, and our total liability is limited to what you paid us in the previous 12 months.</p>
      <h2>Changes</h2>
      <p>We may update these terms. If changes are material, we&apos;ll notify members by email before they take effect.</p>
    </LegalPage>
  );
}
