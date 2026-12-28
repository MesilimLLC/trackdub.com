import { cn } from "@/design-system/design-system-studio-95f532/lib/utils";

/** TRACKDUB wordmark. On the oxblood ground; never recoloured or split. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="Trackdub" className={cn("type-wordmark inline-block", className)}>
      <span aria-hidden="true" className="text-accent">
        TRACK
      </span>
      <span aria-hidden="true" className="text-foreground">
        DUB
      </span>
    </span>
  );
}
