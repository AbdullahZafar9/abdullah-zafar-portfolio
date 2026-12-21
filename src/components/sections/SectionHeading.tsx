import type { ReactNode } from "react";

import { Reveal } from "@/components/animations/Reveal";
import { TextReveal, type RevealWord } from "@/components/animations/TextReveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: Array<string | RevealWord>;
  description?: ReactNode;
  className?: string;
  titleClassName?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  titleClassName,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn(centered && "flex flex-col items-center text-center", className)}>
      <Reveal y={14}>
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-electric/70" aria-hidden="true" />
          {eyebrow}
        </p>
      </Reveal>

      <TextReveal
        as="h2"
        words={title}
        delay={0.04}
        className={cn(
          "display-title mt-5 max-w-4xl text-[clamp(2.15rem,4.6vw,4.25rem)] text-foreground",
          titleClassName,
        )}
      />

      {description ? (
        <Reveal delay={0.14} y={18}>
          <div
            className={cn(
              "mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-[17px]",
              centered && "mx-auto",
            )}
          >
            {description}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}
