"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/button";
import { hasConfiguredValue, siteConfig } from "@/data/site";
import { startSmoothScroll, stopSmoothScroll } from "@/lib/lenis-store";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const DESKTOP_QUERY = "(min-width: 1024px)";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function subscribeDesktop(callback: () => void) {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getDesktopServerSnapshot() {
  return false;
}

function OrbitMark() {
  return (
    <span
      aria-hidden="true"
      className="relative flex size-8 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10"
    >
      <span className="absolute size-5 rounded-full border border-accent/35" />
      <span className="absolute h-2.5 w-5 -rotate-45 rounded-full border border-[var(--coral)]/70" />
      <span className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent-glow)]" />
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = usePrefersReducedMotion();

  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getDesktopServerSnapshot,
  );

  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const [sectionHref, setSectionHref] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const onHome = pathname === "/";
  const solid = scrolled || !onHome || menuOpen;
  const collapsed = compact && isDesktop;
  const activeHref = onHome
    ? (sectionHref ?? "/")
    : (siteConfig.navigation.find((item) => isActivePath(pathname, item.href))
        ?.href ?? null);
  const github = siteConfig.social.github;
  const linkedin = siteConfig.social.linkedin;
  const email = siteConfig.email;

  useEffect(() => {
    let rafId = 0;
    let lastScrolled = false;
    let lastCompact = false;
    let lastSection: string | null = null;

    const measure = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextScrolled = y > 24;
      const nextCompact = y > 56;

      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }

      if (nextCompact !== lastCompact) {
        lastCompact = nextCompact;
        setCompact(nextCompact);
      }

      if (pathname !== "/") {
        if (lastSection !== null) {
          lastSection = null;
          setSectionHref(null);
        }
        return;
      }

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-nav-section]"),
      );
      if (sections.length === 0) return;

      const probe = window.innerHeight * 0.4;
      let current = sections[0].dataset.navSection ?? "/";

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= probe) {
          current = section.dataset.navSection ?? current;
        }
      }

      const doc = document.documentElement;
      if (window.innerHeight + y >= doc.scrollHeight - 2) {
        current = sections[sections.length - 1].dataset.navSection ?? current;
      }

      if (current !== lastSection) {
        lastSection = current;
        setSectionHref(current);
      }
    };

    const schedule = () => {
      if (rafId === 0) rafId = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  // Keep the shrinking header's end width matched to the nav pill width and
  // its clipping row matched to the full container width.
  useEffect(() => {
    const bar = barRef.current;
    const nav = navRef.current;
    const shell = bar?.parentElement;
    if (!bar || !nav || !shell) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const style = window.getComputedStyle(shell);
      const fullWidth =
        shell.clientWidth -
        parseFloat(style.paddingLeft || "0") -
        parseFloat(style.paddingRight || "0");
      const compactWidth = nav.getBoundingClientRect().width;

      bar.style.setProperty("--navbar-expanded-width", `${fullWidth}px`);
      bar.style.setProperty("--navbar-compact-width", `${compactWidth}px`);
    };

    const schedule = () => {
      if (rafId === 0) rafId = requestAnimationFrame(update);
    };

    schedule();

    const observer = new ResizeObserver(schedule);
    observer.observe(shell);
    observer.observe(nav);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  // Close the mobile menu whenever navigation completes.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  // Menu behaviour: scroll lock, initial focus, focus trap, Escape, restore.
  useEffect(() => {
    if (!menuOpen) return;

    const panel = menuRef.current;
    const trigger = triggerRef.current;
    const previousOverflow = document.documentElement.style.overflow;

    document.documentElement.style.overflow = "hidden";
    stopSmoothScroll();

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = previousOverflow;
      startSmoothScroll();
      trigger?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background via-background/75 to-transparent transition-opacity duration-500",
          compact && "lg:opacity-70",
        )}
      />
      <div className="container-shell relative pt-3 sm:pt-4">
        <div
          ref={barRef}
          data-compact={compact ? "true" : "false"}
          className={cn(
            "pointer-events-auto relative mx-auto h-16 w-[var(--navbar-expanded-width,100%)] overflow-hidden rounded-full border backdrop-blur-xl transition-[width,height,background-color,border-color,box-shadow,backdrop-filter] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:data-[compact=true]:h-[46px] lg:data-[compact=true]:w-[var(--navbar-compact-width,100%)]",
            solid
              ? "border-line-strong bg-glass-strong shadow-[var(--shadow-card)]"
              : "border-line bg-glass shadow-[0_18px_50px_-32px_var(--accent-glow)]",
          )}
        >
          <div className="absolute left-1/2 top-1/2 flex h-16 w-[var(--navbar-expanded-width,100%)] -translate-x-1/2 -translate-y-1/2 items-center justify-between gap-3 px-3 pl-4 sm:gap-6 sm:px-4 sm:pl-5">
            <Link
              href="/"
              aria-label="Abdullah Zafar — Home"
              inert={collapsed ? true : undefined}
              aria-hidden={collapsed || undefined}
              className="group relative z-10 flex shrink-0 items-center gap-2.5 rounded-full"
            >
              <OrbitMark />
              <span className="flex items-baseline">
                <span className="font-serif text-[1.55rem] italic leading-none tracking-[-0.01em] text-foreground">
                  Abdullah
                </span>
                <span className="font-serif text-[1.55rem] italic leading-none text-accent transition-colors duration-300 group-hover:text-[var(--coral)]">
                  .
                </span>
              </span>
            </Link>

            <nav
              ref={navRef}
              aria-label="Primary"
              className={cn(
                "absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 rounded-full border p-1 transition-[background-color,border-color,box-shadow] duration-500 lg:flex",
                collapsed
                  ? "border-transparent bg-transparent shadow-none"
                  : "border-line bg-tint",
              )}
            >
              {siteConfig.navigation.map((item) => {
                const active = activeHref === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative isolate rounded-full px-4 py-2 text-[13px] font-medium tracking-[-0.005em] transition-colors duration-300",
                      active
                        ? "text-foreground"
                        : "text-muted hover:text-foreground",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full border border-line bg-surface shadow-[0_8px_22px_-14px_var(--accent-glow)]"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 34 }
                        }
                      />
                    ) : null}
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div
              className="hidden items-center gap-2 lg:flex"
              inert={collapsed ? true : undefined}
              aria-hidden={collapsed || undefined}
            >
              <ThemeToggle />
              <Button asChild size="sm" className="h-10 px-5">
                <Link href="/contact">
                  Let&apos;s talk
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div
              className={cn(
                "items-center gap-2 lg:hidden",
                menuOpen ? "hidden" : "flex",
              )}
            >
              <ThemeToggle className="size-10 border-line-strong bg-tint" />
              <button
                ref={triggerRef}
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMenuOpen(true)}
                className="inline-flex size-10 items-center justify-center rounded-full border border-line-strong bg-tint text-foreground transition-colors hover:border-accent/55 hover:text-accent-text"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            ref={menuRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            className="pointer-events-auto fixed inset-0 z-[70] flex h-dvh flex-col overflow-hidden bg-background lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(72%_50%_at_86%_0%,var(--gravity-glow-1),transparent_70%),radial-gradient(64%_46%_at_8%_100%,var(--gravity-glow-2),transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent"
            />

            <div className="container-shell relative flex h-20 shrink-0 items-center justify-between border-b border-line">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                aria-label="Abdullah Zafar — Home"
                className="flex items-center gap-2.5"
              >
                <OrbitMark />
                <span className="flex items-baseline">
                  <span className="font-serif text-[1.65rem] leading-none italic text-foreground">
                    Abdullah
                  </span>
                  <span className="font-serif text-[1.65rem] leading-none italic text-accent">
                    .
                  </span>
                </span>
              </Link>

              <div className="flex items-center gap-2">
                <ThemeToggle className="size-11 border-line-strong bg-tint" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-tint text-foreground transition-colors hover:border-accent/55 hover:text-accent-text"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <nav
              aria-label="Mobile"
              className="container-shell relative flex min-h-0 flex-1 flex-col gap-0 overflow-y-auto py-6"
            >
              <div className="my-auto">
                {siteConfig.navigation.map((item, index) => {
                const active = activeHref === item.href;

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.5,
                      delay: shouldReduceMotion ? 0 : 0.05 + index * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-center justify-between gap-4 border-b border-line py-4 sm:py-5"
                    >
                      <span className="flex items-baseline gap-4 sm:gap-5">
                        <span className="font-mono text-[10px] tracking-[0.2em] text-accent-text">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "display-title text-4xl transition-colors sm:text-5xl",
                            active
                              ? "text-foreground"
                              : "text-muted group-hover:text-foreground",
                          )}
                        >
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-text"
                      />
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : 0.34,
                }}
                className="mt-5"
              >
                <Link
                  href={siteConfig.secondaryNavigation[0].href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent-text"
                >
                  {siteConfig.secondaryNavigation[0].label}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </motion.div>
              </div>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="container-shell relative shrink-0 border-t border-line py-5"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  Full-Stack Developer
                </p>
                <div className="flex items-center gap-2">
                  {hasConfiguredValue(github) ? (
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-tint text-muted transition-colors hover:border-accent/45 hover:bg-hover hover:text-foreground"
                    >
                      <GithubIcon className="size-4" />
                    </a>
                  ) : null}
                  {hasConfiguredValue(linkedin) ? (
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-tint text-muted transition-colors hover:border-accent/45 hover:bg-hover hover:text-foreground"
                    >
                      <LinkedinIcon className="size-4" />
                    </a>
                  ) : null}
                  {hasConfiguredValue(email) ? (
                    <a
                      href={`mailto:${email}`}
                      aria-label="Email"
                      className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-tint text-muted transition-colors hover:border-accent/45 hover:bg-hover hover:text-foreground"
                    >
                      <Mail className="size-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>

              <Button asChild className="w-full" size="lg">
                <Link href="/contact" onClick={() => setMenuOpen(false)}>
                  Start a conversation
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
