import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { skillGroups } from "@/data/skills";

export function Capabilities() {
  return (
    <section className="relative border-t border-line">
      <div className="container-shell section-y">
        <SectionHeading
          eyebrow="Capabilities"
          title={[
            "Technical",
            "range,",
            {
              text: "grounded",
              className: "serif-accent text-gradient pr-[0.05em]",
            },
            "in",
            "project",
            "work.",
          ]}
          description="The tools and domains I work with across frontend engineering, backend data, mobile applications, and media delivery."
          align="center"
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 0.07}
              y={20}
              className="surface-card surface-card-hover group relative flex h-full flex-col rounded-2xl p-6 xl:p-7"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] tracking-[0.2em] text-accent-text">
                  0{index + 1}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-line transition-colors duration-500 group-hover:bg-accent/45"
                />
              </div>

              <h3 className="mt-6 text-[1.35rem] font-medium leading-tight tracking-[-0.03em] text-foreground">
                {group.title}
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-muted">
                {group.description}
              </p>

              <ul className="mt-6">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-4 border-t border-line py-2.5 text-[13px] text-foreground-secondary"
                  >
                    <span>{item}</span>
                    <span
                      aria-hidden="true"
                      className="size-1 shrink-0 rounded-full bg-accent/70"
                    />
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Capabilities;
