import { site } from "@/lib/site";

/**
 * Payment plans. Checkout is hosted by the processor (CCBill or Segpay), so card details never touch this site.
 * Each plan's hosted-checkout link goes in a Vercel env var; until it's set, the button says "opening soon".
 */
export type PlanKey = "vip_monthly" | "vip_annual" | "member_monthly";

export const plans: { key: PlanKey; name: string; price: number | null; per: string; blurb: string; perks: string[]; highlight?: boolean }[] = [
  {
    key: "vip_monthly",
    name: "Premium Monthly",
    price: site.prices.vipMonthly,
    per: "/month",
    blurb: "Everything, cancel any time.",
    perks: ["Every premium video, uncut", "New drops added regularly", "Downloads included", "Subscriber-only live shows"],
    highlight: true,
  },
  {
    key: "vip_annual",
    name: "Premium Annual",
    price: site.prices.vipAnnual,
    per: "/year",
    blurb: "Best value. Pay once a year.",
    perks: ["Everything in Premium Monthly", "One payment a year", "Downloads included"],
  },
  {
    key: "member_monthly",
    name: "Member",
    price: site.prices.memberMonthly,
    per: "/month",
    blurb: "Full vlogs and travel. No adult content.",
    perks: ["Full vlogs & travel series", "Behind the scenes", "Member eBooks & music downloads", "No ads"],
  },
];

/** Env var holding each plan's hosted-checkout link (read on the server only). */
export const checkoutEnv: Record<PlanKey | "ppv" | "download", string> = {
  vip_monthly: "CHECKOUT_URL_VIP_MONTHLY",
  vip_annual: "CHECKOUT_URL_VIP_ANNUAL",
  member_monthly: "CHECKOUT_URL_MEMBER_MONTHLY",
  ppv: "CHECKOUT_URL_PPV",
  download: "CHECKOUT_URL_DOWNLOAD",
};
