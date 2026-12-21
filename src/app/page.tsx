import type { Metadata } from "next";

import { AboutPreview } from "@/components/sections/AboutPreview";
import { Capabilities } from "@/components/sections/Capabilities";
import { ContactCta } from "@/components/sections/ContactCta";
import { ExperiencePreview } from "@/components/sections/ExperiencePreview";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { TechnologyMarquee } from "@/components/sections/TechnologyMarquee";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

const homeTitle = `${siteConfig.name} — ${siteConfig.role}`;

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.role,
  absoluteTitle: homeTitle,
  description: siteConfig.description,
  path: "/",
  imageAlt: homeTitle,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechnologyMarquee />
      <FeaturedProjects />
      <AboutPreview />
      <ExperiencePreview />
      <Capabilities />
      <ContactCta />
    </>
  );
}
