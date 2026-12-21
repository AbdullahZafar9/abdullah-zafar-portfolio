import { technologyMarquee } from "@/data/skills";

function MarqueeList({ clone = false }: { clone?: boolean }) {
  return (
    <ul
      aria-hidden={clone ? "true" : undefined}
      className={
        clone
          ? "marquee-clone flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
          : "flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
      }
    >
      {technologyMarquee.map((technology) => (
        <li
          key={technology}
          className="flex shrink-0 items-center gap-10 font-mono text-[10px] uppercase tracking-[0.22em] text-muted sm:gap-14 sm:text-[11px]"
        >
          <span className="whitespace-nowrap">{technology}</span>
          <span
            aria-hidden="true"
            className="size-1 shrink-0 rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow)]"
          />
        </li>
      ))}
    </ul>
  );
}

export function TechnologyMarquee() {
  return (
    <section
      aria-label="Technologies used across projects"
      className="relative z-10 border-y border-line bg-background-secondary/60 py-6 backdrop-blur-md sm:py-7"
    >
      <div className="marquee mask-fade-x overflow-hidden">
        <div className="marquee-track">
          <MarqueeList />
          <MarqueeList clone />
        </div>
      </div>
    </section>
  );
}

export default TechnologyMarquee;
