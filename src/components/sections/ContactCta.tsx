import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { Button } from "@/components/ui/button";
import { hasConfiguredValue, siteConfig } from "@/data/site";

export function ContactCta() {
  const email = siteConfig.email;

  return (
    <section
      data-nav-section="/contact"
      className="relative isolate overflow-hidden border-t border-line"
    >
      <div
        aria-hidden="true"
        className="cta-scrim pointer-events-none absolute inset-0 z-0"
      />

      <div className="container-shell section-y relative z-10">
        <div className="glass-panel relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 size-80 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--gravity-glow-1),transparent_70%)] blur-2xl"
          />

          <div className="relative mx-auto flex max-w-3xl flex-col items-center">
            <Reveal y={14}>
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-accent" />
                Next step
              </p>
            </Reveal>

            <TextReveal
              as="h2"
              words={[
                "Let's",
                "build",
                "something",
                {
                  text: "worth",
                  className: "serif-accent text-gradient pr-[0.05em]",
                },
                "using.",
              ]}
              className="display-title title-shadow mt-6 text-[clamp(2.35rem,5.8vw,5rem)] text-foreground"
            />

            <Reveal delay={0.12} y={18}>
              <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Have a project, role, or collaboration in mind? Tell me what
                you&apos;re working on and let&apos;s start a conversation.
              </p>
            </Reveal>

            <Reveal
              delay={0.2}
              y={18}
              className="mt-9 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row"
            >
              <Button asChild size="lg" className="group w-full sm:w-auto">
                <Link href="/contact">
                  Get in touch
                  <ArrowUpRight
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </Button>

              {hasConfiguredValue(email) ? (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  <a href={`mailto:${email}`}>
                    Email me
                    <Mail aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactCta;
