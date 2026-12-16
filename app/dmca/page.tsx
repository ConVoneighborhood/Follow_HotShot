import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "DMCA / Takedown" };

export default function Page() {
  return (
    <LegalPage title="DMCA & Takedown">
      <p>We respect intellectual property rights and respond to valid notices under the Digital Millennium Copyright Act (17 U.S.C. § 512).</p>
      <h2>Filing a notice</h2>
      <p>Send a notice through the <Link href="/report">report form</Link> (choose &ldquo;Copyright&rdquo;) that includes:</p>
      <ul>
        <li>Identification of the copyrighted work you claim is infringed.</li>
        <li>The URL of the material on this site.</li>
        <li>Your name, address, phone number and email.</li>
        <li>A statement that you have a good-faith belief the use is not authorized by the owner, its agent or the law.</li>
        <li>A statement, under penalty of perjury, that the information is accurate and you are the owner or authorized to act for the owner.</li>
        <li>Your physical or electronic signature.</li>
      </ul>
      <h2>Counter-notice</h2>
      <p>If your material was removed by mistake, you may send a counter-notice with the information required by 17 U.S.C. § 512(g)(3).</p>
      <h2>Designated agent</h2>
      {/* TODO(legal): register a DMCA agent with the U.S. Copyright Office and list it here. */}
      <p>Designated agent details will be listed here once registered with the U.S. Copyright Office.</p>
      <h2>Repeat infringers</h2>
      <p>Accounts of repeat infringers will be terminated.</p>
      <h2>Your own content stolen elsewhere</h2>
      <p>Follow Hotshot content is original. If you see it re-uploaded elsewhere, please let us know through the <Link href="/report">report form</Link>.</p>
    </LegalPage>
  );
}
