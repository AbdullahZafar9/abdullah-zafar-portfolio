# Abdullah Zafar — Portfolio

A production-ready portfolio for **Abdullah Zafar**, Full-Stack Developer and Computer Science graduate. Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion, GSAP ScrollTrigger, and a real-time Three.js particle sculpture.

The site is intentionally **content-honest**: every project claim, role, technology, and credential comes from supplied, verifiable information. Optional sections render only when populated, and missing links or assets are omitted rather than invented.

---

## Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Cache Components, Partial Prefetching, Turbopack) |
| UI | React 19, TypeScript 6, Tailwind CSS v4, shadcn-style primitives |
| Motion | Motion 15, GSAP 3 + ScrollTrigger, Lenis smooth scrolling |
| 3D | Three.js 0.187, React Three Fiber, custom GLSL point-sprite shaders |
| Icons | Lucide + custom brand SVGs |
| Email | Resend via a validated Route Handler |

## Routes

| Route | Description |
| --- | --- |
| `/` | Hero, technology marquee, pinned horizontal featured projects, about/experience previews, capabilities, contact CTA |
| `/projects` | Editorial project index with alternating full-width rows |
| `/projects/[slug]` | Case-study template; optional sections appear only when data exists |
| `/experience` | Verified professional experience and education |
| `/about` | Profile narrative, at-a-glance facts, capability groups |
| `/certifications` | Verified certification gallery; falls back to an honest empty state if no documents are listed |
| `/contact` | Contact form with validation, loading/success/error states, and spam protection |
| `/api/contact` | Resend delivery endpoint (POST) |
| `/api/contact/token` | Signed timing token for spam protection (GET) |

Also generated: `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `icon.svg`, and a dynamic Open Graph image.

---

## Getting started

Requirements: **Node.js 20.9+** (developed on Node 22) and npm.

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build (runs TypeScript checks) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript without emitting |

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you have. The site runs without any of these; affected UI is hidden or reports an honest unavailable state.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical origin used by metadata, sitemap, robots, and JSON-LD. Falls back to Vercel's production URL, then `http://localhost:3000`. |
| `RESEND_API_KEY` | For contact email | Resend API key. Server-only. |
| `CONTACT_FROM_EMAIL` | For contact email | Verified sender, e.g. `Portfolio <hello@your-domain.com>`. |
| `CONTACT_TO_EMAIL` | For contact email | Inbox that receives enquiries. |
| `CONTACT_FORM_SECRET` | Optional | HMAC secret for timing tokens. Falls back to `RESEND_API_KEY`. Use a long random value in production. |
| `RESEND_BASE_URL` | Local testing only | Points the Resend SDK at a mock server. Leave unset in production. |

> Never expose `RESEND_API_KEY` in client code or commit `.env.local`. Only `NEXT_PUBLIC_*` values reach the browser.

### Contact form behavior

- Server-side validation is authoritative; the client reuses the same validator for fast feedback.
- A signed, timestamped token is issued on page load. Submissions younger than 2.5 seconds or older than 2 hours are rejected.
- A hidden honeypot field silently discards bot submissions.
- Best-effort per-IP rate limiting (5 requests / 10 minutes per server instance) supplements the token.
- The success state is shown **only after Resend confirms an email ID**. Provider failures surface a retryable error.
- If email env vars are missing, the API returns `503` and the form reports that it is unavailable; it never claims a message was sent.

---

## Content and assets

All content lives in typed data files under `src/data/`. Update these rather than hard-coding copy in components.

| File | Contents |
| --- | --- |
| `src/data/site.ts` | Name, role, site URL, navigation, public email, GitHub/LinkedIn, CV path |
| `src/data/projects.ts` | Project summaries, stacks, highlights, links, cover images, screenshots, and case-study sections |
| `src/data/experience.ts` | Roles, responsibilities, technologies, dates, certificate ID, verification link, documents, and scorecard |
| `src/data/education.ts` | Degree, institution, location, period, details |
| `src/data/skills.ts` | Capability groups and technology marquee |
| `src/data/certifications.ts` | Verified certificates (title, issuer, date, credential ID/link, image, description, skills) |
| `src/data/profile.ts` | About-page highlight facts |

### Current verified assets

| Asset | Location |
| --- | --- |
| CV | `public/documents/abdullah-zafar-cv.pdf` |
| Datheon internship certificate | `public/documents/experience/datheon-internship-certificate.pdf` |
| Datheon performance scorecard | `public/documents/experience/datheon-internship-scorecard.pdf` |
| Profile photo (WebP, 1000×1000) | `public/images/profile/abdullah-zafar.webp` |
| Certificate image (WebP) | `public/images/certificates/datheon-internship-certificate.webp` |
| Project screenshots (1440×900 WebP) | `public/images/projects/<slug>/` |
| Open Graph image | Generated at build time by `src/app/opengraph-image.tsx` |

### Editing links, documents, and case studies

