"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";
import type { ParticlePointerState } from "./particles/ParticleScene";

const ParticleScene = dynamic(() => import("./particles/ParticleScene"), {
  ssr: false,
});

type ParticleBlending = "additive" | "normal";

interface ParticleThemePalette {
  mode: "dark" | "light";
  primary: string;
  secondary: string;
  highlight: string;
  blending: ParticleBlending;
}

const DARK_PARTICLE_PALETTE: ParticleThemePalette = {
  mode: "dark",
  primary: "#42D9F5",
  secondary: "#52E0B1",
  highlight: "#7FA8FF",
  blending: "additive",
};

const LIGHT_PARTICLE_PALETTE: ParticleThemePalette = {
  mode: "light",
  primary: "#087EAA",
  secondary: "#0E8F7D",
  highlight: "#1E56A0",
  blending: "normal",
};

function readThemeParticlePalette(): ParticleThemePalette {
  if (typeof window === "undefined") return DARK_PARTICLE_PALETTE;

  const root = document.documentElement;
  const isLight = !root.classList.contains("dark");
  const fallback = isLight ? LIGHT_PARTICLE_PALETTE : DARK_PARTICLE_PALETTE;
  const styles = window.getComputedStyle(root);
  const read = (name: string, value: string) =>
    styles.getPropertyValue(name).trim() || value;

  return {
    mode: isLight ? "light" : "dark",
    primary: read("--particle-primary", fallback.primary),
    secondary: read("--particle-secondary", fallback.secondary),
    highlight: read("--particle-highlight", fallback.highlight),
    blending: isLight ? "normal" : "additive",
  };
}

function palettesMatch(a: ParticleThemePalette, b: ParticleThemePalette) {
  return (
    a.mode === b.mode &&
    a.primary === b.primary &&
    a.secondary === b.secondary &&
    a.highlight === b.highlight
  );
}

/**
 * Reads the particle palette from CSS tokens and follows theme class changes
 * on <html>. No particle geometry is rebuilt when the theme switches.
 */
