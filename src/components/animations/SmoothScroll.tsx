"use client";

import { useEffect } from "react";
import Lenis from "lenis";

import { setActiveLenis } from "@/lib/lenis-store";

/**
 * Adds inertial wheel scrolling on devices that can benefit from it. Lenis is
 * configured to honour reduced-motion preferences automatically, and we skip
 * creating an instance entirely when the visitor asks for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      wheelMultiplier: 0.95,
      anchors: true,
      autoToggle: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });

    setActiveLenis(lenis);

    return () => {
      setActiveLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
