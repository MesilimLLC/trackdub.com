/** An open film frame divided by a cut, paired with the editorial name. */
export function TrackdubLogo() {
  return (
    <span className="inline-flex items-center gap-[0.3em] whitespace-nowrap" lang="en-US" translate="no">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        className="h-[0.82em] w-[0.82em] shrink-0"
        aria-hidden="true"
      >
        <path d="M12 6H4v20h8M20 6h8v20h-8M19 4l-6 24" />
      </svg>
      <span>Trackdub<span className="text-accent">.</span></span>
    </span>
  );
}