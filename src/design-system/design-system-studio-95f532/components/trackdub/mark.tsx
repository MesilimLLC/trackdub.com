import { type ImgHTMLAttributes, type Ref } from "react";
import logo from "../../assets/logos/trackdub-app-logo.svg";
import { cn } from "@/design-system/design-system-studio-95f532/lib/utils";

export interface MarkProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> {
  /** Fixed display sizes; the original artwork is never altered. */
  size?: 44 | 64 | 96;
  ref?: Ref<HTMLImageElement>;
}

const sizes = { 44: "size-target", 64: "size-mark", 96: "size-hero" } as const;

/**
 * The official Trackdub Dub loop icon, for app identity where the wordmark does not fit.
 * @example <Mark size={44} alt="Trackdub" />
 * Do not recolour, redraw, crop, or replace the supplied artwork with letter shapes.
 */
export function Mark({ size = 64, className, alt = "Trackdub", ref, ...props }: MarkProps) {
  return (
    <img
      {...props}
      ref={ref}
      src={logo}
      alt={alt}
      width={512}
      height={512}
      className={cn("shrink-0 object-contain", sizes[size], className)}
    />
  );
}
