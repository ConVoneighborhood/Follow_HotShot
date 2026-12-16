import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <LegalPage title="Privacy Policy">
      <h2>What we collect</h2>
      <ul>
        <li><strong>Account info:</strong> email, display name and password (stored hashed by our authentication provider).</li>
        <li><strong>Email list:</strong> your email and which page or link you signed up from.</li>
        <li><strong>Membership status:</strong> your plan and renewal dates, sent to us by our payment processor. We never receive your full card number.</li>
        <li><strong>Usage:</strong> pages viewed, videos watched and the link that brought you here (e.g. a UTM tag), used to understand what people enjoy.</li>
      </ul>
      <h2>How we use it</h2>
      <p>To run your account, deliver content, send the emails you asked for (new drops, live alerts), process memberships, prevent fraud and improve the site. We do not sell your personal information.</p>
      <h2>Who we share it with</h2>
      <p>Only service providers that help run the site (hosting, database/authentication, email delivery, payment processing, video streaming), under contracts that limit their use of your data, and authorities where the law requires it.</p>
      <h2>Your choices</h2>
      <ul>
        <li>Unsubscribe from emails using the link in any email.</li>
        <li>Update your name and password from your account page.</li>
        <li>Ask us to access, correct or delete your data at any time.</li>
      </ul>
      <h2>Cookies</h2>
      <p>We use essential cookies to keep you signed in, and a first-party cookie to remember which link brought you here for up to 30 days.</p>
      <h2>Retention</h2>
      <p>We keep account data while your account is open, and billing records as long as the law requires.</p>
    </LegalPage>
  );
}
