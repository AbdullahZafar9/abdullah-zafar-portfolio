import type { SkillGroup } from "@/types/content";

/**
 * Capability groups are derived strictly from technologies and domains present
 * in the supplied CV, project information, and internship documentation.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    description:
      "Building responsive interfaces and editorial web experiences with modern component architecture.",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "React Router",
      "Scroll-driven Interactions",
    ],
  },
  {
    id: "backend-data",
    title: "Backend & Data",
    description:
      "Working with relational data, authentication, authorization, and real-time API integrations.",
    items: [
      "PostgreSQL",
      "Supabase",
      "Supabase Auth",
      "Row-Level Security",
      "Role-Based Authorization",
      "REST APIs",
      "WebSockets",
      "Real-time Updates",
      "Firebase",
    ],
  },
  {
    id: "mobile-ml",
    title: "Mobile & Applied ML",
    description:
      "Developing cross-platform mobile applications that integrate inference APIs and device capabilities.",
    items: [
      "Flutter",
      "Dart",
      "GetX",
      "Firebase Auth",
      "AI Inference API",
      "Image Processing",
      "Client-side AES Encryption",
      "Cryptographic Hashing",
      "Geolocation",
    ],
  },
  {
    id: "delivery-workflow",
    title: "Delivery & Workflow",
    description:
      "Shipping media-rich applications with version control, modern image formats, CDN delivery, and motion architecture.",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "AVIF / WebP",
      "CDN Delivery",
      "Motion Architecture",
      "Asynchronous State Management",
    ],
  },
];

export const technologyMarquee = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript (ES6+)",
  "PostgreSQL",
  "Supabase",
  "Row-Level Security",
  "React Router",
  "Tailwind CSS",
  "WebSockets",
  "Flutter",
  "Dart",
  "GetX",
  "Firebase",
  "REST APIs",
  "AVIF / WebP",
  "Vercel",
];
