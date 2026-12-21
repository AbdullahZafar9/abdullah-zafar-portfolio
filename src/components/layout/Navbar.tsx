"use client";

import { useEffect, useRef, useState } from "react";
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

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = usePrefersReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const onHome = pathname === "/";
  const solid = scrolled || !onHome || menuOpen;
  const github = siteConfig.social.github;
  const linkedin = siteConfig.social.linkedin;
  const email = siteConfig.email;

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((previous) => (previous === next ? previous : next));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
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
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
        solid
          ? "border-line bg-background/72 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="container-shell flex h-20 items-center justify-between gap-4 sm:gap-6">
        <Link
          href="/"
          aria-label="Abdullah Zafar — Home"
          className="group relative z-10 flex items-baseline rounded-sm"
        >
          <span className="font-serif text-[1.7rem] leading-none italic tracking-[-0.01em] text-foreground">
            Abdullah
          </span>
          <span className="font-serif text-[1.7rem] leading-none italic text-accent transition-colors duration-300 group-hover:text-blue">
            .
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navigation.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[13.5px] font-medium tracking-[-0.005em] transition-colors duration-300",
                  active
                    ? "text-foreground"
                    : "text-muted hover:text-foreground",
                )}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-4 -bottom-[9px] h-px bg-gradient-to-r from-accent via-blue to-violet"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <Button asChild size="sm" variant="outline" className="h-10 px-5">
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
          <ThemeToggle className="size-11" />
          <button
            ref={triggerRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-glass text-foreground transition-colors hover:border-accent/50 hover:bg-glass-strong"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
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
            className="fixed inset-0 z-[60] flex h-dvh flex-col overflow-hidden bg-background lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_80%_0%,var(--ambient-1),transparent_72%),radial-gradient(60%_45%_at_10%_100%,var(--ambient-2),transparent_72%)] opacity-70"
            />

            <div className="container-shell relative flex h-20 shrink-0 items-center justify-between border-b border-line">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                aria-label="Abdullah Zafar — Home"
                className="flex items-baseline"
              >
                <span className="font-serif text-[1.7rem] leading-none italic text-foreground">
                  Abdullah
                </span>
                <span className="font-serif text-[1.7rem] leading-none italic text-accent">
                  .
                </span>
              </Link>

              <div className="flex items-center gap-2">
                <ThemeToggle className="size-11" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-glass text-foreground transition-colors hover:border-accent/50 hover:bg-glass-strong"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <nav
              aria-label="Mobile"
              className="container-shell relative flex min-h-0 flex-1 flex-col justify-center gap-0 overflow-y-auto py-6"
            >
              {siteConfig.navigation.map((item, index) => {
                const active = isActivePath(pathname, item.href);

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
                        <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                          0{index + 1}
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
