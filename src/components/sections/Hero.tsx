"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

import { ParticleBackground } from "@/components/animations/ParticleBackground";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import { hasConfiguredValue, siteConfig } from "@/data/site";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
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
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20"
    >
      <ParticleBackground
        particleCount={5600}
        intensity={1.02}
        opacity={0.96}
        interactionStrength={1.05}
        speed={1}
        className="z-0"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,4,5,0.78)_0%,rgba(3,4,5,0.28)_24%,rgba(3,4,5,0.12)_52%,rgba(3,4,5,0.88)_100%)] md:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(3,4,5,0.94)_0%,rgba(3,4,5,0.87)_36%,rgba(3,4,5,0.6)_54%,rgba(3,4,5,0.22)_72%,rgba(3,4,5,0.05)_90%,rgba(3,4,5,0)_100%)] md:block" />
        <div className="absolute inset-0 bg-[radial-gradient(130%_100%_at_52%_44%,transparent_48%,rgba(3,4,5,0.44)_100%)]" />
      </div>

      <div className="container-shell relative z-10 flex flex-1 items-center py-16 sm:py-20 lg:py-24">
        <div className="w-full max-w-[60rem]">
          <motion.div
            {...fadeUp(0.08)}
            className="flex items-center gap-4"
          >
            <span className="relative inline-flex size-14 shrink-0 overflow-hidden rounded-full border border-white/20 bg-white shadow-[0_10px_30px_-10px_rgba(0,229,255,0.5)]">
              <Image
                src="/images/profile/abdullah-zafar.webp"
                alt="Abdullah Zafar"
                width={112}
                height={112}
                priority
                className="size-full object-cover object-[50%_22%]"
              />
            </span>

            <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-foreground/85">
              <span
                aria-hidden="true"
                className="relative flex size-2 items-center justify-center"
              >
                <span className="absolute size-2 rounded-full bg-electric/35" />
                <span className="size-1.5 rounded-full bg-electric shadow-[0_0_12px_rgba(0,229,255,0.95)]" />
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
            className="display-title mt-7 text-[clamp(2.5rem,8.1vw,6.95rem)] text-foreground [text-shadow:0_2px_32px_rgba(3,4,5,0.55)]"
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
            className="mt-7 max-w-xl text-base leading-relaxed text-[#b3bbc6] sm:mt-8 sm:text-lg sm:leading-[1.7]"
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
                    className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-muted transition-colors hover:border-white/30 hover:text-foreground"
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
                    className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-muted transition-colors hover:border-white/30 hover:text-foreground"
                  >
                    <LinkedinIcon className="size-4" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </motion.div>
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
            <span className="inline-flex size-8 items-center justify-center rounded-full border border-line-strong transition-colors group-hover:border-white/30">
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
