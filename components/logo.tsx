import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`} aria-label="Follow Hotshot home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={site.logo} alt="" width={40} height={44} className="h-9 w-auto sm:h-10" />
      <span className="display whitespace-nowrap text-xl leading-none tracking-wide sm:text-2xl">
        Follow <span className="text-hot">Hotshot</span>
      </span>
    </Link>
  );
}
