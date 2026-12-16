import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Refund & Cancellation Policy" };

export default function Page() {
  return (
    <LegalPage title="Refund & Cancellation">
      <h2>Cancelling</h2>
      <p>You can cancel a subscription any time from your account page or through the payment processor&apos;s billing site. You keep access until the end of the period you already paid for, and you won&apos;t be charged again.</p>
      <h2>Refunds</h2>
      <p>Because content is available immediately, subscription payments and pay-per-view purchases are generally non-refundable. We will refund duplicate charges, charges made after a confirmed cancellation, and cases where you couldn&apos;t access what you paid for and we couldn&apos;t fix it.</p>
      <h2>How to ask</h2>
      <p>Contact us within 30 days of the charge with the email on your account and the date and amount. Please contact us before filing a chargeback so we can help quickly.</p>
      <h2>Billing descriptor</h2>
      <p>Charges appear on your statement under our payment processor&apos;s descriptor, which will be shown at checkout.</p>
    </LegalPage>
  );
}
