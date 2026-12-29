import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Compass,
  GraduationCap,
  Layers,
  UserRound,
} from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactCta } from "@/components/sections/ContactCta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "About Abdullah Zafar: Full-Stack Developer and Computer Science graduate building SaaS marketplaces, editorial platforms, dining applications, and ML-powered mobile apps.",
  path: "/about",
});

const facts = [
  {
    icon: UserRound,
    label: "Role",
    value: siteConfig.role,
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: education[0]?.degree ?? "BS Computer Science",
    detail: education[0]
      ? `${education[0].institution} · ${education[0].period ?? education[0].location}`
      : undefined,
  },
  {
    icon: BriefcaseBusiness,
    label: "Experience",
    value: experience[0]?.role ?? "Full-Stack Web Development Intern",
    detail: experience[0]
      ? `${experience[0].company} · ${experience[0].period.label}`
      : undefined,
  },
  {
    icon: Layers,
    label: "Projects",
    value: `${projects.length} verified builds`,
    detail: "Web platforms, SaaS, dining, and mobile ML",
  },
  {
    icon: Compass,
    label: "Focus",
    value: "Full-stack web & mobile",
    detail: "Next.js, PostgreSQL, Supabase, Flutter",
  },
];

export default function AboutPage() {
  const role = experience[0];

  return (
    <>
      <PageHeader
        eyebrow="About"
        title={[
          "A",
          "computer",
          "science",
          "foundation,",
          {
            text: "applied",
            className: "serif-accent text-gradient pr-[0.05em]",
          },
          "across",
          "the",
          "stack.",
        ]}
        description="I'm Abdullah Zafar, a Full-Stack Developer and Computer Science graduate. I build web applications, scalable platforms, and interactive digital experiences."
      />

      <section aria-labelledby="story-heading" className="relative border-b border-line">
        <div className="container-shell section-y">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal y={16}>
                <p className="eyebrow text-electric">Profile</p>
              </Reveal>

              <Reveal delay={0.05} y={20}>
                <h2
                  id="story-heading"
                  className="mt-6 text-[clamp(1.8rem,3.5vw,2.85rem)] font-medium leading-[1.22] tracking-[-0.035em] text-foreground"
                >
                  I work where interface, data, and real-time behaviour meet —
                  from multi-tenant SaaS platforms and editorial sites to
                  mobile apps with applied machine learning.
                </h2>
              </Reveal>

              <Reveal delay={0.1} y={18}>
                <div className="mt-8 max-w-2xl space-y-5 text-[15px] leading-[1.85] text-muted sm:text-base">
                  <p>
                    My project work spans four builds. SingleCart is a
                    multi-tenant SaaS marketplace built on Supabase Auth,
                    PostgreSQL, Row-Level Security, role-based authorization,
                    and real-time updates, pairing an editorial Galleria
                    storefront with a unified cross-store cart and cart-level
                    tracking. Vignette is a photography and editorial archive that
                    pairs scroll-driven motion with a living darkroom backdrop of
                    film grain, warm light leaks, and a custom fluid cursor over
                    Cloudinary-delivered media. Urban Bites is a cafe and dining platform built
                    with React, React Router, and Supabase, spanning
                    configurable menu ordering, dine-in and takeaway checkout,
                    table booking, and a real-time barista admin dashboard
                    protected by Supabase Auth and Row-Level Security. Skin
                    Vision is a
                    Flutter mobile application integrating Firebase, an AI
                    inference API, image processing, AES encryption, and
                    geolocation.
                  </p>
                  <p>
                    Alongside those projects, I completed a Full-Stack Web
                    Development Internship at DATHEON, where I developed
                    full-stack features with Next.js, React, TypeScript, and
                    PostgreSQL, worked with REST API integrations, built
                    responsive UI components, and contributed to interactive
                    task-management workflows and geolocation-based data
                    dashboards.
                  </p>
                  <p>
                    My Computer Science degree from Sir Syed CASE Institute of
                    Technology, Islamabad (Sep 2021 – Sep 2025), provides the
                    foundation underneath that work — including Skin Vision,
                    my final-year project.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.16} y={16}>
                <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                  <Button asChild className="group">
                    <Link href="/projects">
                      Explore projects
                      <ArrowUpRight
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="group">
                    <Link href="/contact">
                      Get in touch
                      <ArrowUpRight
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <Reveal delay={0.06} y={22}>
                <figure className="glass-panel overflow-hidden rounded-2xl">
                  <div className="relative aspect-square overflow-hidden bg-background-secondary">
                    <Image
                      src="/images/profile/abdullah-zafar.webp"
                      alt="Portrait of Abdullah Zafar"
                      width={1000}
                      height={1000}
                      sizes="(min-width: 1024px) 34vw, 100vw"
                      className="size-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-4 border-t border-line px-5 py-4">
                    <span className="text-sm font-semibold tracking-[-0.01em] text-foreground">
                      Abdullah Zafar
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Islamabad, Pakistan
                    </span>
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal delay={0.1} y={22}>
                <div className="surface-card rounded-2xl p-6 sm:p-8">
                  <p className="eyebrow">At a glance</p>

                  <dl className="mt-7 space-y-6">
                    {facts.map((fact) => {
                      const Icon = fact.icon;
                      return (
                        <div key={fact.label} className="flex gap-4">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-electric/20 bg-electric/[0.05] text-electric"
                          >
                            <Icon className="size-4" />
                          </span>
                          <div>
                            <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                              {fact.label}
                            </dt>
                            <dd className="mt-1 text-[15px] font-semibold leading-snug tracking-[-0.015em] text-foreground">
                              {fact.value}
                            </dd>
                            {fact.detail ? (
                              <dd className="mt-0.5 text-sm leading-relaxed text-muted">
                                {fact.detail}
                              </dd>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="toolkit-heading" className="relative border-b border-line">
        <div className="container-shell section-y">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <Reveal y={12}>
                <p className="eyebrow text-electric">Toolkit</p>
              </Reveal>
              <Reveal delay={0.05} y={16}>
                <h2
                  id="toolkit-heading"
                  className="mt-4 max-w-2xl text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.04em] text-foreground"
                >
                  Technologies I&apos;ve worked with.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1} y={14} className="shrink-0">
              <Link
                href="/experience"
                className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                See where I applied them
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Reveal>
          </div>

          <div className="mt-11 border-t border-line sm:mt-14">
            {skillGroups.map((group, index) => (
              <Reveal key={group.id} delay={index * 0.04} y={16}>
                <article className="grid gap-5 border-b border-line py-8 lg:grid-cols-12 lg:gap-10 lg:py-10">
                  <div className="lg:col-span-1">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-electric">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="lg:col-span-5">
                    <h3 className="text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-2xl">
                      {group.title}
                    </h3>
                    <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-muted">
                      {group.description}
                    </p>
                  </div>
                  <ul
                    aria-label={`${group.title} technologies`}
                    className="flex flex-wrap content-start gap-2 lg:col-span-6"
                  >
                    {group.items.map((item) => (
                      <li key={item}>
                        <Badge>{item}</Badge>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="next-heading" className="relative border-b border-line">
        <div className="container-shell section-y">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <Reveal y={12}>
                <p className="eyebrow text-electric">Currently</p>
              </Reveal>
              <Reveal delay={0.05} y={18}>
                <h2
                  id="next-heading"
                  className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.04em] text-foreground"
                >
                  Open to building{" "}
                  <span className="serif-accent text-gradient pr-[0.04em]">
                    what&apos;s next.
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={0.1} y={16}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                  {role
                    ? `Most recently, I worked as a ${role.role} at ${role.company}.`
                    : "I'm always interested in thoughtful full-stack and mobile work."}{" "}
                  If you have a role, project, or collaboration in mind, let&apos;s
                  talk.
                </p>
              </Reveal>
            </div>
            <Reveal
              delay={0.12}
              y={16}
              className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end"
            >
              <Button asChild size="lg" className="group">
                <Link href="/contact">
                  Start a conversation
                  <ArrowUpRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/experience">View experience</Link>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
