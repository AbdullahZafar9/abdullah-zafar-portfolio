import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { PageHeader } from "@/components/layout/PageHeader";
import { hasConfiguredValue, siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Abdullah Zafar about full-stack development roles, projects, and collaborations.",
  path: "/contact",
});

const helpfulDetails = [
  "The role, project, or collaboration you have in mind.",
  "The scope, current stage, or timeline you are working toward.",
  "Any links, documents, or examples that would add context.",
];

export default function ContactPage() {
  const email = siteConfig.email;
  const github = siteConfig.social.github;
  const linkedin = siteConfig.social.linkedin;
  const hasDirectChannels =
    hasConfiguredValue(email) ||
    hasConfiguredValue(github) ||
    hasConfiguredValue(linkedin);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={[
          "Let's",
          "start",
          {
            text: "a",
            className: "serif-accent text-gradient pr-[0.03em]",
          },
          "conversation.",
        ]}
        description="Have a role, project, or collaboration in mind? Share a few details using the form and I'll get back to you. Fields marked as required are needed so I can reply."
      />

      <section aria-labelledby="contact-form-heading" className="relative">
        <div className="container-shell section-y">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
            <div className="lg:col-span-5">
              <Reveal y={16}>
                <p className="eyebrow text-electric">Tell me more</p>
                <h2
                  id="contact-form-heading"
                  className="mt-5 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.08] tracking-[-0.04em] text-foreground"
                >
                  What are you building?
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
                  Whether it&apos;s a full-stack role, a web platform, a mobile
                  app, or a collaboration, a little context goes a long way.
                  Messages sent through this form arrive directly in my inbox.
                </p>
              </Reveal>

              <Reveal delay={0.08} y={16}>
                <div className="mt-10 border-t border-line pt-8">
                  <p className="eyebrow">Helpful details</p>
                  <ul className="mt-5 space-y-4">
                    {helpfulDetails.map((detail, index) => (
                      <li
                        key={detail}
                        className="flex gap-4 text-[15px] leading-relaxed text-muted"
                      >
                        <span className="font-mono text-[10px] tracking-[0.16em] text-electric">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {hasDirectChannels ? (
                <Reveal delay={0.14} y={16}>
                  <div className="mt-10 border-t border-line pt-8">
                    <p className="eyebrow">Direct channels</p>
                    <ul className="mt-5 space-y-3">
                      {hasConfiguredValue(email) ? (
                        <li>
                          <a
                            href={`mailto:${email}`}
                            className="group inline-flex min-h-11 items-center gap-3 text-sm font-medium text-foreground transition-colors hover:text-electric"
                          >
                            <span className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-tint text-muted transition-colors group-hover:border-electric/50 group-hover:text-electric">
                              <Mail aria-hidden="true" className="size-4" />
                            </span>
                            {email}
                          </a>
                        </li>
                      ) : null}
                      {hasConfiguredValue(github) ? (
                        <li>
                          <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex min-h-11 items-center gap-3 text-sm font-medium text-foreground transition-colors hover:text-electric"
                          >
                            <span className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-tint text-muted transition-colors group-hover:border-electric/50 group-hover:text-electric">
                              <GithubIcon className="size-4" />
                            </span>
                            GitHub
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-3.5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </a>
                        </li>
                      ) : null}
                      {hasConfiguredValue(linkedin) ? (
                        <li>
                          <a
                            href={linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex min-h-11 items-center gap-3 text-sm font-medium text-foreground transition-colors hover:text-electric"
                          >
                            <span className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-tint text-muted transition-colors group-hover:border-electric/50 group-hover:text-electric">
                              <LinkedinIcon className="size-4" />
                            </span>
                            LinkedIn
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-3.5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </a>
                        </li>
                      ) : null}
                    </ul>
                  </div>
                </Reveal>
              ) : null}

              <Reveal delay={0.18} y={16}>
                <p className="mt-10 max-w-md border-l border-electric/50 pl-4 text-sm leading-relaxed text-muted">
                  Prefer to review the work first? Visit the{" "}
                  <Link
                    href="/projects"
                    className="font-medium text-foreground underline decoration-line-strong underline-offset-4 transition-colors hover:text-electric"
                  >
                    projects page
                  </Link>{" "}
                  or read more{" "}
                  <Link
                    href="/about"
                    className="font-medium text-foreground underline decoration-line-strong underline-offset-4 transition-colors hover:text-electric"
                  >
                    about my background
                  </Link>
                  .
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.08} y={24}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
