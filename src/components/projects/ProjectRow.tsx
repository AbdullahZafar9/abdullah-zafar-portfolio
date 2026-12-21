import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { GithubIcon } from "@/components/icons/brand-icons";
import { hasConfiguredValue } from "@/data/site";
import type { Project } from "@/types/content";
import { cn } from "@/lib/utils";

interface ProjectRowProps {
  project: Project;
  index: number;
  total: number;
}

/**
 * Full-width editorial row used on the projects index. The cover and details
 * alternate sides so the listing reads like a table of contents rather than a
 * repeated card grid.
 */
export function ProjectRow({ project, index, total }: ProjectRowProps) {
  const reversed = index % 2 === 1;
  const next = index === total - 1 ? 1 : index + 2;
  const number = String(index + 1).padStart(2, "0");
  const hasGithub = hasConfiguredValue(project.links.github);
  const hasDemo = hasConfiguredValue(project.links.demo);

  return (
    <article
      aria-labelledby={`project-${project.slug}-title`}
      className="border-t border-line pt-8 first:border-t-0 first:pt-0 sm:pt-10"
    >
      <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
        <span className="flex items-center gap-3">
          <span className="text-electric">{number}</span>
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
          {project.category}
        </span>
        <span className="hidden sm:inline">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-7 grid gap-9 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
        <Reveal
          y={22}
          className={cn("lg:col-span-7", reversed && "lg:order-2")}
        >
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
              index={`${number} / ${String(total).padStart(2, "0")}`}
              className="shadow-[0_36px_90px_-50px_rgba(0,0,0,0.95)] transition-transform duration-700 ease-out group-hover:scale-[1.012]"
            />
          </Link>
        </Reveal>

        <Reveal
          delay={0.08}
          y={22}
          className={cn("lg:col-span-5", reversed && "lg:order-1")}
        >
          <h2
            id={`project-${project.slug}-title`}
            className="display-title text-[clamp(2.4rem,4.4vw,4rem)] text-foreground"
          >
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors duration-300 hover:text-electric"
            >
              {project.name}
              <span className="text-electric">.</span>
            </Link>
          </h2>

          {project.focus ? (
            <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.17em] text-electric/85">
              {project.focus}
            </p>
          ) : null}

          <p className="mt-5 text-[15px] leading-relaxed text-muted sm:text-base">
            {project.summary}
          </p>

          <ul
            aria-label={`${project.name} highlights`}
            className="mt-7 border-t border-line"
          >
            {project.highlights.slice(0, 3).map((highlight) => (
              <li
                key={highlight.title}
                className="flex items-center gap-3 border-b border-line py-3 text-sm text-foreground/85"
              >
                <span
                  aria-hidden="true"
                  className="size-1 shrink-0 rounded-full bg-electric"
                />
                {highlight.title}
              </li>
            ))}
          </ul>

          <ul
            aria-label={`${project.name} stack`}
            className="mt-6 flex flex-wrap gap-x-4 gap-y-2"
          >
            {project.stack.map((item) => (
              <li
                key={item}
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/55"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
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

            {hasDemo ? (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                Live demo
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            ) : null}

            {hasGithub ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} source code on GitHub`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                <GithubIcon className="size-4" />
                Source
              </a>
            ) : null}
          </div>
        </Reveal>
      </div>

      <p className="mt-8 flex items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/65 sm:mt-10">
        <span>{number}</span>
        <ArrowUpRight aria-hidden="true" className="size-3" />
        <span>Next {String(next).padStart(2, "0")}</span>
      </p>
    </article>
  );
}
