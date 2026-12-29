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
    focus: "Multi-Tenant Architecture, Unified Cart & Cart-Level Tracking",
    tagline:
      "A three-sided multi-tenant digital galleria built around one unified cross-store cart and cart-level tracking.",
    summary:
      "A three-sided multi-tenant marketplace built with React, Supabase, and PostgreSQL — pairing an editorial Galleria storefront with one unified cross-store cart, shared cart-level tracking, least-privilege RLS, validated order RPCs, and service-role Edge Functions.",
    stack: [
      "React",
      "Supabase",
      "PostgreSQL",
      "Row-Level Security",
      "Supabase Auth",
      "Edge Functions",
      "Realtime WebSockets",
      "Role-Based Access",
    ],
    highlights: [
      {
        title: "Unified cross-store cart",
        description:
          "Shoppers browse boutique storefronts in an editorial digital galleria and drop items from different houses into one bag for a single checkout.",
      },
      {
        title: "Cart-level tracking",
        description:
          "One Cart Tracking ID and doorstep PIN cover every store order created at checkout, and a single lookup returns the cart summary alongside each store's fulfilment pipeline.",
      },
      {
        title: "Galleria Editorial design system",
        description:
          "A warm parchment, oxblood, and ink visual language with editorial display type, monospaced labels, split auth gateways, and shared tokens spans the customer, retailer, and admin flows.",
      },
      {
        title: "Validated order RPCs",
        description:
          "Order totals are recomputed server-side from catalog prices, tracking codes and PINs are persisted in PostgreSQL, and doorstep completion requires the customer's PIN with attempt lockout.",
      },
      {
        title: "Least-privilege tenant isolation",
        description:
          "RLS plus a restricted public storefront view keep contact details private, block direct anonymous order writes, hide store applications, and gate products on approved retailers.",
      },
      {
        title: "Server-side auth Edge Functions",
        description:
          "Admin-only provisioning, mobile-number sign-in, and mobile password reset run in Supabase Edge Functions with the service-role key never reaching the browser.",
      },
      {
        title: "Real-time order tracking",
        description:
          "Cart-level status, per-store parcel updates, and retailer fulfilment queues stay live through validated RPCs and Supabase Realtime.",
      },
    ],
    coverTheme: "marketplace",
    coverImage: "/images/projects/singlecart/landing.webp",
    coverAlt:
      "SingleCart editorial landing page with the headline One Unified Cart. Infinite Boutiques. over a warm parchment layout and curated product stage.",
    links: {
      demo: "https://singlecart.vercel.app/",
      github: "https://github.com/AbdullahZafar9/SingleCart",
    },
    featured: true,
    caseStudy: {
      overview: [
        "SingleCart is a three-sided multi-tenant e-commerce platform that brings multiple boutique storefronts under one digital galleria. Shoppers fill a single cross-store cart, check out once, and follow every store parcel from one shared Cart Tracking ID; retailers manage fulfilment from a dedicated panel, and mall administrators oversee the platform.",
        "The experience is wrapped in a Galleria Editorial design system — warm parchment surfaces, oxblood and ink accents, editorial display typography, monospaced micro-labels, hairline geometry, and split auth gateways across the customer, retailer, and admin flows.",
        "The build is centred on secure multi-tenancy: Supabase Auth, service-role Edge Functions, and role-based routes protect privileged flows, while PostgreSQL Row-Level Security, a restricted storefront view, and validated RPCs isolate tenant data and keep contact PII out of the browser. Cart-level tracking and fulfilment updates stream through Supabase Realtime.",
      ],
      role: {
        title: "Full-stack developer",
        summary:
          "Built the platform's customer, retailer, and admin experiences, its Galleria Editorial design system, its hardened Supabase data layer, and its cart-level real-time tracking pipeline.",
        responsibilities: [
          "Engineered a three-sided multi-tenant e-commerce platform with an editorial Galleria storefront and a unified cross-store cart.",
          "Designed the Galleria Editorial design system — parchment, oxblood, and ink tokens, editorial type, split auth gateways, and shared visual primitives — across all customer, retailer, and admin surfaces.",
          "Implemented Supabase Auth, role-based route guards, and service-role Edge Functions for admin-only provisioning, mobile-number sign-in, and mobile password reset.",
          "Designed PostgreSQL Row-Level Security policies, triggers, and a restricted public storefront view to isolate tenants and keep contact details private.",
          "Built validated `SECURITY DEFINER` order RPCs that recompute totals server-side, create per-store tracking references plus one shared cart-level tracking code and PIN per checkout, enforce status transitions, and lock PIN confirmation after repeated failures.",
          "Developed cart-level real-time tracking and fulfilment status pipelines using Supabase Realtime WebSockets.",
        ],
      },
      architecture: [
        {
          layer: "Client",
          detail:
            "React single-page app with a Galleria Editorial design system spanning the landing page, digital galleria directory, boutique storefronts, bag, checkout, tracking dossier, and role-guarded retailer and admin portals.",
        },
        {
          layer: "Auth & Edge Functions",
          detail:
            "Supabase Auth plus Deno Edge Functions for admin-only retailer provisioning, mobile-number sign-in, and mobile password reset — keeping the service-role key server-side.",
        },
        {
          layer: "Data & isolation",
          detail:
            "PostgreSQL with Row-Level Security, a least-privilege `public_shops` view, write-only application inserts, and validated RPCs for order creation, cart-level tracking, status updates, and PIN confirmation.",
        },
        {
          layer: "Real-time",
          detail:
            "Supabase Realtime channels carry order, fulfilment, and application updates to the tracking dossier, retailer console, and admin gateway.",
        },
      ],
      implementation: [
        {
          title: "Galleria Editorial storefront",
          description:
            "The landing page, directory, boutique storefronts, bag, checkout, tracker, and role gateways share a warm parchment, oxblood, and ink system with editorial display type, monospaced labels, hairline geometry, and a shared `AuthShell` with custom monoline icons.",
        },
        {
          title: "One bag across every boutique",
          description:
            "Shopping is built around a single bag that spans the mall's boutique storefronts, so pieces from different houses are checked out together rather than store by store.",
        },
        {
          title: "Cart-level tracking and fulfilment pipeline",
          description:
            "Each checkout generates one Cart Tracking ID and a shared doorstep PIN across all of its per-store orders, while every store order keeps its own fulfilment reference. Shoppers look up a cart with Tracking ID plus phone last four to see an overall status and each store's parcel; `create_order`, `track_order`, `update_order_status`, and `confirm_order_delivery` validate inputs, recompute totals, enforce pipeline transitions, and lock PIN confirmation after five wrong attempts.",
        },
        {
          title: "Role-aware editorial gateways",
          description:
            "Retailer and admin portals use split editorial sign-in screens and role-based route protection, with dedicated provisioning, password recovery, and re-authentication flows for sensitive actions.",
        },
        {
          title: "Private-by-default public surface",
          description:
            "The public directory reads `public_shops` without email or phone columns, direct anonymous order writes are revoked, and store applications are insert-only for applicants so applicant PII is never readable from the browser.",
        },
      ],
      technicalDecisions: [
        {
          title: "Row-Level Security in PostgreSQL",
          rationale:
            "Tenant isolation and PII protection are enforced in the database with RLS policies, explicit table privileges, and triggers rather than relying only on application-layer checks.",
        },
        {
          title: "Database-validated RPC boundaries",
          rationale:
            "Order creation, cart-level tracking, status transitions, and PIN confirmation go through `SECURITY DEFINER` functions that validate inputs, recompute prices, return minimal fields, and enforce pipeline transitions and lockouts.",
        },
        {
          title: "Cart-level tracking key separate from per-store orders",
          rationale:
            "A checkout can split into several per-store orders, so each row keeps its own unique `tracking_id` while sharing a `cart_tracking_id` and doorstep PIN. That gives customers one code for the whole cart while retailers fulfil their parcel independently; legacy orders fall back to `tracking_id`, and `track_order` aggregates the cart.",
        },
        {
          title: "Service-role Edge Functions",
          rationale:
            "Identity lookups by mobile number and admin-only account provisioning need service-role access; running them in Edge Functions keeps that key off the client and lets public signup stay disabled.",
        },
        {
          title: "Shared editorial design system",
          rationale:
            "A single token layer plus shared `AuthShell` and monoline icon primitives keep the Galleria Editorial language consistent across the customer mall, tracking dossier, retailer console, and admin gateway without duplicating layouts.",
        },
        {
          title: "Supabase as the backend",
          rationale:
            "Supabase combines authentication, PostgreSQL, Edge Functions, and real-time channels in one platform, matching the need for secure tenant data and live order updates.",
        },
      ],
      screenshots: [
        {
          src: "/images/projects/singlecart/landing.webp",
          alt: "SingleCart editorial landing page with the headline One Unified Cart. Infinite Boutiques., warm parchment layout, and a curated product stage.",
          caption:
            "Landing page — the Galleria Editorial entrance to the digital mall.",
          width: 1140,
          height: 838,
        },
        {
          src: "/images/projects/singlecart/mall-directory.webp",
          alt: "SingleCart digital galleria directory with search, category filters, and featured boutique storefront cards.",
          caption:
            "The digital galleria — searchable directory of boutique houses and categories.",
          width: 1140,
          height: 838,
        },
        {
          src: "/images/projects/singlecart/storefront.webp",
          alt: "Kinetics Apparel Co. boutique storefront in SingleCart with an editorial brand header, category filters, and the store catalog.",
          caption:
            "Boutique storefront — editorial brand masthead, category filters, and product catalog.",
          width: 1140,
          height: 838,
        },
        {
          src: "/images/projects/singlecart/cart.webp",
          alt: "SingleCart slide-out bag titled Your Bag with a product line item, quantity stepper, subtotal, and Proceed to Instant Checkout button.",
          caption:
            "Unified bag — items from multiple houses stay in one checkout.",
          width: 1140,
          height: 838,
        },
        {
          src: "/images/projects/singlecart/checkout.webp",
          alt: "SingleCart Express Doorstep Checkout modal with recipient, phone, and delivery address fields, address presets, order total, and Place Order Now button.",
          caption:
            "Concierge checkout — cash-on-delivery details create per-store orders under one shared Cart Tracking ID.",
          width: 1140,
          height: 838,
        },
        {
          src: "/images/projects/singlecart/tracker-lookup.webp",
          alt: "SingleCart Live Parcel Tracker lookup modal asking for a Tracking ID and phone last 4 digits.",
          caption:
            "Private tracking lookup — Cart Tracking ID plus phone last four unlocks the parcel dossier.",
          width: 1140,
          height: 838,
        },
        {
          src: "/images/projects/singlecart/tracker-status.webp",
          alt: "SingleCart Live Parcel Tracker showing Confirmed status, a four-stage progress pipeline, due-at-doorstep total, and delivery details.",
          caption:
            "Live parcel tracker — status pipeline and delivery dossier for a tracked order.",
          width: 1140,
          height: 838,
        },
        {
          src: "/images/projects/singlecart/retailer-login.webp",
          alt: "SingleCart Retailer Portal sign-in screen with a split editorial gateway panel, email or mobile field, and password field.",
          caption:
            "Retailer gateway — editorial split-screen sign-in for store operations.",
          width: 1140,
          height: 838,
        },
        {
          src: "/images/projects/singlecart/retailer-dashboard.webp",
          alt: "SingleCart retailer operations console for Kinetics Apparel Co. in demo mode, showing order and revenue metrics, navigation tabs, date filters, and the incoming orders and fulfilment queue.",
          caption:
            "Retailer operations — live fulfilment queue, catalog, reviews, and store banner management.",
          width: 1140,
          height: 838,
        },
        {
          src: "/images/projects/singlecart/admin-login.webp",
          alt: "SingleCart Mall Executive Portal sign-in screen with a split editorial gateway panel, admin email and password fields, and Access Command Center button.",
          caption:
            "Admin gateway — executive portal for provisioning stores and mall oversight.",
          width: 1140,
          height: 838,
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
    focus: "Secure Ordering, Table Booking & Admin Operations",
    tagline:
      "A full-stack cafe and dining platform with configurable ordering, table booking, and an RLS-protected barista operations dashboard.",
    summary:
      "A full-stack cafe and dining platform built with React, React Router, and Supabase — combining a multi-category menu, configurable ordering, dine-in and takeaway checkout, table reservations, and a role-gated admin dashboard backed by PostgreSQL Row-Level Security and real-time updates.",
    stack: [
      "React",
      "React Router",
      "Supabase",
      "PostgreSQL",
      "Supabase Auth",
      "Row-Level Security",
      "Supabase Realtime",
      "CSS Custom Properties",
    ],
    highlights: [
      {
        title: "Configurable ordering & checkout",
        description:
          "Thirty dishes across five categories support instant search, recipe details, barista-style customizers, and a unified dine-in, takeaway, or delivery checkout.",
      },
      {
        title: "Barista & admin operations",
        description:
          "A dedicated operations dashboard manages live orders, reservations, menu products, and date-range sales analytics.",
      },
      {
        title: "Protected admin access",
        description:
          "Supabase Auth with app_metadata role checks gates the admin portal, and destructive actions require password re-authentication.",
      },
      {
        title: "Row-Level Security boundary",
        description:
          "PostgreSQL RLS enforces least privilege: public menu reads, anonymous order and reservation inserts, and admin-only mutations for orders, reservations, and products.",
      },
      {
        title: "PII-safe table availability",
        description:
          "A SECURITY DEFINER RPC exposes only date, time slot, and seating zone for live availability without granting anonymous reads on guest details.",
      },
      {
        title: "Real-time operations feed",
        description:
          "Supabase Realtime streams incoming orders and reservations to the admin dashboard as they happen.",
      },
    ],
    coverTheme: "dining",
    coverImage: "/images/projects/urban-bites/landing.webp",
    coverAlt:
      "Urban Bites landing screen with the UrbanBites wordmark, tagline, and Explore Menu & Order button over a dark coffee backdrop.",
    links: {
      demo: "https://urbanbites-app.vercel.app/",
      github: "https://github.com/AbdullahZafar9/urban_bites",
    },
    featured: true,
    caseStudy: {
      overview: [
        "Urban Bites is a cafe and dining web application built with React, React Router, and Supabase. Guests explore a thirty-dish menu across five categories, configure drinks and dishes, and move through a single checkout that supports dine-in table booking, takeaway, and delivery.",
        "Behind the counter, a role-gated barista and admin dashboard tracks live orders and reservations, manages menu products, and visualises sales over custom date ranges. Supabase Auth, PostgreSQL Row-Level Security, and real-time subscriptions carry the platform's operational and security model.",
      ],
      role: {
        title: "Full-stack developer",
        summary:
          "Built the customer ordering experience, the Supabase data and auth layer, and the real-time admin operations dashboard.",
        responsibilities: [
          "Built a responsive dining frontend with React, React Router, and a persisted light/dark espresso theme using modular CSS custom properties.",
          "Implemented configurable menu ordering, recipe detail flows, dine-in, takeaway, and delivery checkout modes, and digital receipt generation.",
          "Designed Supabase schemas and Row-Level Security policies for menu products, orders, reservations, and admin-only operations.",
          "Built a barista and admin operations dashboard with live order and reservation queues, status management, product management, and date-range analytics.",
          "Added Supabase Auth with app_metadata role claims, password re-authentication for sensitive actions, and a SECURITY DEFINER RPC for PII-safe table availability.",
        ],
      },
      architecture: [
        {
          layer: "Frontend",
          detail:
            "React 18 with React Router, modular CSS custom properties, and a persisted light/dark espresso theme.",
        },
        {
          layer: "Auth & access control",
          detail:
            "Supabase Auth with app_metadata admin role checks in the route guard; PostgreSQL RLS policies and grants enforce least privilege for anon and authenticated roles.",
        },
        {
          layer: "Data",
          detail:
            "Supabase PostgreSQL tables for products, orders, and reservations, plus a SECURITY DEFINER get_reserved_slots() RPC for anonymous table availability.",
        },
        {
          layer: "Real-time",
          detail:
            "Supabase Realtime postgres_changes subscriptions push incoming orders and reservations to the admin dashboard.",
        },
        {
          layer: "Client state",
          detail:
            "Cart, favorites, theme, and checkout progress persist in localStorage while orders and reservations sync to Supabase.",
        },
      ],
      implementation: [
        {
          title: "Configurable menu and dish details",
          description:
            "Thirty dishes across beverages, breakfast, lunch, desserts, and snacks support instant multi-field search, category filters, recipe cards, and configurators for milk, temperature, ice, sweetness, drizzles, and add-ons.",
        },
        {
          title: "Unified checkout and table booking",
          description:
            "Guests choose Dine-In, Takeaway, or Delivery in one checkout; Dine-In adds date, party size, arrival slot, and seating atmosphere, with live table availability served by the get_reserved_slots() RPC.",
        },
        {
          title: "Admin operations dashboard",
          description:
            "A barista station surfaces incoming orders and reservations over Realtime, supports kitchen status and payment transitions, product add and delete with password re-authentication, and date-range performance analytics.",
        },
        {
          title: "RLS-first security model",
          description:
            "Orders and reservations accept anonymous inserts but reject anonymous reads; admin reads and mutations require an authenticated JWT with app_metadata.role set to admin; products remain publicly readable but admin-writable.",
        },
      ],
      technicalDecisions: [
        {
          title: "Row-Level Security as the access boundary",
          rationale:
            "Because the app uses only the Supabase publishable key in the browser, table privileges and RLS policies — not client-side checks — enforce who can read or mutate orders, reservations, and products.",
        },
        {
          title: "app_metadata for the admin role",
          rationale:
            "The admin role lives in app_metadata, which end users cannot edit (unlike user_metadata), and is read consistently by the client guard and the RLS helper function.",
        },
        {
          title: "RPC instead of anonymous table reads",
          rationale:
            "Table availability needed to be public while guest details had to stay private. A SECURITY DEFINER function returns only four non-PII columns from confirmed and seated reservations.",
        },
        {
          title: "Supabase Realtime for operations",
          rationale:
            "Orders and reservations stream to the admin station through postgres_changes subscriptions, keeping the kitchen queue and table status current without polling.",
        },
      ],
      screenshots: [
        {
          src: "/images/projects/urban-bites/landing.webp",
          alt: "Urban Bites landing screen with the UrbanBites wordmark, tagline, and Explore Menu & Order button over a dark coffee backdrop.",
          caption:
            "Landing screen — artisanal hero with the Explore Menu & Order call to action.",
          width: 1250,
          height: 875,
        },
        {
          src: "/images/projects/urban-bites/menu.webp",
          alt: "Urban Bites daily menu with search, category filters, and dish sections in the light theme.",
          caption:
            "Daily menu — search, category filters, and thirty dishes across five sections.",
          width: 1250,
          height: 875,
        },
        {
          src: "/images/projects/urban-bites/menu-dishes.webp",
          alt: "Urban Bites dish cards with price badges, dietary tags, save buttons, and Order and Details actions.",
          caption:
            "Dish cards — price badges, dietary tags, and quick Order or Details actions.",
          width: 1250,
          height: 875,
        },
        {
          src: "/images/projects/urban-bites/recipe-modal.webp",
          alt: "Urban Bites recipe modal showing tasting notes, preparation time, calories, portion size, and a customize and order button.",
          caption:
            "Recipe modal — tasting notes, preparation time, calories, and portion details.",
          width: 1250,
          height: 875,
        },
        {
          src: "/images/projects/urban-bites/customizer.webp",
          alt: "Urban Bites barista customizer with milk, temperature, sweetness, drizzle, and add-on options with live pricing.",
          caption:
            "Barista customizer — milk, temperature, sweetness, drizzle, and add-ons with live pricing.",
          width: 1250,
          height: 875,
        },
        {
          src: "/images/projects/urban-bites/cart.webp",
          alt: "Urban Bites slide-out cart drawer with a configured item, quantity stepper, tax line, and checkout button.",
          caption:
            "Slide-out cart — configured line items, quantity steppers, tax, and order total.",
          width: 1250,
          height: 875,
        },
        {
          src: "/images/projects/urban-bites/checkout.webp",
          alt: "Urban Bites checkout modal with dine-in, takeaway, and delivery options plus table booking fields and live availability.",
          caption:
            "Checkout — dine-in, takeaway, or delivery with table booking and live availability.",
          width: 1250,
          height: 875,
        },
        {
          src: "/images/projects/urban-bites/admin-login.webp",
          alt: "Urban Bites barista and admin portal login screen with email and password fields.",
          caption:
            "Admin portal — Supabase Auth login for the barista and operations dashboard.",
          width: 1250,
          height: 875,
        },
        {
          src: "/images/projects/urban-bites/admin-dashboard.webp",
          alt: "Urban Bites admin dashboard with header actions, timeframe filters, order and booking stats, and live kitchen order tabs.",
          caption:
            "Admin dashboard — timeframe analytics, live orders, table reservations, and menu products.",
          width: 1250,
          height: 566,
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
