"use client";

import { useEffect, useRef } from "react";

type AmbientQuality = "high" | "balanced" | "low";

/**
 * Site-wide ambient background.
 *
 * Mounted once in the root layout behind all page content. Every layer is a
 * pure CSS gradient or inline texture driven by semantic theme variables, so
 * it adapts to dark and light mode without images, video, or GIFs.
 *
 * Performance notes:
 * - Only transform/opacity are animated.
 * - Layers pause when the tab is hidden.
 * - Phones and low-power devices render a reduced set of layers.
 * - `prefers-reduced-motion` freezes the composition into a static backdrop.
 */
export function GlobalAmbientBackground() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const navigatorWithMemory = navigator as Navigator & {
      deviceMemory?: number;
    };
    const cores = navigator.hardwareConcurrency ?? 8;
    const memory = navigatorWithMemory.deviceMemory;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const narrowViewport = window.matchMedia("(max-width: 767px)").matches;
    const lowPower = cores <= 4 || (memory !== undefined && memory <= 4);

    const quality: AmbientQuality =
      lowPower || (coarsePointer && narrowViewport)
        ? "low"
        : narrowViewport || coarsePointer
          ? "balanced"
          : "high";

    stage.dataset.quality = quality;

    const syncVisibility = () => {
      stage.dataset.paused = document.hidden ? "true" : "false";
    };

    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);

    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      data-ambient-background=""
      data-paused="false"
      data-quality="high"
      className="ambient-stage"
    >
      <div className="ambient-blob ambient-blob--one" />
      <div className="ambient-blob ambient-blob--two" />
      <div className="ambient-blob ambient-blob--three" />
      <div className="ambient-blob ambient-blob--four" />
      <div className="ambient-blob ambient-blob--five" />
      <div className="ambient-curtain" />
      <div className="ambient-mesh" />
      <div className="ambient-grain" />
    </div>
  );
}

export default GlobalAmbientBackground;
