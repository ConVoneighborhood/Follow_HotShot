import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-28 text-center">
      <h1 className="display text-8xl text-hot">404</h1>
      <p className="mt-4 text-lg text-mute">That page isn&apos;t here.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-paper px-6 py-3 font-semibold text-ink hover:bg-gold">Back home</Link>
    </div>
  );
}
