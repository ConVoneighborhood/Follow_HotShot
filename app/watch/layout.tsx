import type { Metadata } from "next";
import { RTA_LABEL } from "@/lib/adult";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  other: { rating: RTA_LABEL },
};

export default function WatchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
