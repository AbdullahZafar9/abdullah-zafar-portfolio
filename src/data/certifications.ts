import type { Certification } from "@/types/content";

/**
 * Verified certifications only. Every entry is backed by a supplied document.
 */
export const certifications: Certification[] = [
  {
    id: "datheon-full-stack-internship",
    title: "Full Stack Web Development Internship",
    issuer: "Datheon — AI Systems & Automation Studio",
    issuedAt: "December 7, 2026",
    credentialId: "CERT-DT-2026-QDMAZ",
    credentialUrl: "https://datheon.in/verify?id=DT-2026-QDMAZ",
    image: "/images/certificates/datheon-internship-certificate.webp",
    imageAlt:
      "Datheon Certificate of Completion awarded to Abdullah Zafar for the Full Stack Web Development Internship",
    description:
      "Certificate of completion for a 4-week Full Stack Web Development Internship. The official Datheon performance scorecard records an overall composite score of 9.4 / 10 and Grade A+ (Distinction).",
    skills: ["Next.js", "React", "TypeScript", "PostgreSQL", "REST APIs"],
  },
];
