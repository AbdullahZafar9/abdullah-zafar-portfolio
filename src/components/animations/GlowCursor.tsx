"use client";

import { useEffect, useRef } from "react";

type CursorMode = "default" | "button" | "link" | "card" | "text" | "native";

interface TrailPoint {
  x: number;
  y: number;
  t: number;
}

interface CursorPalette {
  dotStops: Array<[number, string]>;
  core: string;
  glowInner: [number, number, number];
  glowOuter: [number, number, number];
  glowAlpha: number;
  trailStart: [number, number, number];
  trailEnd: [number, number, number];
  trailAlpha: number;
  trailWidth: number;
}

const DARK_PALETTE: CursorPalette = {
  dotStops: [
    [0, "rgba(255, 255, 255, 1)"],
    [0.32, "rgba(237, 233, 254, 1)"],
    [0.64, "rgba(167, 139, 250, 0.96)"],
    [1, "rgba(139, 92, 246, 0)"],
  ],
  core: "rgba(255, 255, 255, 0.96)",
  glowInner: [167, 139, 250],
  glowOuter: [124, 58, 237],
  glowAlpha: 0.46,
  trailStart: [109, 40, 217],
  trailEnd: [216, 180, 254],
  trailAlpha: 0.72,
  trailWidth: 1,
};

const LIGHT_PALETTE: CursorPalette = {
  dotStops: [
    [0, "rgba(76, 29, 149, 1)"],
    [0.42, "rgba(109, 40, 217, 1)"],
    [0.78, "rgba(139, 92, 246, 0.9)"],
    [1, "rgba(109, 40, 217, 0)"],
  ],
  core: "rgba(237, 233, 254, 0.96)",
  glowInner: [139, 92, 246],
  glowOuter: [109, 40, 217],
  glowAlpha: 0.4,
  trailStart: [91, 33, 182],
  trailEnd: [167, 139, 250],
  trailAlpha: 0.84,
  trailWidth: 1.12,
};

const TAU = Math.PI * 2;
const TRAIL_MAX_AGE = 220;
const TRAIL_MAX_DISTANCE = 84;
const TRAIL_MAX_POINTS = 28;
const GLOW_RADIUS = 22;
const DOT_RADIUS = 4.2;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const lerp = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

const ease = (from: number, to: number, speed: number, dt: number) =>
  from + (to - from) * (1 - Math.exp(-speed * dt));

const rgba = (color: [number, number, number], alpha: number) =>
  `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${clamp(alpha, 0, 1).toFixed(3)})`;

const mixColor = (
  from: [number, number, number],
  to: [number, number, number],
  amount: number,
): [number, number, number] => [
  Math.round(lerp(from[0], to[0], amount)),
  Math.round(lerp(from[1], to[1], amount)),
  Math.round(lerp(from[2], to[2], amount)),
];

function getPalette(): CursorPalette {
  return document.documentElement.classList.contains("dark")
    ? DARK_PALETTE
    : LIGHT_PALETTE;
}

/**
 * Site-wide glowing cursor rendered to a single high-DPI canvas. The native
 * pointer is hidden only after a mouse pointer is detected on a fine-pointer
 * device, and native text/native cursors are preserved inside form fields.
 * Touch devices and reduced-motion visitors keep the standard cursor.
 */
