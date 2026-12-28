/** An open film frame divided by a cut, paired with the editorial name. */
export function TrackdubLogo() {
  return (
    <span
      className="inline-flex items-center gap-[0.22em] whitespace-nowrap font-serif leading-none tracking-[-0.035em]"
      lang="en-US"
      translate="no"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
        className="h-[0.94em] w-[0.94em] -translate-y-[0.035em] shrink-0"
        aria-hidden="true"
      >
        <path d="M11 7H3v18h8M21 7h8v18h-8M18.5 4l-5 24" />
      </svg>
      <span>
        Trackdub<span className="text-accent">.</span>
      </span>
    </span>
  );
}
