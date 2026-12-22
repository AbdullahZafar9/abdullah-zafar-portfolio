import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectCarousel } from "@/components/projects/ProjectCarousel";
import { ContactCta } from "@/components/sections/ContactCta";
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
        description="From a multi-tenant SaaS marketplace and a media-rich editorial platform to a cafe ordering experience and an ML-powered mobile app. Open any landing card to read its case study, described using verified details only."
      >
        <div className="mt-9 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <span>01 — SingleCart</span>
          <span>02 — Vignette</span>
          <span>03 — Urban Bites</span>
          <span>04 — Skin Vision</span>
        </div>
      </PageHeader>

      <section aria-label="Project showcase" className="relative">
        <div className="pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-20">
          <ProjectCarousel />
        </div>
      </section>

      <ContactCta />
    </>
  );
}
