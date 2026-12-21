import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full rounded-lg border border-line-strong bg-white/[0.025] px-4 text-[15px] text-foreground shadow-none transition-[border-color,background-color,box-shadow] duration-200 outline-none placeholder:text-muted/55 hover:border-white/25 focus-visible:border-electric/70 focus-visible:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-electric/15 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/70 aria-invalid:ring-destructive/15",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