export function GlowCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const root = document.documentElement;
    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let teardown: (() => void) | null = null;

    const setup = () => {
      let disposed = false;
      let raf = 0;
      let activeClass = false;
      let dpr = 1;
      let viewportWidth = window.innerWidth;
      let viewportHeight = window.innerHeight;

      const state = {
        targetX: 0,
        targetY: 0,
        dotX: 0,
        dotY: 0,
        glowX: 0,
        glowY: 0,
        initialized: false,
        visible: false,
        presence: 0,
        presenceTarget: 0,
        scale: 1,
        scaleTarget: 1,
        brightness: 1,
        brightnessTarget: 1,
        press: 1,
        pressTarget: 1,
        palette: getPalette(),
        lastT: 0,
        trail: [] as TrailPoint[],
      };

      const resize = () => {
        viewportWidth = window.innerWidth;
        viewportHeight = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.round(viewportWidth * dpr));
        canvas.height = Math.max(1, Math.round(viewportHeight * dpr));
        context.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const clear = () => {
        context.clearRect(0, 0, viewportWidth, viewportHeight);
      };

      const draw = (now: number) => {
        clear();
        if (!state.initialized || state.presence <= 0.004) return;

        const palette = state.palette;
        const presence = state.presence;
        const trail = state.trail;

        // Fading light trail, drawn oldest to newest so the head stays bright.
        if (trail.length > 1) {
          const widthFactor = palette.trailWidth;
          context.lineCap = "round";
          context.lineJoin = "round";

          for (let index = 1; index < trail.length; index++) {
            const previous = trail[index - 1];
            const point = trail[index];
            const t = index / (trail.length - 1);
            const age = clamp((now - point.t) / TRAIL_MAX_AGE, 0, 1);
            const life = 1 - age;
            const head = Math.pow(t, 1.55);
            const alpha =
              palette.trailAlpha *
              head *
              life *
              presence *
              (0.86 + (state.brightness - 1) * 0.5);

            if (alpha <= 0.002) continue;

            const color = mixColor(
              palette.trailStart,
              palette.trailEnd,
              t,
            );

            // Wide, soft under-glow.
            context.beginPath();
            context.moveTo(previous.x, previous.y);
            context.lineTo(point.x, point.y);
            context.strokeStyle = rgba(color, alpha * 0.2);
            context.lineWidth = (8 + 5 * t) * widthFactor;
            context.stroke();

            // Crisp luminous core.
            context.beginPath();
            context.moveTo(previous.x, previous.y);
            context.lineTo(point.x, point.y);
            context.strokeStyle = rgba(color, alpha);
            context.lineWidth = (1.3 + 2.3 * t) * widthFactor;
            context.stroke();
          }
        }

        // Soft turquoise/cyan outer glow with trailing inertia.
        const glowRadius = GLOW_RADIUS * state.scale * state.press;
        const glowAlpha =
          palette.glowAlpha * state.brightness * presence;

        if (glowRadius > 0.5 && glowAlpha > 0.002) {
          const glow = context.createRadialGradient(
            state.glowX,
            state.glowY,
            0,
            state.glowX,
            state.glowY,
            glowRadius,
          );
          glow.addColorStop(0, rgba(palette.glowInner, glowAlpha));
          glow.addColorStop(0.3, rgba(palette.glowInner, glowAlpha * 0.58));
          glow.addColorStop(0.62, rgba(palette.glowOuter, glowAlpha * 0.24));
          glow.addColorStop(0.84, rgba(palette.glowOuter, glowAlpha * 0.07));
          glow.addColorStop(1, rgba(palette.glowOuter, 0));

          context.beginPath();
          context.arc(state.glowX, state.glowY, glowRadius, 0, TAU);
          context.fillStyle = glow;
          context.fill();
        }

        // Bright center dot, pinned close to the raw pointer position.
        const dotRadius = DOT_RADIUS * state.scale * state.press;
        if (dotRadius > 0.3) {
          const dot = context.createRadialGradient(
            state.dotX,
            state.dotY,
            0,
            state.dotX,
            state.dotY,
            dotRadius,
          );
          for (const [stop, color] of palette.dotStops) {
            dot.addColorStop(stop, color);
          }

          context.beginPath();
          context.arc(state.dotX, state.dotY, dotRadius, 0, TAU);
          context.fillStyle = dot;
          context.fill();

          context.globalAlpha = presence;
          context.beginPath();
          context.arc(
            state.dotX,
            state.dotY,
            dotRadius * 0.38,
            0,
            TAU,
          );
          context.fillStyle = palette.core;
          context.fill();
          context.globalAlpha = 1;
        }
      };

      const trimTrail = (now: number) => {
        const trail = state.trail;

        while (trail.length > 0 && now - trail[0].t > TRAIL_MAX_AGE) {
          trail.shift();
        }

        if (trail.length > 1) {
          let distance = 0;
          let cut = 0;
          for (let index = trail.length - 1; index > 0; index--) {
            distance += Math.hypot(
              trail[index].x - trail[index - 1].x,
              trail[index].y - trail[index - 1].y,
            );
            if (distance > TRAIL_MAX_DISTANCE) {
              cut = index - 1;
              break;
            }
          }
          if (cut > 0) trail.splice(0, cut);
        }

        if (trail.length > TRAIL_MAX_POINTS) {
          trail.splice(0, trail.length - TRAIL_MAX_POINTS);
        }
      };

      const frame = (now: number) => {
        raf = 0;
        if (disposed) return;

        const dt = state.lastT
          ? clamp((now - state.lastT) / 1000, 0.001, 0.05)
          : 1 / 60;
        state.lastT = now;

        if (state.initialized) {
          state.dotX = ease(state.dotX, state.targetX, 38, dt);
          state.dotY = ease(state.dotY, state.targetY, 38, dt);
          state.glowX = ease(state.glowX, state.targetX, 16, dt);
          state.glowY = ease(state.glowY, state.targetY, 16, dt);
          state.presence = ease(
            state.presence,
            state.presenceTarget,
            13,
            dt,
          );
          state.scale = ease(state.scale, state.scaleTarget, 14, dt);
          state.brightness = ease(
            state.brightness,
            state.brightnessTarget,
            14,
            dt,
          );
          state.press = ease(state.press, state.pressTarget, 24, dt);

          if (state.visible && state.presence > 0.01) {
            const trail = state.trail;
            const last = trail[trail.length - 1];
            if (
              !last ||
              Math.hypot(state.dotX - last.x, state.dotY - last.y) > 0.18
            ) {
              trail.push({ x: state.dotX, y: state.dotY, t: now });
            }
          }

          trimTrail(now);
        }

        draw(now);

        const settled =
          !state.initialized ||
          (Math.abs(state.dotX - state.targetX) < 0.04 &&
            Math.abs(state.dotY - state.targetY) < 0.04 &&
            Math.abs(state.glowX - state.targetX) < 0.04 &&
            Math.abs(state.glowY - state.targetY) < 0.04 &&
            Math.abs(state.presence - state.presenceTarget) < 0.004 &&
            Math.abs(state.scale - state.scaleTarget) < 0.004 &&
            Math.abs(state.brightness - state.brightnessTarget) < 0.004 &&
            Math.abs(state.press - state.pressTarget) < 0.004 &&
            state.trail.length === 0);

        if (settled) {
          state.lastT = 0;
        } else {
          schedule();
        }
      };

      const schedule = () => {
        if (disposed || raf || document.hidden) return;
        raf = requestAnimationFrame(frame);
      };

      const applyMode = (mode: CursorMode) => {
        switch (mode) {
          case "text":
          case "native":
            state.presenceTarget = 0;
            state.scaleTarget = 1;
            state.brightnessTarget = 1;
            break;
          case "button":
            state.presenceTarget = 1;
            state.scaleTarget = 1.28;
            state.brightnessTarget = 1.24;
            break;
          case "link":
            state.presenceTarget = 1;
            state.scaleTarget = 1.15;
            state.brightnessTarget = 1.18;
            break;
          case "card":
            state.presenceTarget = 1;
            state.scaleTarget = 1.42;
            state.brightnessTarget = 1.28;
            break;
          default:
            state.presenceTarget = 1;
            state.scaleTarget = 1;
            state.brightnessTarget = 1;
        }
      };

      const getMode = (target: EventTarget | null): CursorMode => {
        if (!(target instanceof Element)) return "default";

        if (
          target.closest(
            'textarea, input, select, [contenteditable="true"], [contenteditable=""], [data-glow-cursor="text"], [data-glow-cursor="native"]',
          )
        ) {
          const editable = target.closest(
            'textarea, [contenteditable="true"], [contenteditable=""], [data-glow-cursor="text"]',
          );
          if (editable) return "text";

          const input = target.closest("input");
          if (input) {
            const type = (input.getAttribute("type") ?? "text").toLowerCase();
            if (type === "button" || type === "submit" || type === "reset") {
              return "button";
            }
            if (
              type === "checkbox" ||
              type === "radio" ||
              type === "range" ||
              type === "file" ||
              type === "color"
            ) {
              return "native";
            }
            return "text";
          }

          return "native";
        }

        if (target.closest('button, [role="button"]')) return "button";
        if (target.closest('a[href], [role="link"]')) return "link";
        if (
          target.closest('[data-cc-index], [data-glow-cursor="card"]')
        ) {
          return "card";
        }

        return "default";
      };

      const updateHover = (target: EventTarget | null) => {
        applyMode(getMode(target));
      };

      const activate = () => {
        if (activeClass) return;
        activeClass = true;
        root.classList.add("glow-cursor-active");
      };

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;

        state.targetX = event.clientX;
        state.targetY = event.clientY;

        if (!state.initialized) {
          state.initialized = true;
          state.dotX = event.clientX;
          state.dotY = event.clientY;
          state.glowX = event.clientX;
          state.glowY = event.clientY;
        }

        state.visible = true;
        activate();
        updateHover(event.target);
        schedule();
      };

      const handlePointerDown = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        if (state.presenceTarget === 0) return;
        state.pressTarget = 0.86;
        schedule();
      };

      const handlePointerUp = () => {
        state.pressTarget = 1;
        schedule();
      };

      const handlePointerLeave = () => {
        state.visible = false;
        state.presenceTarget = 0;
        state.pressTarget = 1;
        schedule();
      };

      const handleVisibility = () => {
        if (document.hidden) {
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
          state.lastT = 0;
        } else {
          schedule();
        }
      };

      const handleResize = () => {
        resize();
        schedule();
      };

      const paletteObserver = new MutationObserver(() => {
        state.palette = getPalette();
        if (!raf) draw(performance.now());
      });

      resize();

      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("pointerdown", handlePointerDown, {
        passive: true,
      });
      window.addEventListener("pointerup", handlePointerUp, {
        passive: true,
      });
      window.addEventListener("pointercancel", handlePointerUp, {
        passive: true,
      });
      window.addEventListener("blur", handlePointerLeave);
      window.addEventListener("resize", handleResize, { passive: true });
      document.addEventListener("visibilitychange", handleVisibility);
      document.documentElement.addEventListener(
        "pointerleave",
        handlePointerLeave,
      );
      paletteObserver.observe(root, {
        attributes: true,
        attributeFilter: ["class"],
      });

      return () => {
        disposed = true;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerdown", handlePointerDown);
        window.removeEventListener("pointerup", handlePointerUp);
        window.removeEventListener("pointercancel", handlePointerUp);
        window.removeEventListener("blur", handlePointerLeave);
        window.removeEventListener("resize", handleResize);
        document.removeEventListener("visibilitychange", handleVisibility);
        document.documentElement.removeEventListener(
          "pointerleave",
          handlePointerLeave,
        );
        paletteObserver.disconnect();
        if (activeClass) {
          activeClass = false;
          root.classList.remove("glow-cursor-active");
        }
        clear();
      };
    };

    const syncCapabilities = () => {
      const shouldEnable =
        finePointerQuery.matches && !reducedMotionQuery.matches;

      if (shouldEnable && !teardown) {
        teardown = setup();
      } else if (!shouldEnable && teardown) {
        teardown();
        teardown = null;
      }
    };

    finePointerQuery.addEventListener("change", syncCapabilities);
    reducedMotionQuery.addEventListener("change", syncCapabilities);
    syncCapabilities();

    return () => {
      finePointerQuery.removeEventListener("change", syncCapabilities);
      reducedMotionQuery.removeEventListener("change", syncCapabilities);
      teardown?.();
      teardown = null;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="glow-cursor-canvas"
    />
  );
}

export default GlowCursor;
