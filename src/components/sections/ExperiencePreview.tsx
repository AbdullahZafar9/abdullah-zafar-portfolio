import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { education } from "@/data/education";
import { experience } from "@/data/experience";

export function ExperiencePreview() {
  const role = experience[0];
  const degree = education[0];

  if (!role) return null;

  return (
    <section
      data-nav-section="/experience"
      className="surface-band relative border-t border-line"
    >
      <div className="container-shell section-y">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <SectionHeading
            eyebrow="Experience"
            title={[
              "Professional",
              "experience,",
              {
                text: "grounded",
                className: "serif-accent text-gradient pr-[0.05em]",
              },
              "in",
              "full-stack",
              "work.",
            ]}
            description="Hands-on full-stack development in a professional team, supported by a Computer Science foundation."
            titleClassName="max-w-3xl"
          />

          <Reveal delay={0.18} className="shrink-0">
            <Button asChild variant="outline" className="group">
              <Link href="/experience">
                Full experience
                <ArrowUpRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={24} className="mt-12 sm:mt-16">
          <article className="glass-panel rounded-2xl">
            <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-12 lg:gap-10 lg:p-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-electric">
                  {role.period.label}
                </p>
                <h3 className="mt-4 font-serif text-[2.75rem] italic leading-none tracking-[-0.01em] text-foreground sm:text-[3.25rem]">
                  {role.company}
                  <span className="text-electric">.</span>
                </h3>
                <p className="mt-4 text-base font-semibold tracking-[-0.01em] text-foreground">
                  {role.role}
                </p>
                <Badge className="mt-4">{role.type}</Badge>
              </div>

              <div className="lg:col-span-8">
                <p className="max-w-2xl text-lg leading-relaxed tracking-[-0.015em] text-foreground sm:text-xl">
                  {role.summary}
                </p>

                <ul className="mt-7 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                  {role.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-electric"
                      />
                      {responsibility}
                    </li>
                  ))}
                </ul>

                <ul
                  aria-label="Technologies used at DATHEON"
                  className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5"
                >
                  {role.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground-secondary"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal
          delay={0.12}
          y={16}
          className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3.5">
            <GraduationCap
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-electric"
            />
            <div>
              <p className="text-sm font-semibold text-foreground">
                {degree.degree}
              </p>
              <p className="mt-1 text-sm text-muted">
                {degree.institution}, {degree.location}
                {degree.period ? ` · ${degree.period}` : null}
              </p>
            </div>
          </div>

          <Link
            href="/certifications"
            className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            View certifications
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default ExperiencePreview;
