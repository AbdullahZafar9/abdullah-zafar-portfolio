import type { Project, ProjectSlug } from "@/types/content";

/**
 * Verified project content. Everything here is sourced from Abdullah's CV,
 * supplied project links, and the live deployed applications. Optional
 * case-study sections render only when populated.
 */
export const projects: Project[] = [
  {
    slug: "singlecart",
    name: "SingleCart",
    category: "Multi-Tenant SaaS Marketplace",
    focus: "Multi-Tenant Architecture & Unified Cross-Store Cart",
    tagline:
      "A three-sided multi-tenant e-commerce platform built around one unified cross-store cart.",
    summary:
      "A three-sided multi-tenant marketplace built with React, Supabase, and PostgreSQL — unifying multiple boutiques into one cart with RLS-protected tenant data, role-based panels, and real-time order tracking.",
    stack: [
      "React",
      "Supabase",
      "PostgreSQL",
      "Row-Level Security",
      "Supabase Auth",
      "WebSockets",
      "Role-Based Access",
    ],
    highlights: [
      {
        title: "Unified cross-store cart",
        description:
          "Shoppers browse multiple boutique storefronts and drop items from different stores into a single cart.",
      },
      {
        title: "Three-sided platform",
        description:
          "Customer shopping, retailer fulfilment, and mall administration each have dedicated flows.",
      },
      {
        title: "Tenant isolation with RLS",
        description:
          "PostgreSQL Row-Level Security policies and automated database triggers enforce strict tenant data isolation.",
      },
      {
        title: "Auth and role-based routes",
        description:
          "Supabase Auth, server-side credential verification, and role-based route protection guard the admin and retailer panels.",
      },
      {
        title: "Real-time order tracking",
        description:
          "Real-time order tracking and fulfilment status pipelines are powered by Supabase WebSockets.",
      },
      {
        title: "Account and re-authentication flows",
        description:
          "Retailer account provisioning, password recovery, and administrative re-authentication secure sensitive operations.",
      },
    ],
    coverTheme: "marketplace",
    coverImage: "/images/projects/singlecart/landing.webp",
    coverAlt:
      "SingleCart landing page with the headline One Unified Cart. Infinite Boutiques.",
    links: {
      demo: "https://singlecart.vercel.app/",
      github: "https://github.com/AbdullahZafar9/SingleCart",
    },
    featured: true,
    caseStudy: {
      overview: [
        "SingleCart is a three-sided multi-tenant e-commerce platform that brings multiple boutique storefronts under one digital mall. Shoppers fill a single cross-store cart and track doorstep delivery, retailers manage fulfilment from a dedicated panel, and mall administrators oversee the platform.",
        "The build is centred on secure multi-tenancy: Supabase Auth and server-side credential verification protect role-based routes, while PostgreSQL Row-Level Security policies and automated triggers isolate tenant data. Real-time order updates are delivered through Supabase WebSockets.",
      ],
      role: {
        title: "Full-stack developer",
        summary:
          "Built the platform's customer, retailer, and admin flows, its Supabase data layer, and its real-time order pipeline.",
        responsibilities: [
          "Engineered a three-sided multi-tenant e-commerce platform featuring a unified cross-store shopping cart architecture.",
          "Implemented Supabase Auth, server-side credential verification, and role-based route protection across admin and retailer panels.",
          "Designed PostgreSQL Row-Level Security policies and automated database triggers to enforce strict tenant data isolation.",
          "Developed real-time order tracking and fulfilment status pipelines using Supabase WebSockets.",
          "Built retailer account provisioning, password recovery, and administrative re-authentication flows for sensitive operations.",
        ],
      },
      architecture: [
        {
          layer: "Client",
          detail:
            "React frontend with storefront, retailer, and mall-administration experiences.",
        },
        {
          layer: "Auth & roles",
          detail:
            "Supabase Auth with server-side credential verification and role-based route protection for retailer and admin areas.",
        },
        {
          layer: "Data & isolation",
          detail:
            "PostgreSQL with Row-Level Security policies and automated triggers enforcing tenant data isolation.",
        },
        {
          layer: "Real-time",
          detail:
            "Supabase WebSockets carry order tracking and fulfilment status updates.",
        },
      ],
      implementation: [
        {
          title: "One cart across every boutique",
          description:
            "Shopping is built around a single bag that spans the mall's storefronts, so items from different boutiques are checked out together rather than store by store.",
        },
        {
          title: "Role-aware panels",
          description:
            "Retailer and administrative areas are gated by role-based route protection, with dedicated provisioning, password recovery, and re-authentication flows for sensitive actions.",
        },
        {
          title: "Order tracking pipeline",
          description:
            "Orders move through a real-time fulfilment status pipeline, with updates pushed over Supabase WebSockets and surfaced to shoppers as tracked doorstep delivery.",
        },
      ],
      technicalDecisions: [
        {
          title: "Row-Level Security in PostgreSQL",
          rationale:
            "Tenant isolation is enforced in the database with RLS policies and triggers rather than relying only on application-layer checks.",
        },
        {
          title: "Supabase as the backend",
          rationale:
            "Supabase combines authentication, PostgreSQL, and real-time channels in one platform, matching the need for secure tenant data and live order updates.",
        },
      ],
      screenshots: [
        {
          src: "/images/projects/singlecart/landing.webp",
          alt: "SingleCart landing page with the headline One Unified Cart. Infinite Boutiques.",
          caption:
            "Landing page — one unified cart spanning boutique storefronts.",
          width: 1440,
          height: 900,
        },
        {
          src: "/images/projects/singlecart/marketplace.webp",
          alt: "SingleCart digital mall listing boutique stores with category filters and a search bar.",
          caption:
            "The digital mall — store directory with categories, search, and featured boutiques.",
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  {
    slug: "vignette",
    name: "Vignette",
    category: "Photography & Editorial Platform",
    focus: "Technical Motion Architecture & Media Optimization",
    tagline:
      "A photography and editorial archive shaped by scroll-driven motion and optimized media delivery.",
    summary:
      "An editorial photography archive built with Next.js, React, and TypeScript — pairing scroll-driven motion choreography with AVIF/WebP media delivered through a CDN.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Scroll-Driven Motion",
      "AVIF",
      "WebP",
      "CDN",
    ],
    highlights: [
      {
        title: "Scroll-driven storytelling",
        description:
          "Sections unfold through scroll-driven interactions, including a progressive optical zoom study and a staggered plate archive.",
      },
      {
        title: "Custom motion choreography",
        description:
          "Client-side motion is choreographed across devices, from progressive reveals to parallax galleries.",
      },
      {
        title: "Modern image formats",
        description:
          "Archive imagery is served in optimized AVIF and WebP formats.",
      },
      {
        title: "Automated CDN delivery",
        description:
          "An automated cloud CDN asset delivery pipeline distributes optimized imagery.",
      },
      {
        title: "Typed Next.js build",
        description:
          "The platform is built with Next.js, React, and TypeScript.",
      },
    ],
    coverTheme: "editorial",
    coverImage: "/images/projects/vignette/hero.webp",
    coverAlt:
      "Vignette archive landing screen with the word VIGNETTE in large serif type against a dark background.",
    links: {
      demo: "https://vignette-archive.vercel.app/",
      github: "https://github.com/AbdullahZafar9/vignette",
    },
    featured: true,
    caseStudy: {
      overview: [
        "Vignette is a photography and editorial platform built with Next.js, React, and TypeScript. It presents a curated archive as a long-form editorial monograph, with sections for curatorial philosophy, an optical zoom study, a staggered plate gallery, and extracted colour palettes.",
        "Its technical focus is motion architecture and media optimization: scroll-driven interactions choreograph how each section enters the viewport, while images are delivered in AVIF and WebP through an automated cloud CDN pipeline.",
      ],
      role: {
        title: "Developer",
        summary:
          "Built the editorial platform, its scroll-driven motion system, and its media delivery pipeline, and curated the photographic archive presented on the site.",
        responsibilities: [
          "Built an editorial photography platform with Next.js, React, and TypeScript.",
          "Implemented scroll-driven interactions and custom client-side motion choreography across devices.",
          "Configured automated cloud CDN asset delivery to serve optimized AVIF and WebP imagery.",
        ],
      },
      architecture: [
        {
          layer: "Framework",
          detail: "Next.js with React and TypeScript.",
        },
        {
          layer: "Motion",
          detail:
            "Scroll-driven interactions and client-side motion choreography control reveals, parallax plates, and the optical zoom study.",
        },
        {
          layer: "Media",
          detail:
            "AVIF and WebP assets are produced and distributed through an automated cloud CDN pipeline.",
        },
      ],
      implementation: [
        {
          title: "Editorial scroll architecture",
          description:
            "Long-form sections — curatorial philosophy, a multi-phase frame study, and a vertical plate archive — are sequenced as scroll-linked experiences rather than static pages.",
        },
        {
          title: "Optical zoom study",
          description:
            "An 'Anatomy of a Master Frame' section magnifies a photograph progressively as the visitor scrolls, paired with notes on composition, natural light, and colour.",
        },
        {
          title: "Chromatic palette extraction",
          description:
            "Archive plates include extracted colour palettes that can be copied as hex values.",
        },
        {
          title: "Media delivery",
          description:
            "Images are optimized into AVIF and WebP and served through a CDN to support a media-heavy editorial experience.",
        },
      ],
      technicalDecisions: [
        {
          title: "Modern image formats with CDN delivery",
          rationale:
            "AVIF and WebP keep image payloads small while the cloud CDN pipeline handles distribution for a media-heavy archive.",
        },
        {
          title: "Client-side motion choreography",
          rationale:
            "Scroll-driven interactions and custom client-side motion are tuned across devices so the editorial presentation stays fluid on each viewport.",
        },
      ],
      screenshots: [
        {
          src: "/images/projects/vignette/hero.webp",
          alt: "Vignette archive landing screen showing the title VIGNETTE in large serif letters and the subtitle Curated by Abdullah Zafar.",
          caption:
            "Archive landing — a typographic hero introducing the monograph.",
          width: 1440,
          height: 900,
        },
        {
          src: "/images/projects/vignette/scroll-zoom.webp",
          alt: "Vignette Anatomy of a Master Frame section showing a photograph of a cat in grass with a magnification indicator.",
          caption:
            "Optical zoom study — progressive magnification inside 'Anatomy of a Master Frame'.",
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  {
    slug: "urban-bites",
    name: "Urban Bites",
    category: "Cafe & Dining Platform",
    focus: "Dynamic Menu & Table-Booking Workflows",
    tagline:
      "A dynamic cafe and dining platform for real-time menus, multi-field filtering, and table booking.",
    summary:
      "A responsive cafe and dining platform built with React, React Router, Supabase, and modular CSS custom properties — featuring dynamic menu management, multi-field filtering, menu configurators, and multi-step booking workflows with local persistence.",
    stack: [
      "React",
      "React Router",
      "Supabase",
      "PostgreSQL",
      "CSS Custom Properties",
    ],
    highlights: [
      {
        title: "Real-time menu management",
        description:
          "Relational Supabase schemas power dynamic menu management.",
      },
      {
        title: "Multi-field filtering",
        description:
          "Guests can filter menu items across multiple fields, including categories and search.",
      },
      {
        title: "Interactive menu configurators",
        description:
          "Menu items can be configured interactively within the ordering flow.",
      },
      {
        title: "Multi-step table booking",
        description:
          "Table reservations run through a multi-step booking workflow with local persistence.",
      },
      {
        title: "Responsive React Router frontend",
        description:
          "The interface uses React Router and modular CSS custom properties for responsive theming.",
      },
    ],
    coverTheme: "dining",
    coverImage: "/images/projects/urban-bites/menu.webp",
    coverAlt:
      "Urban Bites daily menu page with category filters and cards showing coffee photographs, prices, and order buttons.",
    links: {
      demo: "https://urbanbites-app.vercel.app/",
      github: "https://github.com/AbdullahZafar9/urban_bites",
    },
    featured: true,
    caseStudy: {
      overview: [
        "Urban Bites is a cafe and dining web application built with React, React Router, and Supabase. It combines a dynamic menu, multi-field filtering, interactive configurators, and table-booking workflows in a responsive interface.",
        "Relational Supabase schemas back live menu management, while modular CSS custom properties keep the dining experience consistent across screen sizes.",
      ],
      role: {
        title: "Developer",
        summary:
          "Built the dining platform's frontend, Supabase data layer, and ordering and booking workflows.",
        responsibilities: [
          "Built a responsive dining web interface with React, React Router, and modular CSS custom properties.",
          "Integrated relational Supabase database schemas for real-time menu management and multi-field filtering.",
          "Developed interactive menu configurators and multi-step table-booking workflows with local persistence.",
        ],
      },
      architecture: [
        {
          layer: "Frontend",
          detail: "React with React Router and modular CSS custom properties.",
        },
        {
          layer: "Data",
          detail:
            "Supabase relational schemas providing live menu data and multi-field filtering.",
        },
        {
          layer: "Client state",
          detail:
            "Menu configurator state and multi-step booking progress persist locally across the flow.",
        },
      ],
      implementation: [
        {
          title: "Dynamic menu and filters",
          description:
            "Menu items are managed through Supabase and can be filtered across multiple fields, with categories spanning beverages, breakfast, lunch, desserts, and snacks.",
        },
        {
          title: "Interactive menu configurators",
          description:
            "Configurators let guests customise menu items during the ordering flow.",
        },
        {
          title: "Table booking workflow",
          description:
            "Reservations follow a multi-step workflow that keeps guest progress persisted locally between steps.",
        },
      ],
      technicalDecisions: [
        {
          title: "Supabase for menu data",
          rationale:
            "Relational Supabase schemas support dynamic menu management and multi-field filtering without a separate backend.",
        },
        {
          title: "Local persistence in booking",
          rationale:
            "Multi-step booking state is persisted locally as guests move through the reservation flow.",
        },
      ],
      screenshots: [
        {
          src: "/images/projects/urban-bites/menu.webp",
          alt: "Urban Bites menu page showing category filters and menu cards with photographs, prices, and order buttons.",
          caption:
            "Daily menu — category filters, search, and item cards with ordering actions.",
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  {
    slug: "skin-vision",
    name: "Skin Vision",
    category: "Mobile Application · Applied ML",
    focus: "Final Year Project · Flutter & Applied ML",
    tagline:
      "A final-year ML-powered mobile application with remote AI inference, encrypted payloads, and localized doctor discovery.",
    summary:
      "A final-year ML-powered mobile application built with Flutter, Dart, and GetX, integrating Firebase authentication, remote AI inference endpoints, AES encryption, diagnostic history, and geolocation-based doctor discovery.",
    stack: [
      "Flutter",
      "Dart",
      "GetX",
      "Firebase",
      "AI Inference API",
      "AES Encryption",
      "Geolocator",
    ],
    highlights: [
      {
        title: "Remote AI inference",
        description:
          "Image payloads are sent to remote AI inference endpoints through asynchronous multipart HTTP requests.",
      },
      {
        title: "Client-side encryption",
        description:
          "Client-side AES encryption and cryptographic hashing are integrated into the app's data handling.",
      },
      {
        title: "Firebase authentication",
        description:
          "User accounts are backed by Firebase authentication with multi-role data structures.",
      },
      {
        title: "Persistent diagnostic history",
        description:
          "Diagnostic history logs persist within the app for each user.",
      },
      {
        title: "Localized doctor discovery",
        description:
          "Geolocator APIs support localized doctor discovery around the user.",
      },
      {
        title: "Flutter + GetX architecture",
        description:
          "The cross-platform interface is built with the Flutter SDK, Dart, and GetX state management.",
      },
    ],
    coverTheme: "mobile-ml",
    links: {},
    featured: true,
    caseStudy: {
      overview: [
        "Skin Vision is a final-year ML-powered mobile application built with Flutter, Dart, and GetX. It combines a cross-platform interface with Firebase-backed authentication and remote AI inference.",
        "Images are transmitted to remote inference endpoints as asynchronous multipart HTTP requests, with client-side AES encryption and cryptographic hashing integrated alongside persistent diagnostic history and localized doctor discovery.",
      ],
      role: {
        title: "Developer · Final Year Project",
        summary:
          "Built the cross-platform mobile app, its inference upload flow, and its Firebase-backed data layer as the final-year project.",
        responsibilities: [
          "Developed a cross-platform mobile application interface using the Flutter SDK, Dart, and GetX state management.",
          "Implemented asynchronous multipart HTTP requests to transmit image payloads to remote AI inference endpoints.",
          "Built Firebase-backed user authentication, multi-role data structures, and persistent diagnostic history logs.",
          "Integrated client-side AES encryption, cryptographic hashing, and localized doctor discovery using geolocator APIs.",
        ],
      },
      architecture: [
        {
          layer: "Mobile client",
          detail: "Flutter SDK with Dart and GetX state management.",
        },
        {
          layer: "Auth & data",
          detail:
            "Firebase-backed user authentication, multi-role data structures, and persistent diagnostic history logs.",
        },
        {
          layer: "Inference",
          detail:
            "Asynchronous multipart HTTP requests send image payloads to remote AI inference endpoints.",
        },
        {
          layer: "Security & location",
          detail:
            "Client-side AES encryption, cryptographic hashing, and geolocator-based localized doctor discovery.",
        },
      ],
      implementation: [
        {
          title: "Inference request pipeline",
          description:
            "Image payloads are transmitted to remote AI inference endpoints using asynchronous multipart HTTP requests.",
        },
        {
          title: "Authentication and history",
          description:
            "Firebase-backed authentication supports multi-role data structures and persistent diagnostic history logs.",
        },
        {
          title: "Privacy and local discovery",
          description:
            "Client-side AES encryption and cryptographic hashing are integrated alongside geolocator APIs for localized doctor discovery.",
        },
      ],
    },
  },
];

export const projectSlugs = projects.map((project) => project.slug);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getRelatedProjects(slug: ProjectSlug, limit = 3): Project[] {
  return projects.filter((project) => project.slug !== slug).slice(0, limit);
}

export const projectSlugList: ProjectSlug[] = projectSlugs;
