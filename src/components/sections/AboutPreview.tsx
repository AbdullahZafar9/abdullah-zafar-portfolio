import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Button } from "@/components/ui/button";
import { profileHighlights } from "@/data/profile";

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-1/4 size-[34rem] rounded-full bg-electric/[0.055] blur-[130px]"
      />

      <div className="container-shell section-y relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="About"
              title={[
                "A",
                "full-stack",
                "foundation,",
                {
                  text: "built",
                  className: "serif-accent text-gradient pr-[0.05em]",
                },
                "across",
                "platforms.",
              ]}
              titleClassName="text-[clamp(2.2rem,4.2vw,4rem)]"
            />

            <Reveal delay={0.18} className="mt-9">
              <Button asChild variant="outline" className="group">
                <Link href="/about">
                  More about me
                  <ArrowUpRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </Button>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal y={22}>
              <p className="text-[1.65rem] leading-[1.45] tracking-[-0.025em] text-foreground sm:text-[2rem]">
                I&apos;m Abdullah Zafar, a Computer Science graduate and
                Full-Stack Developer. My work spans multi-tenant SaaS
                marketplaces, media-rich editorial platforms, dining
                applications, and ML-powered mobile apps.
              </p>
            </Reveal>

            <Reveal delay={0.1} y={18}>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted">
                Through my internship at DATHEON, I developed full-stack
                features with Next.js, React, TypeScript, and PostgreSQL,
                integrated REST APIs, built responsive UI components, and
                worked on interactive task-management workflows and
                geolocation-based data dashboards.
              </p>
            </Reveal>

            <div className="mt-11 grid border-y border-line sm:grid-cols-3">
              {profileHighlights.map((item, index) => (
                <Reveal
                  key={item.label}
                  delay={0.14 + index * 0.06}
                  y={18}
                  className="flex h-full flex-col gap-2 border-t border-line py-6 first:border-t-0 sm:border-l sm:border-t-0 sm:px-5 sm:first:border-l-0 sm:first:pl-0"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric/80">
                    {item.label}
                  </span>
                  <span className="text-[15px] font-semibold leading-snug tracking-[-0.015em] text-foreground">
                    {item.value}
                  </span>
                  <span className="text-xs leading-relaxed text-muted">
                    {item.detail}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;
