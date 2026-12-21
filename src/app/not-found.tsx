import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[82svh] items-center overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="atmosphere pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="surface-grid pointer-events-none absolute inset-0 opacity-70"
      />

      <div className="container-shell relative py-24 sm:py-28">
        <p className="eyebrow flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-electric/70" />
          Error 404
        </p>

        <p
          aria-hidden="true"
          className="mt-8 font-serif text-[clamp(6rem,18vw,14rem)] italic leading-[0.8] tracking-[-0.04em] text-gradient pr-[0.05em]"
        >
          404
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(2rem,4.6vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.04em] text-foreground">
              This page drifted{" "}
              <span className="serif-accent text-gradient pr-[0.04em]">
                out of frame.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              The page you were looking for doesn&apos;t exist or has moved.
              Head back to the homepage, or explore the projects instead.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <Button asChild size="lg" className="group">
              <Link href="/">
                <ArrowLeft
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-x-0.5"
                />
                Back home
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="group">
              <Link href="/projects">
                View projects
                <ArrowUpRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
