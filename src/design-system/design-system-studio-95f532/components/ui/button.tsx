import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/design-system/design-system-studio-95f532/lib/utils";

// Trackdub: one main button per screen (default). Secondary actions are a 15% primary tint
// with an accent label, or plain accent text. Every size keeps a 44 by 44 target.
const buttonVariants = cva(
  "inline-flex min-h-target items-center justify-center gap-stack whitespace-nowrap rounded-control text-[17px] font-semibold cursor-pointer transition-[background-color,color,opacity,transform] duration-(--tempo-press) ease-td active:scale-[0.98] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "bg-secondary text-foreground hover:bg-secondary/80",
        secondary: "bg-primary/15 text-accent hover:bg-primary/25",
        ghost: "text-accent hover:bg-secondary",
        link: "text-accent hover:opacity-80",
      },
      size: {
        default: "px-margin",
        xs: "px-item text-[15px]",
        sm: "px-inset text-[15px]",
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
