import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
} from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactCta } from "@/components/sections/ContactCta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Experience",
  description:
    "Professional experience and education: Abdullah Zafar's Full-Stack Web Development Internship at DATHEON and BS Computer Science at Sir Syed CASE Institute of Technology.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Career"
        title={[
          "Experience",
          "and",
          "education,",
          {
            text: "grounded",
            className: "serif-accent text-gradient pr-[0.05em]",
          },
          "in",
          "practice.",
        ]}
        description="Professional full-stack work with a Computer Science foundation. Every role, responsibility, and technology listed here is verified."
      />

      <section
        aria-labelledby="experience-heading"
        className="relative border-b border-line"
      >
        <div className="container-shell section-y">
          <div className="flex items-end justify-between gap-6">
            <div>
              <Reveal y={12}>
                <p className="eyebrow text-electric">Professional experience</p>
              </Reveal>
              <Reveal delay={0.05} y={16}>
                <h2
                  id="experience-heading"
                  className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.04em] text-foreground"
                >
                  Where I&apos;ve worked.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1} y={12} className="hidden sm:block">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {String(experience.length).padStart(2, "0")}{" "}
                {experience.length === 1 ? "Role" : "Roles"}
              </span>
            </Reveal>
          </div>

          <div className="mt-12 sm:mt-16">
            {experience.map((role, index) => (
              <Reveal key={role.id} y={24}>
                <article className="grid gap-9 border-t border-line py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-electric">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px w-8 bg-line-strong"
                      />
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        {role.type}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-[3rem] italic leading-none tracking-[-0.015em] text-foreground sm:text-[3.6rem]">
                      {role.company}
                      <span className="text-electric">.</span>
                    </h3>

                    <p className="mt-4 text-lg font-semibold tracking-[-0.02em] text-foreground">
                      {role.role}
                    </p>

                    <div className="mt-5 space-y-2.5 text-sm text-muted">
                      <p className="flex items-center gap-2.5">
                        <CalendarDays
                          aria-hidden="true"
                          className="size-4 shrink-0 text-electric/80"
                        />
                        <time dateTime={role.period.start}>
                          {role.period.label}
                        </time>
                      </p>
                      {role.certificateId ? (
                        <p className="flex items-center gap-2.5">
                          <BadgeCheck
                            aria-hidden="true"
                            className="size-4 shrink-0 text-electric/80"
                          />
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                            Credential {role.certificateId}
                          </span>
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="max-w-2xl text-lg leading-[1.65] tracking-[-0.015em] text-foreground/90 sm:text-xl">
                      {role.summary}
                    </p>

                    <h4 className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-electric">
                      Responsibilities
                    </h4>
                    <ul className="mt-4 grid gap-x-10 gap-y-3.5 sm:grid-cols-2">
                      {role.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex gap-3 text-[15px] leading-relaxed text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-electric"
                          />
                          {responsibility}
                        </li>
                      ))}
                    </ul>

                    <h4 className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-electric">
                      Technologies
                    </h4>
                    <ul
                      aria-label={`Technologies used at ${role.company}`}
                      className="mt-4 flex flex-wrap gap-2"
                    >
                      {role.technologies.map((technology) => (
                        <li key={technology}>
                          <Badge>{technology}</Badge>
                        </li>
                      ))}
                    </ul>

                    {role.evaluation ||
                    role.verificationUrl ||
                    (role.documents && role.documents.length > 0) ? (
                      <div className="mt-8 rounded-2xl border border-line bg-white/[0.018] p-6 sm:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
                          <div>
                            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric">
                              Verified evaluation
                            </h4>
                            {role.evaluation ? (
                              <>
                                <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                  <span className="text-3xl font-medium tracking-[-0.04em] text-foreground">
                                    {role.evaluation.score}
                                  </span>
                                  <span className="text-sm font-semibold text-electric">
                                    {role.evaluation.grade}
                                  </span>
                                </p>
                                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                                  {role.evaluation.detail}
                                </p>
                              </>
                            ) : null}
                          </div>

                          {role.verificationUrl ? (
                            <a
                              href={role.verificationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-electric"
                            >
                              Verify credential
                              <ExternalLink
                                aria-hidden="true"
                                className="size-3.5"
                              />
                            </a>
                          ) : null}
                        </div>

                        {role.evaluation &&
                        role.evaluation.breakdown.length > 0 ? (
                          <dl className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                            {role.evaluation.breakdown.map((item) => (
                              <div
                                key={item.label}
                                className="bg-[#06090d] px-4 py-3.5"
                              >
                                <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                                  {item.label}
                                </dt>
                                <dd className="mt-1.5 text-base font-semibold tracking-[-0.02em] text-foreground">
                                  {item.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        ) : null}

                        {role.documents && role.documents.length > 0 ? (
                          <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                            {role.documents.map((document) => (
                              <li key={document.href}>
                                <a
                                  href={document.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 font-medium text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-foreground"
                                >
                                  <FileText
                                    aria-hidden="true"
                                    className="size-3.5"
                                  />
                                  {document.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="education-heading" className="relative">
        <div className="container-shell section-y">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Reveal y={12}>
                <p className="eyebrow text-electric">Education</p>
              </Reveal>
              <Reveal delay={0.05} y={16}>
                <h2
                  id="education-heading"
                  className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.04em] text-foreground"
                >
                  Academic foundation.
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              {education.map((item, index) => (
                <Reveal key={item.id} delay={0.08 + index * 0.06} y={22}>
                  <article className="rounded-2xl border border-line bg-white/[0.018] p-7 sm:p-9">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <span
                          aria-hidden="true"
                          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-electric/25 bg-electric/[0.06] text-electric"
                        >
                          <GraduationCap className="size-5" />
                        </span>
                        <div>
                          <h3 className="text-xl font-semibold leading-snug tracking-[-0.025em] text-foreground sm:text-2xl">
                            {item.degree}
                          </h3>
                          <p className="mt-1.5 text-[15px] text-muted">
                            {item.institution}
                          </p>
                          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                            <MapPin
                              aria-hidden="true"
                              className="size-3.5 text-electric/70"
                            />
                            {item.location}
                          </p>
                        </div>
                      </div>

                      {item.period ? (
                        <Badge variant="outline" className="shrink-0">
                          {item.period}
                        </Badge>
                      ) : null}
                    </div>

                    {item.details && item.details.length > 0 ? (
                      <ul className="mt-7 space-y-3 border-t border-line pt-6">
                        {item.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex gap-3 text-[15px] leading-relaxed text-muted"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-electric"
                            />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                </Reveal>
              ))}

              <Reveal delay={0.14} y={16}>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Button asChild variant="outline" className="group">
                    <Link href="/about">
                      More about Abdullah
                      <ArrowUpRight
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" className="group">
                    <Link href="/certifications">
                      View certifications
                      <ArrowUpRight
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
