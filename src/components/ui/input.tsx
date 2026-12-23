import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full rounded-xl border border-line-strong bg-field px-4 text-base text-foreground sm:text-[15px] shadow-[inset_0_1px_0_var(--border)] transition-[border-color,background-color,box-shadow] duration-200 outline-none placeholder:text-muted/80 hover:border-accent/45 focus-visible:border-accent focus-visible:bg-field-focus focus-visible:ring-2 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/80 aria-invalid:ring-destructive/20",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
