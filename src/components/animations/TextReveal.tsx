"use client";

import { Fragment, type ElementType } from "react";
import { motion, type Variants } from "motion/react";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

export interface RevealWord {
  text: string;
  className?: string;
}

interface TextRevealProps {
  words: Array<string | RevealWord>;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: "mount" | "inView";
  once?: boolean;
}

const containerVariants: Variants = {
  hidden: {},
  visible: (custom: { delay: number; stagger: number }) => ({
    transition: {
      delayChildren: custom.delay,
      staggerChildren: custom.stagger,
    },
  }),
};

const wordVariants: Variants = {
  hidden: { y: "115%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export function TextReveal({
  words,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.055,
  trigger = "inView",
  once = true,
}: TextRevealProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  const normalizedWords: RevealWord[] = words.map((word) =>
    typeof word === "string" ? { text: word } : word,
  );
  const accessibleLabel = normalizedWords.map((word) => word.text).join(" ");

  if (shouldReduceMotion) {
    return (
      <Tag className={className} aria-label={accessibleLabel}>
        {normalizedWords.map((word, index) => (
          <Fragment key={`${word.text}-${index}`}>
            <span className={cn("inline-block", word.className)}>
              {word.text}
            </span>
            {index < normalizedWords.length - 1 ? " " : null}
          </Fragment>
        ))}
      </Tag>
    );
  }

  // The container itself is observed for `whileInView`. Individual words are
  // clipped by their overflow-hidden wrappers, so observing them directly would
  // never intersect while they sit translated below their masks.
  const activationProps =
    trigger === "mount"
      ? { animate: "visible" as const }
      : {
          whileInView: "visible" as const,
          viewport: { once, margin: "-10% 0px -8% 0px" },
        };

  return (
    <Tag className={className} aria-label={accessibleLabel}>
      <motion.span
        aria-hidden="true"
        className="block"
        initial="hidden"
        variants={containerVariants}
        custom={{ delay, stagger }}
        {...activationProps}
      >
        {normalizedWords.map((word, index) => (
          <Fragment key={`${word.text}-${index}`}>
            <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] pl-[0.1em] -ml-[0.1em] align-bottom">
              <motion.span
                className={cn(
                  "inline-block will-change-transform",
                  word.className,
                )}
                variants={wordVariants}
              >
                {word.text}
              </motion.span>
            </span>
            {index < normalizedWords.length - 1 ? " " : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  );
}
