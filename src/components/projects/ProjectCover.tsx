import Image from "next/image";

import type { CoverTheme } from "@/types/content";
import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  name: string;
  category: string;
  focus?: string;
  coverTheme: CoverTheme;
  coverImage?: string;
  coverAlt?: string;
  index?: string;
  className?: string;
  priority?: boolean;
}

const ACCENTS: Record<CoverTheme, { primary: string; secondary: string }> = {
  marketplace: { primary: "#00E5FF", secondary: "#00FFC6" },
  editorial: { primary: "#00FFC6", secondary: "#8BE8FF" },
  dining: { primary: "#FFB35C", secondary: "#FFD9A6" },
  "mobile-ml": { primary: "#00FFC6", secondary: "#00E5FF" },
};

function CoverArtwork({
  theme,
  slug,
}: {
  theme: CoverTheme;
  slug: string;
}) {
  const accent = ACCENTS[theme];
  const id = `${slug}-art`;

  return (
    <svg
      viewBox="0 0 800 560"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
      role="img"
      aria-label="Abstract project cover artwork"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#071019" />
          <stop offset="100%" stopColor="#030608" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="72%" cy="34%" r="62%">
          <stop offset="0%" stopColor={accent.primary} stopOpacity="0.30" />
          <stop offset="45%" stopColor={accent.secondary} stopOpacity="0.08" />
          <stop offset="100%" stopColor="#030405" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-glow-2`} cx="12%" cy="82%" r="55%">
          <stop offset="0%" stopColor={accent.secondary} stopOpacity="0.14" />
          <stop offset="100%" stopColor="#030405" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={accent.primary} stopOpacity="0.1" />
          <stop offset="55%" stopColor={accent.primary} stopOpacity="0.8" />
          <stop offset="100%" stopColor={accent.secondary} stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id={`${id}-plate`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={accent.primary} stopOpacity="0.28" />
          <stop offset="55%" stopColor="#0a1a20" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#05090d" />
        </linearGradient>
        <linearGradient id={`${id}-warm`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent.primary} stopOpacity="0.34" />
          <stop offset="100%" stopColor={accent.primary} stopOpacity="0.02" />
        </linearGradient>
        <pattern
          id={`${id}-grid`}
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="rgba(255,255,255,0.055)"
            strokeWidth="1"
          />
        </pattern>
        <pattern
          id={`${id}-dots`}
          width="18"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.1" fill={accent.primary} fillOpacity="0.35" />
        </pattern>
      </defs>

      <rect width="800" height="560" fill={`url(#${id}-bg)`} />
      <rect width="800" height="560" fill={`url(#${id}-grid)`} opacity="0.75" />
      <rect width="800" height="560" fill={`url(#${id}-glow)`} />
      <rect width="800" height="560" fill={`url(#${id}-glow-2)`} />

      {theme === "marketplace" ? (
        <g>
          <g transform="rotate(-8 170 270)">
            <rect
              x="78"
              y="128"
              width="126"
              height="282"
              rx="14"
              fill="#07131b"
              stroke={accent.primary}
              strokeOpacity="0.34"
            />
            <circle cx="100" cy="152" r="4" fill={accent.primary} />
            <rect x="96" y="184" width="74" height="8" rx="4" fill="#F5F7FA" fillOpacity="0.72" />
            <rect x="96" y="204" width="50" height="6" rx="3" fill="#F5F7FA" fillOpacity="0.22" />
            <rect x="96" y="248" width="90" height="64" rx="8" fill={accent.primary} fillOpacity="0.1" stroke={accent.primary} strokeOpacity="0.22" />
            <rect x="96" y="330" width="90" height="52" rx="8" fill="#FFFFFF" fillOpacity="0.035" />
          </g>

          <g transform="rotate(5 335 265)">
            <rect
              x="262"
              y="92"
              width="150"
              height="348"
              rx="16"
              fill="#08141d"
              stroke={accent.primary}
              strokeOpacity="0.5"
            />
            <circle cx="286" cy="118" r="4.5" fill={accent.primary} />
            <rect x="280" y="150" width="92" height="10" rx="5" fill="#F5F7FA" fillOpacity="0.82" />
            <rect x="280" y="174" width="62" height="7" rx="3.5" fill="#F5F7FA" fillOpacity="0.24" />
            <rect x="280" y="212" width="114" height="82" rx="10" fill={accent.primary} fillOpacity="0.14" stroke={accent.primary} strokeOpacity="0.34" />
            <circle cx="337" cy="253" r="17" fill="none" stroke={accent.secondary} strokeOpacity="0.8" strokeWidth="1.5" />
            <path d="M330 253h14M337 246v14" stroke={accent.secondary} strokeWidth="1.5" strokeLinecap="round" />
            <rect x="280" y="314" width="114" height="44" rx="8" fill="#FFFFFF" fillOpacity="0.04" />
            <rect x="280" y="370" width="78" height="7" rx="3.5" fill="#F5F7FA" fillOpacity="0.18" />
            <rect x="280" y="396" width="114" height="24" rx="12" fill={accent.primary} fillOpacity="0.85" />
          </g>

          <g transform="rotate(10 500 275)">
            <rect
              x="436"
              y="140"
              width="128"
              height="280"
              rx="14"
              fill="#07131b"
              stroke={accent.primary}
              strokeOpacity="0.34"
            />
            <circle cx="458" cy="164" r="4" fill={accent.secondary} />
            <rect x="454" y="198" width="78" height="8" rx="4" fill="#F5F7FA" fillOpacity="0.7" />
            <rect x="454" y="218" width="52" height="6" rx="3" fill="#F5F7FA" fillOpacity="0.2" />
            <rect x="454" y="264" width="92" height="66" rx="8" fill={accent.primary} fillOpacity="0.08" stroke={accent.primary} strokeOpacity="0.2" />
            <rect x="454" y="350" width="92" height="44" rx="8" fill="#FFFFFF" fillOpacity="0.035" />
          </g>

          <path
            d="M206 308 C 340 430, 450 370, 566 286"
            fill="none"
            stroke={`url(#${id}-line)`}
            strokeWidth="2"
          />
          <path
            d="M360 428 C 450 450, 520 400, 600 320"
            fill="none"
            stroke={`url(#${id}-line)`}
            strokeWidth="1.5"
            strokeDasharray="3 8"
          />
          <path
            d="M168 300 C 300 260, 470 190, 580 236"
            fill="none"
            stroke={`url(#${id}-line)`}
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />

          <circle cx="626" cy="262" r="106" fill="none" stroke={accent.primary} strokeOpacity="0.16" strokeDasharray="2 9" />
          <circle cx="626" cy="262" r="76" fill={accent.primary} fillOpacity="0.08" stroke={accent.primary} strokeOpacity="0.75" strokeWidth="1.5" />
          <circle cx="626" cy="262" r="56" fill="#041018" stroke={accent.secondary} strokeOpacity="0.3" />
          <path
            d="M604 242h44l-6 44h-32l-6-44Zm10 0 4-12h16l4 12M612 266h28"
            fill="none"
            stroke={accent.secondary}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="321" cy="399" r="7" fill={accent.primary} />
          <circle cx="321" cy="399" r="15" fill="none" stroke={accent.primary} strokeOpacity="0.4" />
          <circle cx="508" cy="310" r="5" fill={accent.secondary} />
          <circle cx="508" cy="310" r="12" fill="none" stroke={accent.secondary} strokeOpacity="0.35" />
        </g>
      ) : null}

      {theme === "editorial" ? (
        <g>
          <rect x="70" y="62" width="560" height="368" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" />
          <path d="M70 92V62h30M600 62h30v30M630 400v30h-30M100 430H70v-30" fill="none" stroke={accent.primary} strokeWidth="1.6" strokeOpacity="0.8" />

          <rect x="106" y="96" width="138" height="302" rx="6" fill={`url(#${id}-plate)`} stroke="#FFFFFF" strokeOpacity="0.14" />
          <rect x="264" y="136" width="118" height="240" rx="6" fill="#081319" stroke="#FFFFFF" strokeOpacity="0.12" />
          <rect x="402" y="88" width="152" height="330" rx="6" fill={`url(#${id}-plate)`} stroke={accent.primary} strokeOpacity="0.26" />
          <rect x="574" y="150" width="76" height="222" rx="6" fill="#071016" stroke="#FFFFFF" strokeOpacity="0.1" />

          <path d="M132 190c22-38 72-46 88-6 8 20-12 34-34 22-24-14-8-50 32-42 34 7 42 48 20 82" fill="none" stroke="#F5F7FA" strokeOpacity="0.42" strokeWidth="1.4" />
          <text
            x="438"
            y="300"
            fill="#F5F7FA"
            fillOpacity="0.82"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontStyle="italic"
            fontSize="196"
          >
            V
          </text>

          <path d="M90 452 C 200 404, 286 474, 390 430 S 560 384, 670 420" fill="none" stroke={accent.primary} strokeWidth="2.4" strokeOpacity="0.85" />
          <path d="M90 470 C 210 426, 300 494, 410 448 S 570 406, 670 438" fill="none" stroke={accent.secondary} strokeWidth="1.2" strokeOpacity="0.4" />
          <path d="M90 486 C 218 450, 314 510, 424 466 S 578 428, 670 456" fill="none" stroke={accent.primary} strokeWidth="1" strokeOpacity="0.2" />

          <circle cx="390" cy="430" r="5" fill={accent.primary} />
          <circle cx="600" cy="408" r="3" fill={accent.secondary} />
          <path d="M674 180h26M674 202h44M674 224h30M674 246h38" stroke="#F5F7FA" strokeOpacity="0.22" strokeWidth="2" strokeLinecap="round" />
        </g>
      ) : null}

      {theme === "dining" ? (
        <g>
          <circle cx="586" cy="286" r="206" fill="none" stroke={accent.primary} strokeOpacity="0.14" />
          <circle cx="586" cy="286" r="156" fill="#0a1015" fillOpacity="0.7" stroke={accent.primary} strokeOpacity="0.4" strokeWidth="1.4" />
          <circle cx="586" cy="286" r="124" fill="none" stroke={accent.primary} strokeOpacity="0.18" strokeDasharray="2 8" />
          <circle cx="586" cy="286" r="84" fill={accent.primary} fillOpacity="0.07" stroke={accent.primary} strokeOpacity="0.55" />
          <circle cx="586" cy="286" r="38" fill="none" stroke={accent.secondary} strokeOpacity="0.7" />
          <path d="M566 260c10 14 10 38 0 52M606 260c-10 14-10 38 0 52M586 250v72" fill="none" stroke={accent.primary} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85" />
          <path d="M470 284c0-42 36-80 88-92M700 290c-14 42-50 74-96 84" fill="none" stroke={`url(#${id}-line)`} strokeWidth="1.4" strokeDasharray="4 8" />

          <g transform="rotate(-3 240 270)">
            <rect x="74" y="102" width="330" height="340" rx="18" fill="#080d12" stroke="#FFFFFF" strokeOpacity="0.13" />
            <rect x="98" y="128" width="84" height="26" rx="13" fill={accent.primary} fillOpacity="0.18" stroke={accent.primary} strokeOpacity="0.5" />
            <rect x="192" y="128" width="66" height="26" rx="13" fill="#FFFFFF" fillOpacity="0.04" stroke="#FFFFFF" strokeOpacity="0.12" />
            <rect x="268" y="128" width="54" height="26" rx="13" fill="#FFFFFF" fillOpacity="0.04" stroke="#FFFFFF" strokeOpacity="0.12" />
            <rect x="98" y="186" width="282" height="1" fill="#FFFFFF" fillOpacity="0.12" />
            {[0, 1, 2, 3].map((row) => (
              <g key={row} transform={`translate(0 ${220 + row * 52})`}>
                <circle cx="110" cy="0" r="10" fill={row === 1 ? accent.primary : "#FFFFFF"} fillOpacity={row === 1 ? 0.22 : 0.06} stroke={row === 1 ? accent.primary : "#FFFFFF"} strokeOpacity={row === 1 ? 0.5 : 0.14} />
                <rect x="134" y="-8" width={row === 1 ? 132 : 108} height="7" rx="3.5" fill="#F5F7FA" fillOpacity={row === 1 ? 0.82 : 0.38} />
                <rect x="134" y="6" width="72" height="5" rx="2.5" fill="#F5F7FA" fillOpacity="0.16" />
                <rect x="318" y="-4" width="44" height="8" rx="4" fill={accent.primary} fillOpacity={row === 1 ? 0.7 : 0.2} />
              </g>
            ))}
          </g>

          <g transform="rotate(6 504 128)">
            <rect x="432" y="66" width="150" height="126" rx="14" fill="#080d12" stroke="#FFFFFF" strokeOpacity="0.14" />
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3, 4].map((col) => (
                <circle
                  key={`${row}-${col}`}
                  cx={456 + col * 25}
                  cy={96 + row * 25}
                  r="4.5"
                  fill={row === 1 && col === 2 ? accent.primary : "#FFFFFF"}
                  fillOpacity={row === 1 && col === 2 ? 0.95 : 0.16}
                />
              )),
            )}
            <circle cx="459" cy="128" r="4.5" fill={accent.primary} />
            <circle cx="506" cy="124" r="11" fill="none" stroke={accent.primary} strokeOpacity="0.6" />
          </g>

          <path d="M404 320c36 24 70 18 98-6" fill="none" stroke={accent.primary} strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="3 7" />
          <circle cx="408" cy="322" r="4.5" fill={accent.primary} />
        </g>
      ) : null}

      {theme === "mobile-ml" ? (
        <g>
          <rect x="60" y="96" width="210" height="176" fill={`url(#${id}-dots)`} opacity="0.55" />

          <g stroke={`url(#${id}-line)`} strokeWidth="1.4" fill="none">
            <path d="M118 156 C 230 140, 310 170, 456 236" />
            <path d="M236 118 C 330 130, 390 160, 464 208" />
            <path d="M160 318 C 270 330, 350 300, 462 272" />
            <path d="M288 374 C 364 360, 416 324, 470 304" />
            <path d="M270 232 C 340 248, 398 250, 462 252" strokeDasharray="3 8" />
          </g>

          {[
            [118, 156, 7],
            [236, 118, 5],
            [160, 318, 8],
            [288, 374, 5],
            [270, 232, 6],
          ].map(([cx, cy, r]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r={Number(r) * 2.4} fill={accent.primary} fillOpacity="0.08" />
              <circle cx={cx} cy={cy} r={r} fill="#041014" stroke={accent.primary} strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r={Number(r) * 0.36} fill={accent.secondary} />
            </g>
          ))}

          <g transform="rotate(7 560 280)">
            <rect x="458" y="58" width="206" height="408" rx="34" fill="#050c11" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" />
            <rect x="472" y="76" width="178" height="372" rx="24" fill="#06131a" stroke={accent.primary} strokeOpacity="0.24" />
            <rect x="530" y="88" width="62" height="8" rx="4" fill="#030405" />

            <circle cx="561" cy="252" r="90" fill="none" stroke={accent.primary} strokeOpacity="0.14" />
            <circle cx="561" cy="252" r="64" fill={accent.primary} fillOpacity="0.07" stroke={accent.primary} strokeOpacity="0.75" strokeWidth="1.5" />
            <circle cx="561" cy="252" r="42" fill="none" stroke={accent.secondary} strokeOpacity="0.5" strokeDasharray="4 6" />
            <circle cx="561" cy="252" r="18" fill={accent.primary} fillOpacity="0.28" stroke={accent.secondary} strokeOpacity="0.85" />
            <path d="M561 172v160M481 252h160" stroke={accent.primary} strokeOpacity="0.22" strokeWidth="1" />
            <path d="M519 216c26-18 60-16 84 4" fill="none" stroke={accent.secondary} strokeOpacity="0.75" strokeWidth="1.6" strokeLinecap="round" />

            <rect x="494" y="130" width="60" height="7" rx="3.5" fill="#F5F7FA" fillOpacity="0.55" />
            <rect x="494" y="146" width="36" height="5" rx="2.5" fill="#F5F7FA" fillOpacity="0.2" />

            <rect x="496" y="352" width="130" height="1" fill="#FFFFFF" fillOpacity="0.12" />
            <rect x="496" y="372" width="62" height="7" rx="3.5" fill="#F5F7FA" fillOpacity="0.42" />
            <rect x="496" y="388" width="96" height="5" rx="2.5" fill="#F5F7FA" fillOpacity="0.18" />
            <rect x="496" y="412" width="130" height="22" rx="11" fill={accent.primary} fillOpacity="0.8" />
          </g>

          <path d="M698 118h34M698 134h20M698 430h26M698 446h40" stroke={accent.primary} strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
          <rect x="84" y="410" width="36" height="36" rx="6" fill="none" stroke={accent.primary} strokeOpacity="0.35" />
          <rect x="94" y="420" width="16" height="16" rx="3" fill={accent.primary} fillOpacity="0.55" />
        </g>
      ) : null}
    </svg>
  );
}

