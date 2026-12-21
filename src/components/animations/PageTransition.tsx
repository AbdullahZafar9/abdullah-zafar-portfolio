"use client";

import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import type { ReactNode } from "react";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Subtle entrance transition on route changes. Content is never hidden from
 * assistive technology and the animation is skipped for reduced motion.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const shouldReduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={
        shouldReduceMotion ? false : { opacity: 0.01, y: 8 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
