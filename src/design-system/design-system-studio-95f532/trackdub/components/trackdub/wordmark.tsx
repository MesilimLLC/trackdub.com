import { type HTMLAttributes, type Ref } from "react";
import { cn } from "../../lib/utils";
export interface WordmarkProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "compact" | "editorial";
  ref?: Ref<HTMLSpanElement>;
}
/** Compact Booth lockup or editorial sentence-case wordmark. Never recolour the compact halves. */
export function Wordmark({ variant = "compact", className, ref, ...props }: WordmarkProps) {
  return (
    <span
      {...props}
      ref={ref}
      role="img"
      aria-label="Trackdub"
      className={cn(
        "inline-block whitespace-nowrap",
        variant === "compact" ? "type-wordmark" : "type-editorial-wordmark",
        className,
      )}
    >
      {variant === "compact" ? (
        <>
          <span aria-hidden="true" className="text-attention">
            TRACK
          </span>
          <span aria-hidden="true" className="text-foreground">
            DUB
          </span>
        </>
      ) : (
        <span aria-hidden="true">
          Trackdub<span className="text-decoration">.</span>
        </span>
      )}
    </span>
  );
}