1. **Email / social / CV** — `email`, `social.github`, `social.linkedin`, and `cvUrl` are set in `src/data/site.ts`. Empty strings intentionally hide the related links or buttons.
2. **Project links** — `links.demo` and `links.github` are set in `src/data/projects.ts`; clearing either hides its button. Skin Vision intentionally has no links because none were supplied.
3. **Case studies** — the `/projects/[slug]` template renders only populated sections: `problem`, `objectives`, `role`, `architecture`, `implementation`, `technicalDecisions`, `challenges`, `results`, `futureImprovements`, and `screenshots`.
4. **Screenshots** — place files in `public/images/projects/<slug>/` and reference them with explicit dimensions:
   ```ts
   screenshots: [
     {
       src: "/images/projects/singlecart/marketplace.webp",
       alt: "SingleCart digital mall store directory",
       caption: "The digital mall — store directory",
       width: 1440,
       height: 900,
     },
   ]
   ```
5. **Cover images** — SingleCart, Vignette, and Urban Bites use real live-site captures via `coverImage` / `coverAlt`; `ProjectCover` adds dark top and bottom scrims so overlaid labels stay legible. Removing `coverImage` restores the built-in abstract SVG artwork (`CoverArtwork`), which Skin Vision still uses.
6. **Certifications and experience evidence** — certification entries live in `src/data/certifications.ts`; credential IDs, verification URL, PDFs, and the scorecard breakdown live in `src/data/experience.ts`. Optional fields are typed as optional, so entries can omit them safely.
7. **Profile photo** — used in the About page portrait, the homepage hero eyebrow, and the Person JSON-LD `image`.

Never add metrics, testimonials, credentials, or capabilities that cannot be verified.

---

## Architecture notes

### Rendering and caching

- `cacheComponents: true` and `partialPrefetching: true` are enabled in `next.config.ts`.
- Static routes are prerendered; the project detail route uses `generateStaticParams` for all four slugs and calls `notFound()` for unknown slugs.
- Because URL params are read during navigation, the project page streams its content inside a `<Suspense>` boundary with a designed skeleton fallback. Unknown slugs render the not-found UI with a `noindex` meta tag.
- The footer year is computed inside a cached function to stay compatible with Cache Components.

### Motion

- `Reveal` and `TextReveal` use Motion and respect `prefers-reduced-motion`.
- Lenis is configured with `respectReducedMotion`, anchor handling, and inertia stop on navigation.
- Featured projects pin and scroll horizontally on large screens via GSAP + ScrollTrigger inside `gsap.matchMedia()`. Mobile and reduced-motion users get a stacked layout. Keyboard focus moves the horizontal track so off-screen panels remain reachable.

### Particle background

- `ParticleBackground` handles capability detection, a WebGL probe, quality tiers, pointer tracking, visibility pausing, context-loss recovery, and a CSS fallback.
- `ParticleScene` renders a single `THREE.Points` draw call; all motion happens in custom GLSL vertex/fragment shaders.
- Geometry is a three-ribbon flowing sculpture with strand, vapour, and dust layers.
- Reduced-motion users and low-power/mobile devices receive a reduced or static variant.

### Accessibility

- Skip link, semantic landmarks, labelled form fields, `aria-invalid` / `aria-describedby`, visible focus rings.
- Success and error messages use live regions.
- Decorative visuals are hidden from assistive technology.
- Motion is disabled or simplified under `prefers-reduced-motion`.

---

## Project structure

```
src/
  app/                 Routes, metadata files, API handlers
    api/contact/       Resend delivery + token endpoints
    projects/[slug]/   Case-study page
  components/
    animations/        Reveal, TextReveal, PageTransition, SmoothScroll, particles
    contact/           Contact form
    layout/            Navbar, Footer, PageHeader
    projects/          ProjectCover, ProjectRow
    sections/          Homepage sections
    ui/                Button, Badge, Input, Textarea
  data/                Typed content
  lib/                 Metadata, validation, tokens, Lenis store, utils
  types/               Content interfaces
```

---

## Deployment

### Vercel (recommended)

1. Push the repository to GitHub and import it in Vercel.
2. Framework preset: **Next.js**. Build command: `npm run build`. Node.js 20.9+.
3. Add environment variables for Production (and Preview if desired): `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `CONTACT_FORM_SECRET`.
4. Verify your sending domain in Resend and use a sender on that domain.
5. Deploy, then test the contact form from the live site.

### Any Node host

```bash
npm ci
npm run build
npm run start
```

Run behind HTTPS. Set the env vars in the host's dashboard, not in committed files.

---

## Pre-launch checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the production domain.
- [ ] Confirm the three project repository URLs are publicly reachable (they currently return 404 while logged out).
- [ ] Configure Resend env vars and send a live test message.
- [ ] Optionally add a Skin Vision demo link, repository, or screenshots once available.
- [ ] Run `npm run typecheck`, `npm run lint`, and `npm run build`.
- [ ] Review the site with a keyboard, a screen reader, and reduced motion enabled.
