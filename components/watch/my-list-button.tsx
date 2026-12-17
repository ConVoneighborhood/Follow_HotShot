"use client";
import { useState, useTransition } from "react";
import { toggleMyList } from "@/app/watch/actions";

export function MyListButton({ videoId, inList, disabled, className = "" }: { videoId: string; inList: boolean; disabled?: boolean; className?: string }) {
  const [on, setOn] = useState(inList);
  const [pending, start] = useTransition();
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
