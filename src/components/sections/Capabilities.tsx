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

        <div className="mt-14 grid sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 0.07}
              y={20}
              className="group relative border-t border-line py-9 transition-colors duration-500 hover:bg-white/[0.018] sm:px-6 xl:border-l xl:border-line xl:px-7 xl:first:border-l-0 xl:first:pl-0 xl:last:pr-0"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] tracking-[0.2em] text-electric">
                  0{index + 1}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-line transition-colors duration-500 group-hover:bg-electric/35"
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
                    className="flex items-center justify-between gap-4 border-t border-line py-2.5 text-[13px] text-foreground/80"
                  >
                    <span>{item}</span>
                    <span
                      aria-hidden="true"
                      className="size-1 shrink-0 rounded-full bg-electric/50"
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
