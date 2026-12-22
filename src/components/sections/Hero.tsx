"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import { profileHighlights } from "@/data/profile";
import { hasConfiguredValue, siteConfig } from "@/data/site";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export function Hero() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const cvUrl = siteConfig.cvUrl;
  const github = siteConfig.social.github;
  const linkedin = siteConfig.social.linkedin;

  const fadeUp = (delay: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.8,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  const lineReveal = (delay: number) => ({
    initial: shouldReduceMotion ? false : { y: "116%" },
    animate: { y: "0%" },
    transition: {
      duration: 1.05,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="hero"
      data-nav-section="/"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20 sm:pt-24"
    >
      {/* Local scrims keep copy sharp while the global Antigravity field stays
          visible on the open side of the layout. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="hero-mobile-scrim absolute inset-0 md:hidden" />
        <div className="hero-field-fade absolute inset-0 hidden md:block" />
      </div>

      <div className="container-shell relative z-10 flex flex-1 items-center py-14 sm:py-16 lg:py-20">
        <div className="grid w-full gap-12 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
          <div className="lg:col-span-8">
            <motion.div {...fadeUp(0.08)} className="flex items-center gap-4">
              <span className="relative inline-flex size-14 shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface shadow-[var(--avatar-shadow)]">
                <Image
                  src="/images/profile/abdullah-zafar.webp"
                  alt="Abdullah Zafar"
                  width={112}
                  height={112}
                  priority
                  className="size-full object-cover object-[50%_22%]"
                />
              </span>

              <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-foreground-secondary">
                <span
                  aria-hidden="true"
                  className="relative flex size-2 items-center justify-center"
                >
                  <span className="absolute size-2 rounded-full bg-accent/35" />
                  <span className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent-glow)]" />
                </span>
                Full-Stack Developer
                <span
                  aria-hidden="true"
                  className="hidden h-px w-10 bg-line-strong sm:block"
                />
                <span className="hidden text-muted sm:inline">
                  Computer Science Graduate
                </span>
              </p>
            </motion.div>

            <h1
              id="hero-title"
              aria-label="Building digital experiences that make an impact."
              className="display-title hero-title-shadow mt-7 text-[clamp(2.45rem,6.4vw,5.75rem)] text-foreground"
            >
              <span aria-hidden="true" className="block">
                <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                  <motion.span {...lineReveal(0.16)} className="block">
                    Building digital
                  </motion.span>
                </span>
                <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                  <motion.span {...lineReveal(0.25)} className="block">
                    experiences that
                  </motion.span>
                </span>
                <span className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
                  <motion.span {...lineReveal(0.34)} className="block">
                    make an{" "}
                    <span className="serif-accent text-gradient pr-[0.06em]">
                      impact.
                    </span>
                  </motion.span>
                </span>
              </span>
            </h1>

            <motion.p
              {...fadeUp(0.58)}
              className="mt-7 max-w-xl text-base leading-relaxed text-foreground-secondary sm:mt-8 sm:text-lg sm:leading-[1.7]"
            >
              Computer Science graduate building modern web applications,
              scalable platforms, and interactive digital experiences.
            </motion.p>

            <motion.div
              {...fadeUp(0.7)}
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
            >
              <Button asChild size="lg" className="group w-full sm:w-auto">
                <Link href="/projects">
                  Explore My Work
                  <ArrowUpRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </Button>

              {hasConfiguredValue(cvUrl) ? (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  <a href={cvUrl} download>
                    Download CV
                    <Download aria-hidden="true" />
                  </a>
                </Button>
              ) : null}

              {hasConfiguredValue(github) || hasConfiguredValue(linkedin) ? (
                <div className="flex items-center gap-2 sm:ml-1">
                  {hasConfiguredValue(github) ? (
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Abdullah Zafar on GitHub"
                      className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-glass text-muted backdrop-blur-md transition-colors hover:border-accent/50 hover:bg-hover hover:text-foreground"
                    >
                      <GithubIcon className="size-4" />
                    </a>
                  ) : null}
                  {hasConfiguredValue(linkedin) ? (
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Abdullah Zafar on LinkedIn"
                      className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-glass text-muted backdrop-blur-md transition-colors hover:border-accent/50 hover:bg-hover hover:text-foreground"
                    >
                      <LinkedinIcon className="size-4" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </motion.div>
          </div>

          <motion.aside
            {...fadeUp(0.82)}
            aria-label="At a glance"
            className="lg:col-span-4"
          >
            <div className="glass-panel relative overflow-hidden rounded-[1.75rem] p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
              />

              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow text-accent-text">At a glance</p>
                <span aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-[var(--violet)]" />
                  <span className="size-1.5 rounded-full bg-[var(--coral)]" />
                  <span className="size-1.5 rounded-full bg-[var(--blue)]" />
                </span>
              </div>

              <ul className="mt-4">
                {profileHighlights.map((item, index) => (
                  <li
                    key={item.label}
                    className="border-t border-line py-4 first:border-t-0 first:pt-2 last:pb-0"
                  >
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
          </motion.aside>
        </div>
      </div>

      <motion.div
        {...fadeUp(0.92)}
        className="container-shell relative z-10 pb-6 sm:pb-8"
      >
        <div className="flex items-center justify-between gap-6 border-t border-line pt-5">
          <a
            href="#work"
            className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-foreground"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-full border border-line-strong transition-colors group-hover:border-accent/50 group-hover:text-foreground">
              <ArrowDown
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </span>
            Scroll to explore
          </a>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-muted sm:block">
            Portfolio / 2026
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
