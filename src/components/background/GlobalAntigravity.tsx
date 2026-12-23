"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

import Antigravity from "./Antigravity";

type FieldQuality = "high" | "balanced" | "low";

interface QualityProfile {
  count: number;
  maxDevicePixelRatio: number;
  opacity: number;
  particleSize: number;
}

/**
 * The supplied Antigravity palette. Dark mode uses it as given; light mode
 * passes `lightMode` so the component keeps the same hues while adjusting
 * lightness and chroma for pale backgrounds.
 */
const ANTIGRAVITY_COLORS = ["#950cc6", "#F84240", "#1313d2"];

const QUALITY_PROFILES: Record<FieldQuality, QualityProfile> = {
  high: {
    count: 1000,
    maxDevicePixelRatio: 2,
    opacity: 1,
    particleSize: 1,
  },
  balanced: {
    count: 640,
    maxDevicePixelRatio: 1.5,
    opacity: 0.96,
    particleSize: 1.05,
  },
  low: {
    count: 360,
    maxDevicePixelRatio: 1.25,
    opacity: 0.9,
    particleSize: 1.15,
  },
};

let cachedQuality: FieldQuality | null = null;
const noopSubscribe = () => () => {};

function detectQuality(): FieldQuality {
  if (cachedQuality) return cachedQuality;

  const navigatorWithMemory = navigator as Navigator & {
    deviceMemory?: number;
  };
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = navigatorWithMemory.deviceMemory;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const narrowViewport = window.matchMedia("(max-width: 767px)").matches;
  const lowPower = cores <= 4 || (memory !== undefined && memory <= 4);

  cachedQuality =
    lowPower || (coarsePointer && narrowViewport)
      ? "low"
      : narrowViewport || coarsePointer
        ? "balanced"
        : "high";

  return cachedQuality;
}

function getQualitySnapshot() {
  return detectQuality();
}

function getServerQualitySnapshot(): FieldQuality {
  return "high";
}

/**
 * Site-wide Antigravity field.
 *
 * Mounted once in the root layout behind every route so the WebGL field
 * persists across client-side navigation. Antigravity listens to window-level
 * pointer events, so `pointer-events: none` keeps links, buttons, scrolling,
 * and text selection untouched while the field still reacts to the cursor and
 * sends a ripple on click.
 *
 * The component itself handles WebGL2 detection, parallel shader compilation,
 * DPR pixel budget, ResizeObserver, IntersectionObserver, tab visibility,
 * context loss/restore, and reduced motion.
 */
export function GlobalAntigravity() {
  const { resolvedTheme } = useTheme();
  const quality = useSyncExternalStore(
    noopSubscribe,
    getQualitySnapshot,
    getServerQualitySnapshot,
  );
  const profile = QUALITY_PROFILES[quality];
  const lightMode = resolvedTheme === "light";

  return (
    <div
      aria-hidden="true"
      data-antigravity-stage=""
      data-quality={quality}
      className="gravity-stage pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
    >
      <div className="gravity-stage__aurora" />

      <div className="absolute inset-0">
        <Antigravity
          colors={ANTIGRAVITY_COLORS}
          colorMode="flow"
          count={profile.count}
          magnetRadius={18}
          ringRadius={16}
          particleSize={profile.particleSize}
          autoAnimate
          clickRipple
          colorSpeed={0.05}
          particleShape="capsule"
          particleVariance={0.3}
          fieldMode="repel"
          fieldStrength={10}
          waveAmplitude={1}
          waveCount={3}
          waveSpeed={0.4}
          rotationSpeed={0}
          pulseSpeed={3}
          depthFactor={0.25}
          ambient={0.12}
          lerpSpeed={0.05}
          clickBurst={false}
          interactive
          intro
          lightMode={lightMode}
          opacity={profile.opacity}
          maxDevicePixelRatio={profile.maxDevicePixelRatio}
        />
      </div>

      <div className="gravity-stage__veil" />
      <div className="gravity-stage__grain" />
    </div>
  );
}

export default GlobalAntigravity;
