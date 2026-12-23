"use client";

import { useEffect, useState } from "react";

import { profileHighlights } from "@/data/profile";
import {
  buildGlanceArtwork,
  type GlanceArtwork,
} from "@/lib/glance-card-art";
import HoloCard from "./HoloCard";

type Status = "loading" | "ready" | "fallback";

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl")
    );
  } catch {
    return false;
  }
}

function StaticGlanceCard() {
  return (
    <div className="relative overflow-hidden rounded-[1.75rem] bg-surface p-6 sm:p-7">
      <p className="eyebrow text-accent-text">At a glance</p>
      <ul className="mt-4">
        {profileHighlights.map((item, index) => (
          <li key={item.label} className="py-4 first:pt-2 last:pb-0">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[10px] tracking-[0.2em] text-accent-text">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {item.label}
              </p>
            </div>
            <p className="mt-2 text-[15px] font-semibold leading-snug tracking-[-0.015em] text-foreground">
              {item.value}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {item.detail}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GlanceLanyard() {
  const [status, setStatus] = useState<Status>("loading");
  const [artwork, setArtwork] = useState<GlanceArtwork | null>(null);

  useEffect(() => {
    let cancelled = false;
    let running = false;
    let queued = false;
    let lastDark = document.documentElement.classList.contains("dark");

    const run = async () => {
      if (running) {
        queued = true;
        return;
      }
      running = true;
      const canRender = supportsWebGL();
      const result = canRender
        ? await buildGlanceArtwork().catch(() => null)
        : null;
      running = false;
      if (cancelled) return;
      if (!result) {
        setStatus("fallback");
        return;
      }
      setArtwork(result);
      setStatus("ready");
      if (queued) {
        queued = false;
        void run();
      }
    };

    // The theme provider applies the `dark` class in an effect that runs after
    // this component's effects, so watch the real class on <html> and repaint
    // the artwork from the palette that is actually on screen.
    const observer = new MutationObserver(() => {
      const dark = document.documentElement.classList.contains("dark");
      if (dark === lastDark) return;
      lastDark = dark;
      void run();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    void run();

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  if (status === "fallback") {
    return (
      <div role="group" aria-label="At a glance">
        <StaticGlanceCard />
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <div className="relative flex h-[470px] w-full items-center justify-center sm:h-[520px] lg:h-[540px] xl:h-[560px]">
        {artwork ? (
          <HoloCard
            image={artwork.front}
            backImage={artwork.back}
            alt="Abdullah Zafar profile card — flip for At a glance"
            preset="bursts"
            foilColor="#e2e6ec"
            intensity={0}
            scale={1}
            edgeSparkle={0}
            frame={0}
            glare={0.5}
            tiltMax={14}
            hoverScale={1.04}
            radius={22}
            width={328}
            idle
            shadow
          />
        ) : (
          <div
            aria-hidden="true"
            className="aspect-[1.6/2.25] h-[82%] rounded-[22px] bg-surface/70"
          />
        )}
      </div>

      <div className="sr-only">
        <h2>At a glance</h2>
        <ul>
          {profileHighlights.map((item) => (
            <li key={item.label}>
              <strong>{item.label}:</strong> {item.value} — {item.detail}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default GlanceLanyard;
