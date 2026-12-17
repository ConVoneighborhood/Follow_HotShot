"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useTransition } from "react";
import { toggleMyList } from "@/app/watch/actions";

export function MyListButton({ videoId, inList, disabled, signedIn = true, className = "" }: { videoId: string; inList: boolean; disabled?: boolean; signedIn?: boolean; className?: string }) {
  const [on, setOn] = useState(inList);
  const [pending, start] = useTransition();
  const path = usePathname();
  const cls = `flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-white/20 px-3 py-3 text-base font-semibold backdrop-blur hover:bg-white/30 disabled:opacity-60 sm:px-5 sm:text-lg ${className}`;
  if (!signedIn) {
    // Saving a list needs an account: send visitors to sign up, then back here.
    return (
      <Link href={`/welcome?mode=signup&next=${encodeURIComponent(path)}`} className={cls}>
        <span aria-hidden className="text-2xl leading-none">+</span> My List
      </Link>
    );
  }
  return (
    <button
      type="button"
      disabled={disabled || pending}
      aria-pressed={on}
      onClick={() => {
        const next = !on;
        setOn(next);
        start(async () => setOn(await toggleMyList(videoId, next)));
      }}
      className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-white/20 px-3 py-3 text-base font-semibold backdrop-blur sm:px-5 sm:text-lg hover:bg-white/30 disabled:opacity-60 ${className}`}
    >
      <span aria-hidden className="text-2xl leading-none">{on ? "✓" : "+"}</span> My List
    </button>
  );
}
