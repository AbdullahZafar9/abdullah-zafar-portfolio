import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-electric text-[#020607] shadow-[0_0_0_1px_rgba(0,229,255,0.25),0_14px_40px_-16px_rgba(0,229,255,0.75)] hover:bg-[#3cecff] hover:shadow-[0_0_0_1px_rgba(0,229,255,0.4),0_18px_50px_-16px_rgba(0,229,255,0.9)] active:translate-y-px",
        outline:
          "border border-line-strong bg-white/[0.02] text-foreground hover:border-white/30 hover:bg-white/[0.06] active:translate-y-px",
        ghost:
          "text-muted hover:bg-white/[0.05] hover:text-foreground",
        link: "h-auto rounded-none p-0 text-foreground underline-offset-4 hover:text-electric hover:underline",
      },
      size: {
        default: "h-12 px-6",
        sm: "h-10 px-4 text-[13px]",
        lg: "h-14 px-7 text-[15px]",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
