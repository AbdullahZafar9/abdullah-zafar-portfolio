import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { projects } from "@/data/projects";
import { hasConfiguredValue, siteConfig } from "@/data/site";

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCopyrightYear();
  const github = siteConfig.social.github;
  const linkedin = siteConfig.social.linkedin;
  const email = siteConfig.email;
  const cvUrl = siteConfig.cvUrl;

  return (
    <footer className="relative z-10 border-t border-line bg-background-secondary/70 backdrop-blur-xl">
      <div className="container-shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_0.9fr_1fr] lg:gap-10">
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="Abdullah Zafar — Home"
              className="inline-flex min-h-11 items-center"
            >
              <span className="whitespace-nowrap font-serif text-[2rem] leading-none italic text-foreground">
                Abdullah Zafar
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Full-Stack Developer and Computer Science graduate building
              modern web applications, scalable platforms, and interactive
              digital experiences.
            </p>

            {hasConfiguredValue(github) ||
            hasConfiguredValue(linkedin) ||
            hasConfiguredValue(email) ? (
              <div className="mt-7 flex items-center gap-2.5">
                {hasConfiguredValue(github) ? (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abdullah Zafar on GitHub"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-tint text-muted transition-colors hover:border-accent/45 hover:bg-hover hover:text-foreground"
                  >
                    <GithubIcon className="size-4" />
                  </a>
                ) : null}
                {hasConfiguredValue(linkedin) ? (
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abdullah Zafar on LinkedIn"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-tint text-muted transition-colors hover:border-accent/45 hover:bg-hover hover:text-foreground"
                  >
                    <LinkedinIcon className="size-4" />
                  </a>
                ) : null}
                {hasConfiguredValue(email) ? (
                  <a
                    href={`mailto:${email}`}
                    aria-label={`Email ${siteConfig.name}`}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-tint text-muted transition-colors hover:border-accent/45 hover:bg-hover hover:text-foreground"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <div>
            <h2 className="eyebrow">Navigate</h2>
            <ul className="mt-3 space-y-0.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/certifications"
                  className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-foreground"
                >
                  Certifications
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow">Projects</h2>
            <ul className="mt-3 space-y-0.5 text-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-foreground"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow">Get in touch</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Have a role, project, or collaboration in mind? Reach out and
              start a conversation.
            </p>
            <Link
              href="/contact"
              className="group mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-electric"
            >
              Contact Abdullah
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            {hasConfiguredValue(cvUrl) ? (
              <div className="mt-1">
                <a
                  href={cvUrl}
                  download
                  className="inline-flex min-h-10 items-center text-sm text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-foreground"
                >
                  Download CV
                </a>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            © {year} {siteConfig.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Next.js · WebGL · Motion
            </p>
            <a
              href="#top"
              className="group inline-flex min-h-10 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
            >
              Back to top
              <ArrowUp
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
