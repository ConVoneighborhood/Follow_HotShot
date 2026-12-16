import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Zero-Tolerance Policy" };

export default function Page() {
  return (
    <LegalPage title="Zero-Tolerance Policy">
      <p>Follow Hotshot has zero tolerance for the following. Any content, account or message involving them is removed immediately, the account is banned, and the matter is reported to the authorities where required.</p>
      <ul>
        <li>Any content involving minors in a sexual context, or any sexualization of minors. These are reported to the National Center for Missing &amp; Exploited Children (NCMEC).</li>
        <li>Non-consensual content of any kind, including intimate images shared without consent, hidden-camera content or deepfakes.</li>
        <li>Content showing anyone who has not given documented, revocable consent to appear.</li>
        <li>Human trafficking, coercion or exploitation.</li>
        <li>Threats, doxxing or targeted harassment.</li>
      </ul>
      <h2>Consent</h2>
      <p>Every person who appears in content on this site has verified their identity and age and given written consent for that specific content. Anyone who appears may withdraw consent, and the content will be taken down.</p>
      <h2>Report it</h2>
      <p>Use the <Link href="/report">report form</Link>. You don&apos;t need an account. Reports of non-consensual or underage content are reviewed first, and the content is disabled while we review it.</p>
    </LegalPage>
  );
}
