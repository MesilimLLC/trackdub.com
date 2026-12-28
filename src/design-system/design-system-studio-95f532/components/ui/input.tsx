import * as React from "react";

import { cn } from "@/design-system/design-system-studio-95f532/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-target w-full rounded-control bg-input px-inset text-[17px] text-foreground transition-shadow duration-(--tempo-press) ease-td file:border-0 file:bg-transparent file:font-semibold file:text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
