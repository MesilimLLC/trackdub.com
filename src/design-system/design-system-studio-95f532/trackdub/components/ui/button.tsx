import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

// Trackdub: one main button per screen (default). Secondary actions are a 15% primary tint
// with an accent label, or plain accent text. Every size keeps a 44 by 44 target.
const buttonVariants = cva(
  "inline-flex min-h-target items-center justify-center gap-stack whitespace-nowrap rounded-control type-body font-semibold cursor-pointer transition-[background-color,color,opacity,transform] duration-(--tempo-press) ease-td active:scale-[0.98] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-icon [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-action-hover",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "bg-secondary text-foreground hover:bg-secondary/80",
        secondary: "bg-primary/15 text-link hover:bg-secondary",
        ghost: "text-link hover:bg-secondary",
        link: "text-link hover:opacity-80",
      },
      size: {
        default: "px-margin",
        xs: "px-item text-(length:--text-secondary)",
        sm: "px-inset text-(length:--text-secondary)",
        lg: "px-group",
        icon: "size-target",
        "icon-xs": "size-target",
        "icon-sm": "size-target",
        "icon-lg": "size-target",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
