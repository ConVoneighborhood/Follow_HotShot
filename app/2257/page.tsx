import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "18 U.S.C. 2257 Statement" };

export default function Page() {
  return (
    <LegalPage title="18 U.S.C. 2257 Statement">
      <p>All content currently published on this website is safe-for-work and contains no actual or simulated sexually explicit conduct, as defined in 18 U.S.C. § 2256. It is therefore exempt from the record-keeping requirements of 18 U.S.C. § 2257 and 28 C.F.R. Part 75.</p>
      <p>Before any content subject to those requirements is published, this page will be updated to identify the Custodian of Records and the address where the records are kept, as the law requires.</p>
      {/* TODO(legal/phase 3): name the Custodian of Records, business address, and attorney-approved statement. */}
    </LegalPage>
  );
}
