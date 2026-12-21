import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectRow } from "@/components/projects/ProjectRow";
import { ContactCta } from "@/components/sections/ContactCta";
import { projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Four full-stack and mobile projects by Abdullah Zafar: SingleCart, Vignette, Urban Bites, and Skin Vision — covering SaaS marketplaces, editorial platforms, dining applications, and applied machine learning.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio · Four Projects"
        title={[
          "Selected",
          "work,",
          {
            text: "across",
            className: "serif-accent text-gradient pr-[0.05em]",
          },
          "the",
          "stack.",
        ]}
        description="From a multi-tenant SaaS marketplace and a media-rich editorial platform to a cafe ordering experience and an ML-powered mobile app. Each project below is described using verified details only."
      >
        <div className="mt-9 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <span>01 — SingleCart</span>
          <span>02 — Vignette</span>
          <span>03 — Urban Bites</span>
          <span>04 — Skin Vision</span>
        </div>
      </PageHeader>

      <section aria-label="Project list" className="relative">
        <div className="container-shell py-20 sm:py-24 lg:py-28">
          <div className="flex flex-col gap-24 sm:gap-28 lg:gap-36">
            {projects.map((project, index) => (
              <ProjectRow
                key={project.slug}
                project={project}
                index={index}
                total={projects.length}
              />
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
