"use client";

import { useEffect, useId, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

/**
 * Accessible light/dark theme switch.
 *
 * Shows a sun while dark mode is active (click for light) and a moon while
 * light mode is active (click for dark). The button keeps a fixed hit area so
 * the navbar never shifts, and only reads the resolved theme after hydration.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const shouldReduceMotion = usePrefersReducedMotion();
  const tooltipId = useId();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Hydration guard: the active theme is only known in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const isDark = resolvedTheme !== "light";
  const label = mounted
    ? isDark
      ? "Switch to light theme"
      : "Switch to dark theme"
    : "Toggle color theme";

  const toggleTheme = () => {
    if (!mounted) return;
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-describedby={tooltipId}
      data-theme-toggle=""
      className={cn(
        "group relative inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong bg-glass text-foreground transition-[background-color,border-color,color,box-shadow,transform] duration-300 hover:border-accent/50 hover:bg-glass-strong hover:text-accent-text active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <span className="relative flex size-5 items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {mounted ? (
            <motion.span
              key={isDark ? "sun" : "moon"}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, rotate: -70, scale: 0.55 }
              }
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: 70, scale: 0.55 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex items-center justify-center"
            >
              {isDark ? (
                <Sun
                  aria-hidden="true"
                  className="size-[1.15rem] transition-transform duration-500 group-hover:rotate-45"
                />
              ) : (
                <Moon
                  aria-hidden="true"
                  className="size-[1.15rem] transition-transform duration-500 group-hover:-rotate-12"
                />
              )}
            </motion.span>
          ) : (
            <span
              key="placeholder"
              aria-hidden="true"
              className="size-[1.15rem]"
            />
          )}
        </AnimatePresence>
      </span>

      <span
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none absolute right-0 top-[calc(100%+0.6rem)] z-50 whitespace-nowrap rounded-lg border border-line bg-surface-elevated px-2.5 py-1.5 text-[11px] font-medium leading-none tracking-[-0.005em] text-foreground opacity-0 shadow-[var(--shadow-card)] transition-[opacity,transform] duration-200 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        {mounted
          ? isDark
            ? "Switch to light"
            : "Switch to dark"
          : "Toggle theme"}
      </span>
    </button>
  );
}

export default ThemeToggle;
