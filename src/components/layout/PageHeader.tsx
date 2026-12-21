import type { ReactNode } from "react";

import { Reveal } from "@/components/animations/Reveal";
import { TextReveal, type RevealWord } from "@/components/animations/TextReveal";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: Array<string | RevealWord>;
  description?: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  align = "left",
  className,
}: PageHeaderProps) {
  const centered = align === "center";

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-line pt-32 sm:pt-40 lg:pt-44",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="atmosphere pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="surface-grid pointer-events-none absolute inset-0 opacity-70"
      />

      <div className="container-shell relative pb-16 sm:pb-20 lg:pb-24">
        <Reveal y={14}>
          <p
            className={cn(
              "eyebrow flex items-center gap-3",
              centered && "justify-center",
            )}
          >
            <span className="h-px w-8 bg-electric/70" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>

        <TextReveal
          as="h1"
          words={title}
          delay={0.05}
          className={cn(
            "display-title mt-6 max-w-5xl text-[clamp(2.55rem,6.4vw,5.75rem)] text-foreground",
            centered && "mx-auto",
          )}
        />

        {description ? (
          <Reveal delay={0.16} y={18}>
            <div
              className={cn(
                "mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg",
                centered && "mx-auto",
              )}
            >
              {description}
            </div>
          </Reveal>
        ) : null}

        {children}
      </div>
    </section>
  );
}