function useParticleThemePalette() {
  const [palette, setPalette] = useState<ParticleThemePalette>(
    DARK_PARTICLE_PALETTE,
  );

  useEffect(() => {
    const sync = () => {
      const next = readThemeParticlePalette();
      setPalette((previous) =>
        palettesMatch(previous, next) ? previous : next,
      );
    };

    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return palette;
}

export interface ParticleBackgroundProps {
  /** Base particle count for a capable desktop device. Lower tiers scale down. */
  particleCount?: number;
  /** Optional primary particle colour override (hex). Defaults to theme token. */
  color?: string;
  /** Optional secondary mixing colour override (hex). Defaults to theme token. */
  secondaryColor?: string;
  /** Overall luminance multiplier. */
  intensity?: number;
  /** Strength of the localized pointer field. */
  interactionStrength?: number;
  /** Simulation speed multiplier. */
  speed?: number;
  /** Wrapper opacity, useful for keeping the field behind content. */
  opacity?: number;
  className?: string;
  /** Set false for ambient, non-interactive fields. */
  interactive?: boolean;
  /** Optional cap for device pixel ratio. */
  maxDpr?: number;
}

interface RuntimeCapabilities {
  ready: boolean;
  webgl: boolean;
  reducedMotion: boolean;
  width: number;
  coarsePointer: boolean;
  cores: number;
  memory?: number;
}

const INITIAL_RUNTIME: RuntimeCapabilities = {
  ready: false,
  webgl: false,
  reducedMotion: false,
  width: 1440,
  coarsePointer: false,
  cores: 8,
};

function supportsWebGL() {
  if (typeof window === "undefined") return false;

  try {
    const canvas = document.createElement("canvas");
    const context = (canvas.getContext("webgl2") ||
      canvas.getContext("webgl")) as
      | WebGLRenderingContext
      | WebGL2RenderingContext
      | null;

    if (!context) return false;

    const loseContext = context.getExtension("WEBGL_lose_context");
    loseContext?.loseContext();

    return true;
  } catch {
    return false;
  }
}

function resolveQuality(
  baseCount: number,
  runtime: RuntimeCapabilities,
  maxDprOverride?: number,
) {
  const isMobile =
    runtime.width < 640 || (runtime.coarsePointer && runtime.width < 900);
  const isTablet =
    !isMobile && (runtime.width < 1180 || runtime.coarsePointer);
  const isLowPower =
    runtime.cores <= 4 || (runtime.memory !== undefined && runtime.memory <= 4);

  let count = baseCount;

  if (isMobile) count = Math.round(baseCount * 0.46);
  else if (isTablet) count = Math.round(baseCount * 0.68);

  if (isLowPower) count = Math.round(count * 0.7);

  count = Math.max(700, Math.min(baseCount, count));

  const tierDpr = isMobile
    ? 1.25
    : isTablet
      ? 1.5
      : isLowPower
        ? 1.25
        : 1.75;

  return {
    count,
    maxDpr: Math.max(1, Math.min(maxDprOverride ?? tierDpr, 2)),
  };
}

class ParticleBoundary extends Component<
  {
    children: ReactNode;
    fallback: ReactNode;
    onError?: () => void;
  },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Real-time, GPU-rendered particle background.
 *
 * The wrapper owns capability detection and lifecycle concerns; the Three.js
 * scene is loaded client-side only so the 3D bundle never blocks first paint.
 */
export function ParticleBackground({
  particleCount = 5200,
  color,
  secondaryColor,
  intensity = 1,
  interactionStrength = 1,
  speed = 1,
  opacity = 1,
  className,
  interactive = true,
  maxDpr,
}: ParticleBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<ParticlePointerState>({ x: 0, y: 0, active: 0 });
  const remountTimer = useRef<number | null>(null);
  const palette = useParticleThemePalette();

  const [runtime, setRuntime] = useState<RuntimeCapabilities>(INITIAL_RUNTIME);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);
  const [sceneKey, setSceneKey] = useState(0);

  // Detect WebGL, motion preferences, pointer type, and capability tier.
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseQuery = window.matchMedia("(pointer: coarse)");

    const navigatorWithMemory = navigator as Navigator & {
      deviceMemory?: number;
    };

    const readRuntime = (): RuntimeCapabilities => ({
      ready: true,
      webgl: supportsWebGL(),
      reducedMotion: motionQuery.matches,
      width: window.innerWidth,
      coarsePointer: coarseQuery.matches,
      cores: navigator.hardwareConcurrency || 8,
      memory: navigatorWithMemory.deviceMemory,
    });

    // Capability detection is browser-only and runs once after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRuntime(readRuntime());

    let frame = 0;

    const onResize = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setRuntime((previous) => {
          const next = readRuntime();
          if (
            previous.width === next.width &&
            previous.coarsePointer === next.coarsePointer
          ) {
            return previous;
          }
          return {
            ...previous,
            width: next.width,
            coarsePointer: next.coarsePointer,
          };
        });
      });
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      setRuntime((previous) => ({
        ...previous,
        reducedMotion: event.matches,
      }));
    };

    motionQuery.addEventListener("change", onMotionChange);
    coarseQuery.addEventListener("change", onResize);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      motionQuery.removeEventListener("change", onMotionChange);
      coarseQuery.removeEventListener("change", onResize);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Track page visibility so the render loop can stop when hidden.
  useEffect(() => {
    const onVisibilityChange = () => {
      setPageVisible(!document.hidden);
      if (document.hidden) pointerRef.current.active = 0;
    };

    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // Only animate when the field is actually on screen.
  useEffect(() => {
    const element = containerRef.current;
    if (!element || !runtime.ready || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [runtime.ready]);

  // Recover gracefully if the WebGL context is lost.
  useEffect(() => {
    const element = containerRef.current;
    if (!element || !runtime.webgl) return;

    const onContextLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);

      if (remountTimer.current !== null) {
        window.clearTimeout(remountTimer.current);
      }

      remountTimer.current = window.setTimeout(() => {
        setSceneFailed(false);
        setContextLost(false);
        setSceneKey((key) => key + 1);
        remountTimer.current = null;
      }, 1200);
    };

    element.addEventListener("webglcontextlost", onContextLost, true);

    return () => {
      element.removeEventListener("webglcontextlost", onContextLost, true);
      if (remountTimer.current !== null) {
        window.clearTimeout(remountTimer.current);
        remountTimer.current = null;
      }
    };
  }, [runtime.webgl]);

  const pointerEnabled =
    runtime.ready &&
    runtime.webgl &&
    !runtime.reducedMotion &&
    interactive &&
    !sceneFailed &&
    !contextLost;

  // Track the pointer at window level so content above the canvas never
  // blocks the interaction field.
  useEffect(() => {
    if (!pointerEnabled) return;

    const pointer = pointerRef.current;

    const setFromEvent = (event: PointerEvent) => {
      pointer.x = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointer.y = -((event.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      pointer.active = 1;
    };

    const onPointerMove = (event: PointerEvent) => {
      setFromEvent(event);
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") pointer.active = 0;
    };

    const onPointerLeave = () => {
      pointer.active = 0;
    };

    const onBlur = () => {
      pointer.active = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", setFromEvent, { passive: true });
    window.addEventListener("pointerup", onPointerEnd, { passive: true });
    window.addEventListener("pointercancel", onPointerEnd, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onBlur);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", setFromEvent);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      window.removeEventListener("blur", onBlur);
    };
  }, [pointerEnabled]);

  const quality = useMemo(
    () => resolveQuality(particleCount, runtime, maxDpr),
    [particleCount, runtime, maxDpr],
  );

  const showCanvas =
    runtime.ready && runtime.webgl && !contextLost && !sceneFailed;
  const active = inView && pageVisible;
  const animated = !runtime.reducedMotion;

  // Light mode composites the field with normal blending over a pale backdrop,
  // so it needs slightly more alpha and luminance to keep the strands legible.
  const tunedIntensity =
    palette.mode === "light" ? intensity * 1.18 : intensity;
  const tunedOpacity =
    palette.mode === "light" ? Math.min(1, opacity * 1.12) : opacity;
  const primaryColor = color ?? palette.primary;
  const secondaryParticleColor = secondaryColor ?? palette.secondary;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-particle-state={showCanvas ? "live" : "fallback"}
      data-particle-theme={palette.mode}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        className,
      )}
    >
      <div
        className="absolute inset-0 transition-opacity duration-1000 ease-out"
        style={{
          opacity: showCanvas ? 0 : tunedOpacity,
          filter: "blur(6px)",
          background:
            "radial-gradient(42% 48% at 60% 46%, var(--particle-fallback-a), transparent 70%), radial-gradient(34% 36% at 42% 56%, var(--particle-fallback-b), transparent 72%), radial-gradient(50% 55% at 50% 50%, var(--particle-fallback-c), transparent 76%)",
        }}
      />

      {showCanvas ? (
        <ParticleBoundary
          key={sceneKey}
          fallback={<div className="absolute inset-0" />}
          onError={() => setSceneFailed(true)}
        >
          <ParticleScene
            count={quality.count}
            maxDpr={quality.maxDpr}
            color={primaryColor}
            secondaryColor={secondaryParticleColor}
            highlightColor={palette.highlight}
            blending={palette.blending}
            intensity={tunedIntensity}
            interactionStrength={interactionStrength}
            speed={speed}
            opacity={tunedOpacity}
            animated={animated}
            active={active}
            pointer={pointerRef}
          />
        </ParticleBoundary>
      ) : null}
    </div>
  );
}

export default ParticleBackground;
