export type ProjectSlug =
  | "singlecart"
  | "vignette"
  | "urban-bites"
  | "skin-vision";

export type CoverTheme =
  | "marketplace"
  | "editorial"
  | "dining"
  | "mobile-ml";

export interface ProjectLinks {
  demo?: string;
  github?: string;
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface CaseStudyScreenshot {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ProjectCaseStudy {
  overview: string[];
  problem?: string[];
  objectives?: string[];
  role?: {
    title: string;
    summary: string;
    responsibilities: string[];
  };
  architecture?: {
    layer: string;
    detail: string;
  }[];
  implementation?: {
    title: string;
    description: string;
    details?: string[];
  }[];
  technicalDecisions?: {
    title: string;
    rationale: string;
  }[];
  challenges?: {
    challenge: string;
    solution: string;
  }[];
  results?: {
    value: string;
    label: string;
    detail?: string;
  }[];
  futureImprovements?: string[];
  screenshots?: CaseStudyScreenshot[];
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  category: string;
  focus?: string;
  tagline: string;
  summary: string;
  stack: string[];
  highlights: ProjectHighlight[];
  coverTheme: CoverTheme;
  coverImage?: string;
  coverAlt?: string;
  links: ProjectLinks;
  caseStudy: ProjectCaseStudy;
  featured: boolean;
}

export interface ExperienceDocument {
  label: string;
  href: string;
}

export interface ExperienceEvaluation {
  score: string;
  grade: string;
  detail: string;
  breakdown: {
    label: string;
    value: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  period: {
    start: string;
    end: string;
    label: string;
  };
  summary: string;
  responsibilities: string[];
  technologies: string[];
  certificateId?: string;
  verificationUrl?: string;
  documents?: ExperienceDocument[];
  evaluation?: ExperienceEvaluation;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period?: string;
  details?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issuedAt: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
  imageAlt?: string;
  description?: string;
  skills?: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
}
