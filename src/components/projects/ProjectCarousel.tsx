"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

import CircularCarousel, {
  type CircularCarouselItem,
} from "@/components/ui/CircularCarousel";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

const SKIN_VISION_LANDING = "/images/projects/skin-vision/landing.svg";

const ITEMS: CircularCarouselItem[] = projects.map((project) => ({
  src: project.coverImage ?? SKIN_VISION_LANDING,
  alt:
    project.coverAlt ??
    `Illustrated ${project.name} landing screen for a mobile application`,
  title: project.name,
  subtitle: project.category,
}));

const TOTAL = projects.length;

function subscribeCardWidth(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const queries = [
    window.matchMedia("(min-width: 1024px)"),
    window.matchMedia("(min-width: 640px)"),
  ];
  queries.forEach((query) => query.addEventListener("change", callback));
  return () => {
    queries.forEach((query) => query.removeEventListener("change", callback));
  };
}

function getCardWidth() {
  if (typeof window === "undefined") return 520;
  if (window.matchMedia("(min-width: 1024px)").matches) return 520;
  if (window.matchMedia("(min-width: 640px)").matches) return 430;
  return 340;
}

const getServerCardWidth = () => 520;

interface ProjectCarouselProps {
  className?: string;
}

/**
 * Three-up circular showcase of each project's landing screen. The cards show
 * only the landing preview; activating one opens its case study.
 */
export function ProjectCarousel({ className }: ProjectCarouselProps) {
  const router = useRouter();
  const cardWidth = useSyncExternalStore(
    subscribeCardWidth,
    getCardWidth,
    getServerCardWidth,
  );
  const [active, setActive] = useState(0);

  const activeProject = projects[active] ?? projects[0];
  const number = String(active + 1).padStart(2, "0");

  const handleItemClick = useCallback(
    (_item: CircularCarouselItem, index: number) => {
      const project = projects[index];
      if (project) router.push(`/projects/${project.slug}`);
    },
    [router],
  );

  return (
    <div className={cn("relative", className)}>
      <div className="relative h-[300px] sm:h-[410px] lg:h-[500px]">
        <CircularCarousel
          items={ITEMS}
          preset="cylinder"
          intro="rise"
          cardWidth={cardWidth}
          aspectRatio={16 / 10}
          speed={11}
          captions={false}
          gap={34}
          tilt={-5}
          curve={1}
          perspective={2400}
          autoplay="drift"
          interval={3}
          direction="left"
          momentum={0.6}
          snap
          pauseOnHover
          focusOnClick
          draggable
          parallax={0.25}
          stretch={0.45}
          fadeColor="var(--carousel-fade)"
          depthFade={0.45}
          innerShade={0.55}
          cornerRadius={20}
          ariaLabel="Project showcase carousel"
          onChange={setActive}
          onItemClick={handleItemClick}
        />
      </div>

      <div className="container-shell relative mt-2 flex flex-col items-center gap-3 sm:mt-4 sm:gap-4">
        <Link
          href={`/projects/${activeProject.slug}`}
          className="group inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-glass px-4 py-2.5 text-[13px] font-semibold text-foreground shadow-[var(--shadow-card)] backdrop-blur-md transition-[border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent-text sm:gap-3 sm:px-6 sm:py-3 sm:text-sm"
        >
          <span className="font-mono text-[9px] tracking-[0.14em] text-electric sm:text-[10px] sm:tracking-[0.18em]">
            {number} / {String(TOTAL).padStart(2, "0")}
          </span>
          <span>Open {activeProject.name} case study</span>
          <ArrowRight
            aria-hidden="true"
            className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        <p className="text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted sm:text-[10px] sm:tracking-[0.18em]">
          Drag or use arrow keys to rotate · Click a card to open its case
          study
        </p>
      </div>
    </div>
  );
}
