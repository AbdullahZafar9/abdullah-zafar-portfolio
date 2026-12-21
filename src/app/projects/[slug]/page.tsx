import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
} from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { GithubIcon } from "@/components/icons/brand-icons";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ContactCta } from "@/components/sections/ContactCta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, projectSlugs, projects } from "@/data/projects";
import { hasConfiguredValue } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return createPageMetadata({
    title: `${project.name} — ${project.category}`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    type: "article",
  });
}

function SectionBlock({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "grid gap-7 border-t border-line py-14 lg:grid-cols-12 lg:gap-12 lg:py-20",
        className,
      )}
    >
      <div className="lg:col-span-4">
        <p className="eyebrow text-electric">{eyebrow}</p>
        <h2 className="mt-4 text-2xl font-medium leading-[1.15] tracking-[-0.035em] text-foreground sm:text-[1.85rem]">
          {title}
        </h2>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}

/**
 * Shown only while the route resolves URL params during a client navigation.
 * The page itself is prerendered for every project slug at build time.
 */
function ProjectPageFallback() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="relative isolate min-h-[80svh] overflow-hidden"
    >
      <span className="sr-only">Loading project…</span>
      <div
        aria-hidden="true"
        className="atmosphere pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="container-shell relative pb-16 pt-28 sm:pt-36 lg:pt-40"
      >
        <div className="h-2.5 w-28 animate-pulse rounded-full bg-white/[0.08] motion-reduce:animate-none" />
        <div className="mt-12 h-2.5 w-44 animate-pulse rounded-full bg-electric/20 motion-reduce:animate-none" />
        <div className="mt-7 h-16 w-[72%] max-w-2xl animate-pulse rounded-2xl bg-white/[0.06] motion-reduce:animate-none sm:h-24" />
        <div className="mt-7 h-3.5 w-full max-w-md animate-pulse rounded-full bg-white/[0.05] motion-reduce:animate-none" />
        <div className="mt-12 aspect-[16/10] w-full animate-pulse rounded-[1.6rem] border border-line bg-white/[0.025] motion-reduce:animate-none sm:mt-16" />
      </div>
    </div>
  );
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectPageFallback />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { caseStudy } = project;
  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];
  const number = String(index + 1).padStart(2, "0");
  const hasDemo = hasConfiguredValue(project.links.demo);
  const hasGithub = hasConfiguredValue(project.links.github);

  const problem = caseStudy.problem ?? [];
  const objectives = caseStudy.objectives ?? [];
  const architecture = caseStudy.architecture ?? [];
  const implementation = caseStudy.implementation ?? [];
  const technicalDecisions = caseStudy.technicalDecisions ?? [];
  const challenges = caseStudy.challenges ?? [];
  const results = caseStudy.results ?? [];
  const futureImprovements = caseStudy.futureImprovements ?? [];
  const screenshots = caseStudy.screenshots ?? [];

  return (
    <>
      <article>
        <header className="relative isolate overflow-hidden border-b border-line pt-28 sm:pt-36 lg:pt-40">
          <div
            aria-hidden="true"
            className="atmosphere pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="surface-grid pointer-events-none absolute inset-0 opacity-60"
          />

          <div className="container-shell relative pb-12 sm:pb-16 lg:pb-20">
            <Reveal y={12}>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                />
                All projects
              </Link>
            </Reveal>

            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-8">
                <Reveal y={14}>
                  <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-foreground/80">
                    <span className="text-electric">{number}</span>
                    <span
                      aria-hidden="true"
                      className="h-px w-8 bg-line-strong"
                    />
                    {project.category}
                  </p>
                </Reveal>

                <Reveal y={26} delay={0.05}>
                  <h1 className="display-title mt-6 text-[clamp(3.3rem,10.5vw,8.5rem)] text-foreground">
                    {project.name}
                    <span className="text-electric">.</span>
                  </h1>
                </Reveal>
              </div>

              <Reveal delay={0.12} y={18} className="lg:col-span-4">
                <p className="text-base leading-relaxed text-muted sm:text-[17px]">
                  {project.tagline}
                </p>
              </Reveal>
            </div>

            {project.focus ? (
              <Reveal delay={0.16} y={14}>
                <p className="mt-8 inline-flex border-l border-electric/60 pl-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-electric/85">
                  Focus · {project.focus}
                </p>
              </Reveal>
            ) : null}

            <Reveal delay={0.12} y={26} className="mt-10 sm:mt-14">
              <ProjectCover
                name={project.name}
                category={project.category}
                focus={project.focus}
                coverTheme={project.coverTheme}
                coverImage={project.coverImage}
                coverAlt={project.coverAlt}
                className="mx-auto max-w-6xl shadow-[0_50px_120px_-60px_rgba(0,0,0,0.95)]"
                priority
              />
            </Reveal>

            <div className="mt-9 flex flex-col gap-7 border-t border-line pt-7 sm:mt-11 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Stack
                </p>
                <ul
                  aria-label={`${project.name} technology stack`}
                  className="mt-3.5 flex flex-wrap gap-2"
                >
                  {project.stack.map((item) => (
                    <li key={item}>
                      <Badge>{item}</Badge>
                    </li>
                  ))}
                </ul>
              </div>

              {hasDemo || hasGithub ? (
                <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                  {hasDemo ? (
                    <Button asChild>
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live demo
                        <ExternalLink aria-hidden="true" />
                      </a>
                    </Button>
                  ) : null}
                  {hasGithub ? (
                    <Button asChild variant="outline">
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GithubIcon className="size-4" />
                        View source
                      </a>
                    </Button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <div className="container-shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            <aside className="order-2 lg:order-1 lg:col-span-4 xl:col-span-3">
              <div className="border-t border-line pt-6 lg:sticky lg:top-28">
                <p className="eyebrow">Project snapshot</p>

                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Project
                    </dt>
                    <dd className="mt-1.5 text-sm text-foreground">
                      {project.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Category
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-foreground">
                      {project.category}
                    </dd>
                  </div>
                  {project.focus ? (
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                        Focus
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-foreground">
                        {project.focus}
                      </dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Highlights
                    </dt>
                    <dd className="mt-1.5 text-sm text-foreground">
                      {project.highlights.length} verified capabilities
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 border-t border-line pt-6">
                  <Link
                    href="/projects"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
                  >
                    Explore all projects
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </aside>

            <div className="order-1 lg:order-2 lg:col-span-8 xl:col-span-9">
              <section aria-labelledby="overview-heading">
                <Reveal y={16}>
                  <p className="eyebrow text-electric">Overview</p>
                  <h2
                    id="overview-heading"
                    className="mt-4 max-w-3xl text-[clamp(1.7rem,3.1vw,2.5rem)] font-medium leading-[1.16] tracking-[-0.035em] text-foreground"
                  >
                    {project.tagline}
                  </h2>
                </Reveal>

                <Reveal delay={0.08} y={16}>
                  <div className="mt-7 max-w-3xl space-y-5 text-[15px] leading-[1.8] text-muted sm:text-base">
                    {caseStudy.overview.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </Reveal>
              </section>

              <section
                aria-labelledby="built-heading"
                className="mt-14 border-t border-line pt-12 lg:mt-18"
              >
                <Reveal y={16}>
                  <p className="eyebrow text-electric">What was built</p>
                  <h2
                    id="built-heading"
                    className="mt-4 text-2xl font-medium leading-tight tracking-[-0.035em] text-foreground sm:text-[1.9rem]"
                  >
                    Capabilities in the verified build.
                  </h2>
                </Reveal>

                <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                  {project.highlights.map((highlight, highlightIndex) => (
                    <li
                      key={highlight.title}
                      className="bg-[#06090d] p-6 sm:p-7"
                    >
                      <Reveal delay={0.04 * (highlightIndex % 4)} y={14}>
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono text-[10px] tracking-[0.2em] text-electric">
                            {String(highlightIndex + 1).padStart(2, "0")}
                          </span>
                          <Check
                            aria-hidden="true"
                            className="size-4 text-electric/70"
                          />
                        </div>
                        <h3 className="mt-5 text-[17px] font-semibold leading-snug tracking-[-0.02em] text-foreground">
                          {highlight.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted">
                          {highlight.description}
                        </p>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </section>

              {problem.length > 0 || objectives.length > 0 ? (
                <SectionBlock
                  eyebrow="Context"
                  title="Problem and objectives."
                  className="mt-14 lg:mt-18"
                >
                  <div className="grid gap-8 sm:grid-cols-2">
                    {problem.length > 0 ? (
                      <div className="space-y-4 text-[15px] leading-relaxed text-muted">
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric">
                          Problem
                        </h3>
                        {problem.map((item) => (
                          <p key={item}>{item}</p>
                        ))}
                      </div>
                    ) : null}
                    {objectives.length > 0 ? (
                      <div>
                        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric">
                          Objectives
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {objectives.map((item) => (
                            <li
                              key={item}
                              className="flex gap-3 text-[15px] leading-relaxed text-muted"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 size-1 shrink-0 rounded-full bg-electric"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </SectionBlock>
              ) : null}

              {caseStudy.role ? (
                <SectionBlock eyebrow="Role" title={caseStudy.role.title}>
                  <p className="text-[15px] leading-relaxed text-muted sm:text-base">
                    {caseStudy.role.summary}
                  </p>
                  {caseStudy.role.responsibilities.length > 0 ? (
                    <ul className="mt-6 space-y-3">
                      {caseStudy.role.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-[15px] leading-relaxed text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1 shrink-0 rounded-full bg-electric"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </SectionBlock>
              ) : null}

              {architecture.length > 0 ? (
                <SectionBlock eyebrow="Architecture" title="How it fits together.">
                  <dl className="divide-y divide-line border-y border-line">
                    {architecture.map((item) => (
                      <div
                        key={item.layer}
                        className="grid gap-2 py-5 sm:grid-cols-[0.7fr_1.3fr] sm:gap-6"
                      >
                        <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-electric">
                          {item.layer}
                        </dt>
                        <dd className="text-[15px] leading-relaxed text-muted">
                          {item.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </SectionBlock>
              ) : null}

              {implementation.length > 0 ? (
                <SectionBlock
                  eyebrow="Implementation"
                  title="Details of the build."
                >
                  <div className="space-y-8">
                    {implementation.map((item) => (
                      <div key={item.title}>
                        <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-muted">
                          {item.description}
                        </p>
                        {item.details && item.details.length > 0 ? (
                          <ul className="mt-3 space-y-2">
                            {item.details.map((detail) => (
                              <li
                                key={detail}
                                className="flex gap-3 text-sm leading-relaxed text-muted"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 size-1 shrink-0 rounded-full bg-electric"
                                />
                                {detail}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </SectionBlock>
              ) : null}

              {technicalDecisions.length > 0 ? (
                <SectionBlock
                  eyebrow="Decisions"
                  title="Technical decisions."
                >
                  <div className="space-y-7">
                    {technicalDecisions.map((item) => (
                      <div key={item.title}>
                        <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-muted">
                          {item.rationale}
                        </p>
                      </div>
                    ))}
                  </div>
                </SectionBlock>
              ) : null}

              {challenges.length > 0 ? (
                <SectionBlock
                  eyebrow="Challenges"
                  title="Constraints and solutions."
                >
                  <div className="space-y-6">
                    {challenges.map((item) => (
                      <div
                        key={item.challenge}
                        className="grid gap-4 border-b border-line pb-6 last:border-b-0 last:pb-0 sm:grid-cols-2"
                      >
                        <div>
                          <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                            Challenge
                          </h3>
                          <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">
                            {item.challenge}
                          </p>
                        </div>
                        <div>
                          <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-electric">
                            Solution
                          </h3>
                          <p className="mt-2 text-[15px] leading-relaxed text-muted">
                            {item.solution}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionBlock>
              ) : null}

              {results.length > 0 ? (
                <SectionBlock eyebrow="Outcomes" title="Measured results.">
                  <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                    {results.map((item) => (
                      <div key={item.label} className="bg-[#06090d] p-6">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                          {item.label}
                        </dt>
                        <dd className="mt-3 text-3xl font-medium tracking-[-0.04em] text-foreground">
                          {item.value}
                        </dd>
                        {item.detail ? (
                          <dd className="mt-2 text-sm leading-relaxed text-muted">
                            {item.detail}
                          </dd>
                        ) : null}
                      </div>
                    ))}
                  </dl>
                </SectionBlock>
              ) : null}

              {futureImprovements.length > 0 ? (
                <SectionBlock
                  eyebrow="Roadmap"
                  title="Future improvements."
                >
                  <ul className="space-y-3">
                    {futureImprovements.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[15px] leading-relaxed text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1 shrink-0 rounded-full bg-electric"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </SectionBlock>
              ) : null}

              {screenshots.length > 0 ? (
                <SectionBlock eyebrow="Gallery" title="Selected screens.">
                  <div className="grid gap-6 sm:grid-cols-2">
                    {screenshots.map((screenshot) => (
                      <figure key={screenshot.src}>
                        <div className="overflow-hidden rounded-xl border border-line bg-surface">
                          <Image
                            src={screenshot.src}
                            alt={screenshot.alt}
                            width={screenshot.width}
                            height={screenshot.height}
                            sizes="(min-width: 640px) 45vw, 100vw"
                            className="h-auto w-full"
                          />
                        </div>
                        {screenshot.caption ? (
                          <figcaption className="mt-3 text-sm leading-relaxed text-muted">
                            {screenshot.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ))}
                  </div>
                </SectionBlock>
              ) : null}

              <div className="mt-6 border-t border-line pt-8">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-electric"
                >
                  Discuss a similar project
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <section
          aria-label="Next project"
          className="relative border-t border-line bg-[#04070a]/70"
        >
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group block"
            aria-label={`Next project: ${nextProject.name}`}
          >
            <div className="container-shell py-14 sm:py-16 lg:py-20">
              <p className="eyebrow flex items-center gap-3">
                <span className="text-electric">Next project</span>
                <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
                {String(((index + 1) % projects.length) + 1).padStart(2, "0")}{" "}
                / {String(projects.length).padStart(2, "0")}
              </p>
              <div className="mt-5 flex items-end justify-between gap-6">
                <h2 className="display-title text-[clamp(2.6rem,7vw,5.75rem)] text-foreground transition-colors duration-500 group-hover:text-electric">
                  {nextProject.name}
                  <span className="text-electric">.</span>
                </h2>
                <span
                  aria-hidden="true"
                  className="mb-2 hidden size-14 shrink-0 items-center justify-center rounded-full border border-line-strong text-foreground transition-[border-color,background-color,color,transform] duration-500 group-hover:border-electric group-hover:bg-electric group-hover:text-[#020607] sm:inline-flex"
                >
                  <ArrowRight className="size-5 transition-transform duration-500 group-hover:translate-x-0.5" />
                </span>
              </div>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                {nextProject.category} — {nextProject.tagline}
              </p>
            </div>
          </Link>
        </section>
      </article>

      <ContactCta />
    </>
  );
}
