import logoAsset from "@/assets/trackdub-logo-transparent.svg.asset.json";

/** The approved Dub loop icon, paired with the editorial name. */
export function TrackdubLogo({ display = false }: { display?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-[0.22em] whitespace-nowrap font-serif leading-none tracking-[-0.035em]"
      lang="en-US"
      translate="no"
    >
      <img
        src={logoAsset.url}
        width={512}
        height={512}
        alt=""
        decoding="async"
        className="h-[1.2em] w-[1.2em] shrink-0"
        aria-hidden="true"
      />
      <span className={display ? "header-wordmark" : undefined}>
        {display ? (
          "TRACKDUB"
        ) : (
          <>
            Trackdub<span className="text-accent">.</span>
          </>
        )}
      </span>
    </span>
  );
}
