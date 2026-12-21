import type { ExperienceItem } from "@/types/content";

/**
 * Verified professional experience, sourced from the supplied CV, Datheon
 * internship certificate, and official performance scorecard.
 */
export const experience: ExperienceItem[] = [
  {
    id: "datheon-internship",
    company: "DATHEON",
    role: "Full-Stack Web Development Intern",
    type: "Internship · 4 weeks",
    period: {
      start: "2026-11",
      end: "2026-12",
      label: "November 2026 – December 2026 · 4 weeks",
    },
    summary:
      "Engineered and deployed end-to-end full-stack web features using Next.js, React, TypeScript, and PostgreSQL. Built modular frontend applications with REST API integrations, client-side state persistence, and dynamic filtering, alongside responsive UI, interactive task-management workflows, and live geolocation-based data dashboards.",
    responsibilities: [
      "Engineered and deployed end-to-end full-stack web features using Next.js, React, TypeScript, and PostgreSQL.",
      "Architected modular frontend applications with REST API integrations, client-side state persistence, and dynamic filtering.",
      "Implemented responsive UI components and interactive task-management workflows.",
      "Built live geolocation-based data dashboards.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "REST APIs",
    ],
    certificateId: "CERT-DT-2026-QDMAZ",
    verificationUrl: "https://datheon.in/verify?id=DT-2026-QDMAZ",
    documents: [
      {
        label: "Internship certificate",
        href: "/documents/experience/datheon-internship-certificate.pdf",
      },
      {
        label: "Performance scorecard",
        href: "/documents/experience/datheon-internship-scorecard.pdf",
      },
    ],
    evaluation: {
      score: "9.4 / 10",
      grade: "Grade A+ (Distinction)",
      detail:
        "Official Datheon performance scorecard and code audit, dated December 7, 2026.",
      breakdown: [
        { label: "Project architecture", value: "9.8 / 10" },
        { label: "Functional correctness", value: "9.5 / 10" },
        { label: "Code hygiene & standards", value: "9.8 / 10" },
        { label: "Error resilience & input", value: "8.2 / 10" },
      ],
    },
  },
];
