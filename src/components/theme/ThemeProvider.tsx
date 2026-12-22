"use client";

import { useEffect, type ReactNode } from "react";
import {
  ThemeProvider as NextThemesProvider,
  useTheme,
  type ThemeProviderProps,
} from "next-themes";

const THEME_COLORS = {
  dark: "#060713",
  light: "#F5F2FA",
} as const;

/**
 * Keeps the browser chrome color in sync with the active theme, including
 * manual overrides that the system-preference media queries cannot express.
 */
function ThemeColorSync() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (resolvedTheme !== "dark" && resolvedTheme !== "light") return;

    const color = THEME_COLORS[resolvedTheme];
    document
      .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
      .forEach((meta) => {
        meta.setAttribute("content", color);
      });
  }, [resolvedTheme]);

  return null;
}

export function ThemeProvider({
  children,
  ...props
}: ThemeProviderProps & { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      enableColorScheme={false}
      storageKey="portfolio-theme"
      {...props}
    >
      <ThemeColorSync />
      {children}
    </NextThemesProvider>
  );
}

export default ThemeProvider;
