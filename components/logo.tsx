import Link from "next/link";

/** Text wordmark. TODO(brand): swap for the real logo file in /public when it arrives. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`display text-2xl tracking-wide leading-none ${className}`} aria-label="Follow Hotshot home">
      Follow <span className="text-hot">Hotshot</span>
    </Link>
  );
}
