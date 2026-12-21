import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { ParticleBackground } from "@/components/animations/ParticleBackground";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { Button } from "@/components/ui/button";
import { hasConfiguredValue, siteConfig } from "@/data/site";

export function ContactCta() {
  const email = siteConfig.email;

  return (
    <section className="relative isolate overflow-hidden border-t border-line">
      <ParticleBackground
        particleCount={2600}
        intensity={0.85}
        opacity={0.55}
        speed={0.75}
        interactive={false}
        className="z-0"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(72%_82%_at_50%_50%,rgba(3,4,5,0.3)_0%,rgba(3,4,5,0.76)_62%,rgba(3,4,5,0.95)_100%)]"
      />

      <div className="container-shell section-y relative z-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal y={14}>
            <p className="eyebrow flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-electric/70"
              />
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
            className="display-title mt-6 text-[clamp(2.5rem,6.4vw,5.5rem)] text-foreground [text-shadow:0_2px_30px_rgba(3,4,5,0.65)]"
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
    </section>
  );
}

export default ContactCta;
