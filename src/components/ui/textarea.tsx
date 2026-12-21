import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-36 w-full resize-y rounded-lg border border-line-strong bg-white/[0.025] px-4 py-3.5 text-[15px] leading-relaxed text-foreground shadow-none transition-[border-color,background-color,box-shadow] duration-200 outline-none placeholder:text-muted/55 hover:border-white/25 focus-visible:border-electric/70 focus-visible:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-electric/15 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/70 aria-invalid:ring-destructive/15",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
