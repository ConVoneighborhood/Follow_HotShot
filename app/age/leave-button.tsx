"use client";

/** Under 18: send the visitor back where they came from, or off the site. */
export function LeaveButton() {
  function leave() {
    const ref = document.referrer;
    if (ref && !ref.startsWith(window.location.origin)) window.location.replace(ref);
    else if (window.history.length > 1) window.history.back();
    else window.location.replace("https://www.google.com");
  }
  return (
    <button type="button" onClick={leave} className="w-full rounded-full border-2 border-paper/50 px-6 py-5 text-lg font-semibold hover:border-paper">
      I&apos;m under 18
      <span className="block text-sm font-normal text-mute">Take me back</span>
    </button>
  );
}
