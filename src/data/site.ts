import type { SocialLinks } from "@/types/content";

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProduction) {
    return `https://${vercelProduction.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}

/**
 * Single source of truth for identity and contact channels.
 *
 * Only verified values belong here. Empty strings are intentional and cause
 * the related link or channel to be omitted from the UI.
 */
export const siteConfig = {
  name: "Abdullah Zafar",
  shortName: "Abdullah",
  role: "Full-Stack Developer",
  discipline: "Computer Science graduate",
  url: resolveSiteUrl(),
  description:
    "Abdullah Zafar is a Full-Stack Developer and Computer Science graduate building modern web applications, scalable platforms, and interactive digital experiences.",
  shortDescription:
    "Full-Stack Developer and Computer Science graduate building modern web applications, scalable platforms, and interactive digital experiences.",
  email: "qazia7513@gmail.com",
  social: {
    github: "https://github.com/AbdullahZafar9",
    linkedin: "https://www.linkedin.com/in/abdullahzafar9",
  } satisfies SocialLinks,
  cvUrl: "/documents/abdullah-zafar-cv.pdf",
  navigation: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  secondaryNavigation: [
    { label: "Certifications", href: "/certifications" },
  ],
} as const;

export const hasConfiguredValue = (value: string | undefined | null): value is string =>
  typeof value === "string" && value.trim().length > 0;
