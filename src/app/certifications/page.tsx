import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, ExternalLink, FileText } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactCta } from "@/components/sections/ContactCta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { certifications } from "@/data/certifications";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Certifications",
  description:
    "Verified certifications and credentials for Abdullah Zafar, Full-Stack Developer and Computer Science graduate.",
  path: "/certifications",
});

export default function CertificationsPage() {
  const hasCertifications = certifications.length > 0;
  const isSingle = certifications.length === 1;

  return (
    <>
      <PageHeader
        eyebrow="Credentials"
        title={[
          "Certifications",
          "and",
          {
            text: "verified",
            className: "serif-accent text-gradient pr-[0.05em]",
          },
          "credentials.",
        ]}
        description="A record of completed certifications and professional credentials. Only certificates with supplied, verifiable details are listed on this page."
      />

      <section
        aria-label="Certifications list"
        className="relative border-b border-line"
      >
        <div className="container-shell section-y">
          {hasCertifications ? (
            <div
              className={
                isSingle ? "grid gap-8" : "grid gap-8 md:grid-cols-2"
              }
            >
              {certifications.map((certification, index) => (
                <Reveal key={certification.id} delay={index * 0.06} y={22}>
                  <article
                    className={
                      isSingle
                        ? "glass-panel overflow-hidden rounded-2xl"
                        : "glass-panel flex h-full flex-col overflow-hidden rounded-2xl"
                    }
                  >
                    <div
                      className={
                        isSingle
                          ? "grid lg:grid-cols-12"
                          : "flex flex-1 flex-col"
                      }
                    >
                      {certification.image ? (
                        <div
                          className={
                            isSingle
                              ? "relative aspect-[3/2] overflow-hidden border-b border-line bg-background-secondary lg:col-span-7 lg:aspect-auto lg:min-h-[27rem] lg:border-b-0 lg:border-r"
                              : "relative aspect-[3/2] shrink-0 overflow-hidden border-b border-line bg-background-secondary"
                          }
                        >
                          <Image
                            src={certification.image}
                            alt={
                              certification.imageAlt ??
                              `${certification.title} certificate`
                            }
                            fill
                            loading={index === 0 ? "eager" : "lazy"}
                            sizes={
                              isSingle
                                ? "(min-width: 1024px) 55vw, 100vw"
                                : "(min-width: 768px) 50vw, 100vw"
                            }
                            className="object-cover"
                          />
                        </div>
                      ) : null}

                      <div
                        className={
                          isSingle
                            ? "flex flex-col p-7 sm:p-10 lg:col-span-5 lg:p-11"
                            : "flex flex-1 flex-col p-7 sm:p-8"
                        }
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono text-[10px] tracking-[0.2em] text-electric">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <Award
                            aria-hidden="true"
                            className="size-4 text-electric/70"
                          />
                        </div>

                        <h2
                          className={
                            isSingle
                              ? "mt-6 text-2xl font-semibold leading-snug tracking-[-0.03em] text-foreground sm:text-[1.9rem]"
                              : "mt-5 text-xl font-semibold leading-snug tracking-[-0.025em] text-foreground sm:text-2xl"
                          }
                        >
                          {certification.title}
                        </h2>
                        <p className="mt-2.5 text-[15px] text-muted">
                          {certification.issuer} · {certification.issuedAt}
                        </p>

                        {certification.description ? (
                          <p className="mt-5 text-[15px] leading-relaxed text-muted">
                            {certification.description}
                          </p>
                        ) : null}

                        {certification.skills &&
                        certification.skills.length > 0 ? (
                          <ul
                            aria-label="Skills covered"
                            className="mt-6 flex flex-wrap gap-2"
                          >
                            {certification.skills.map((skill) => (
                              <li key={skill}>
                                <Badge>{skill}</Badge>
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        <div className="mt-auto pt-8">
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-6 text-sm">
                            {certification.credentialId ? (
                              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                                ID · {certification.credentialId}
                              </span>
                            ) : null}
                            {certification.credentialUrl ? (
                              <a
                                href={certification.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center gap-1.5 font-medium text-foreground transition-colors hover:text-electric"
                              >
                                Verify credential
                                <ExternalLink
                                  aria-hidden="true"
                                  className="size-3.5"
                                />
                              </a>
                            ) : null}
                          </div>

                          {isSingle ? (
                            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                              <Link
                                href="/experience"
                                className="inline-flex min-h-11 items-center gap-1.5 font-medium text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-foreground"
                              >
                                <FileText
                                  aria-hidden="true"
                                  className="size-3.5"
                                />
                                Certificate documents and scorecard
                              </Link>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal y={22}>
              <div className="glass-panel relative overflow-hidden rounded-2xl px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/10 blur-[100px]"
                />
                <div className="relative max-w-2xl">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-12 items-center justify-center rounded-full border border-electric/25 bg-electric/[0.06] text-electric"
                  >
                    <Award className="size-5" />
                  </span>
                  <p className="eyebrow mt-7 text-electric">No credentials listed</p>
                  <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.04em] text-foreground">
                    Certifications will appear here once verified.
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                    There are no certifications listed at this time. Verified
                    certificates, issuers, and credential links will be added
                    only when the official documents are available.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button asChild className="group">
                      <Link href="/projects">
                        Explore projects
                        <ArrowUpRight
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/experience">View experience</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
