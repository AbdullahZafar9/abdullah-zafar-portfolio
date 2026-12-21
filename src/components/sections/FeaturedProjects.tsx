"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    let cancelled = false;
    let media:
      | {
          add: (query: string, callback: () => void | (() => void)) => void;
          revert: () => void;
        }
      | undefined;

    const setup = async () => {
      const [gsapModule, scrollTriggerModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled) return;

      const gsap = gsapModule.gsap;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;

      gsap.registerPlugin(ScrollTrigger);

      media = gsap.matchMedia() as unknown as {
        add: (query: string, callback: () => void | (() => void)) => void;
        revert: () => void;
      };

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          // Marking the track only after GSAP is ready keeps the default
          // stacked layout usable on mobile, with reduced motion, or no JS.
          track.dataset.enhanced = "true";

          const getDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth);

          const tween = gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => `+=${getDistance()}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Keyboard users tabbing to an off-screen panel bring it into view.
          const onFocusIn = (event: FocusEvent) => {
            const target = event.target as HTMLElement | null;
            const panel = target?.closest<HTMLElement>("[data-project-panel]");
            const trigger = tween.scrollTrigger;
            if (!panel || !trigger) return;

            const distance = getDistance();
            if (distance <= 0) return;

            const styles = window.getComputedStyle(track);
            const paddingLeft = Number.parseFloat(styles.paddingLeft) || 0;
            const panelLeft = panel.offsetLeft - paddingLeft - 8;
            const progress = Math.min(1, Math.max(0, panelLeft / distance));
            const targetScroll =
              trigger.start + (trigger.end - trigger.start) * progress;

            if (Math.abs(window.scrollY - targetScroll) > 4) {
              window.scrollTo(0, targetScroll);
            }
          };

          track.addEventListener("focusin", onFocusIn);
          ScrollTrigger.refresh();

          const refresh = () => ScrollTrigger.refresh();
          const onLoad = () => refresh();

          if (document.readyState === "complete") {
            refresh();
          } else {
            window.addEventListener("load", onLoad, { once: true });
          }

          void document.fonts?.ready.then(() => {
            if (!cancelled) ScrollTrigger.refresh();
          });

          return () => {
            track.removeEventListener("focusin", onFocusIn);
            window.removeEventListener("load", onLoad);
            delete track.dataset.enhanced;
            gsap.set(track, { clearProps: "transform" });
          };
        },
      );
    };

    void setup();

    return () => {
      cancelled = true;
      media?.revert();
    };
  }, []);

  return (
    <section id="work" className="relative border-t border-line">
      <div className="container-shell pb-10 pt-20 sm:pt-24 lg:pb-14 lg:pt-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <SectionHeading
            eyebrow="Selected Work"
            title={[
              "Four",
              "projects.",
              {
                text: "Four",
                className: "serif-accent text-gradient pr-[0.04em]",
              },
              "engineering",
              "problems.",
            ]}
            description="From a multi-tenant SaaS marketplace to an ML-powered mobile app, each build focuses on a different part of the stack."
            titleClassName="max-w-3xl"
          />

          <Reveal delay={0.18} className="shrink-0">
            <Button asChild variant="outline" className="group">
              <Link href="/projects">
                View all projects
                <ArrowUpRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>

      <div ref={pinRef} className="relative overflow-hidden">
        <div
          ref={trackRef}
          className="featured-track flex flex-col gap-16 px-5 pb-24 pt-6 sm:gap-20 sm:px-8 lg:px-12"
        >
          {projects.map((project, index) => (
            <article
              key={project.slug}
              data-project-panel
              className="w-full"
            >
              <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center xl:gap-12">
                <Link
                  href={`/projects/${project.slug}`}
                  aria-hidden="true"
                  tabIndex={-1}
                  className="group block rounded-[1.6rem]"
                >
                  <ProjectCover
                    name={project.name}
                    category={project.category}
                    focus={project.focus}
                    coverTheme={project.coverTheme}
                    coverImage={project.coverImage}
                    coverAlt={project.coverAlt}
                    index={`0${index + 1} / 0${projects.length}`}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.012]"
                  />
                </Link>

                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-electric">
                      0{index + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-6 bg-line-strong"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-[2.6rem] leading-none italic tracking-[-0.015em] text-foreground sm:text-[3.1rem]">
                    {project.name}
                    <span className="text-electric">.</span>
                  </h3>

                  {project.focus ? (
                    <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-accent-text">
                      {project.focus}
                    </p>
                  ) : null}

                  <p className="mt-5 text-[15px] leading-relaxed text-muted sm:text-base">
                    {project.summary}
                  </p>

                  <ul
                    aria-label="Technology stack"
                    className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5"
                  >
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-foreground-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="size-1 rounded-full bg-accent/80"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-electric"
                    >
                      Read case study
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}

          <div
            data-project-panel
            className="featured-end-panel flex w-full flex-col justify-center gap-5 lg:py-10"
          >
            <p className="eyebrow text-accent-text">The full picture</p>
            <h3 className="display-title text-4xl text-foreground xl:text-[3.25rem]">
              More detail lives inside each case study.
            </h3>
            <p className="text-[15px] leading-relaxed text-muted">
              Explore the complete project list, or get in touch to talk
              through the work.
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button asChild>
                <Link href="/projects">
                  View all projects
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;
