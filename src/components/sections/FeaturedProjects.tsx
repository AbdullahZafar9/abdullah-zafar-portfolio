import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { ProjectCarousel } from "@/components/projects/ProjectCarousel";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Button } from "@/components/ui/button";

export function FeaturedProjects() {
  return (
    <section
      id="work"
      data-nav-section="/projects"
      className="relative border-t border-line"
    >
      <div className="container-shell pb-8 pt-20 sm:pt-24 lg:pb-10 lg:pt-28">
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

      <ProjectCarousel className="pb-20 pt-2 sm:pb-24 lg:pb-28" />
    </section>
  );
}

export default FeaturedProjects;