export function ProjectCover({
  name,
  category,
  focus,
  coverTheme,
  coverImage,
  coverAlt,
  index,
  className,
  priority = false,
}: ProjectCoverProps) {
  return (
    <div
      className={cn(
        "relative isolate aspect-[16/10] w-full overflow-hidden rounded-[1.35rem] border border-line bg-surface sm:rounded-[1.6rem]",
        className,
      )}
    >
      {coverImage ? (
        <Image
          src={coverImage}
          alt={coverAlt ?? `${name} project screenshot`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out"
        />
      ) : (
        <CoverArtwork theme={coverTheme} slug={name.toLowerCase().replace(/\s+/g, "-")} />
      )}

      {coverImage ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(3,4,5,0.78)_0%,rgba(3,4,5,0.34)_22%,rgba(3,4,5,0)_46%,rgba(3,4,5,0)_54%,rgba(3,4,5,0.9)_100%)]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(3,4,5,0.02)_0%,rgba(3,4,5,0)_42%,rgba(3,4,5,0.86)_100%)]"
        />
      )}

      <div className="absolute left-5 top-5 flex items-center gap-2.5 sm:left-6 sm:top-6">
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-electric shadow-[0_0_10px_rgba(0,229,255,0.9)]"
        />
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/70 sm:text-[10px]">
          {category}
        </span>
      </div>

      {index ? (
        <span className="absolute right-5 top-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 sm:right-6 sm:top-6">
          {index}
        </span>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
        <div>
          <p className="font-serif text-[2.2rem] leading-none italic tracking-[-0.01em] text-white sm:text-[2.9rem]">
            {name}
            <span className="text-electric">.</span>
          </p>
          {focus ? (
            <p className="mt-2.5 max-w-md font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-white/55">
              {focus}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
