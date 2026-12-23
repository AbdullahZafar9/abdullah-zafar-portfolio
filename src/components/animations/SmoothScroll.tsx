"use client";

import { useEffect } from "react";
import Lenis from "lenis";

import { setActiveLenis } from "@/lib/lenis-store";

/**
 * Adds inertial wheel scrolling on fine-pointer desktop devices that can
 * benefit from it. Touch devices keep their native momentum scrolling and
 * visitors who ask for reduced motion are skipped entirely.
 */
export function SmoothScroll() {
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );

    let lenis: Lenis | null = null;

    const sync = () => {
      const shouldEnable = pointerQuery.matches && !motionQuery.matches;

      if (shouldEnable && !lenis) {
        lenis = new Lenis({
          autoRaf: true,
          lerp: 0.11,
          wheelMultiplier: 0.95,
          anchors: true,
          autoToggle: true,
          stopInertiaOnNavigate: true,
          respectReducedMotion: true,
        });
        setActiveLenis(lenis);
        return;
      }

      if (!shouldEnable && lenis) {
        setActiveLenis(null);
        lenis.destroy();
        lenis = null;
      }
    };

    sync();
    motionQuery.addEventListener("change", sync);
    pointerQuery.addEventListener("change", sync);

    return () => {
      motionQuery.removeEventListener("change", sync);
      pointerQuery.removeEventListener("change", sync);
      if (lenis) {
        setActiveLenis(null);
        lenis.destroy();
      }
    };
  }, []);

  return null;
}
