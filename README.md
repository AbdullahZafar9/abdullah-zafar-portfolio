# Abdullah Zafar — Portfolio

A production-ready portfolio for **Abdullah Zafar**, Full-Stack Developer and Computer Science graduate. Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion, next-themes, React Bits CircularCarousel and HoloCard, and a site-wide interactive WebGL Antigravity particle field.

The site is intentionally **content-honest**: every project claim, role, technology, and credential comes from supplied, verifiable information. Optional sections render only when populated, and missing links or assets are omitted rather than invented.

---

## Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Cache Components, Partial Prefetching, Turbopack) |
| UI | React 19, TypeScript 6, Tailwind CSS v4, shadcn-style primitives |
| Motion | Motion 15, Lenis smooth scrolling, React Bits CircularCarousel (CSS 3D project showcase) |
| Theming | `next-themes` with CSS custom properties (light + dark) |
| 3D | React Bits Antigravity - one WebGL2 canvas of instanced capsule particles; React Bits HoloCard for the Hero "At a glance" card |
| Icons | Lucide + custom brand SVGs |
| Email | Resend via a validated Route Handler |

## Routes

| Route | Description |
| --- | --- |
| `/` | Hero, technology marquee, featured project carousel, about/experience previews, capabilities, contact CTA |
| `/projects` | Interactive 3D project landing-screen carousel; clicking a card opens its case study |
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
| Project screenshots (WebP, dimensions declared in `projects.ts`) | `public/images/projects/<slug>/` |
| Open Graph image | Generated at build time by `src/app/opengraph-image.tsx` |

### Editing links, documents, and case studies

1. **Email / social / CV** — `email`, `social.github`, `social.linkedin`, and `cvUrl` are set in `src/data/site.ts`. Empty strings intentionally hide the related links or buttons.
2. **Project links** — `links.demo` and `links.github` are set in `src/data/projects.ts`; clearing either hides its button. Skin Vision intentionally has no links because none were supplied.
3. **Case studies** — the `/projects/[slug]` template renders only populated sections: `problem`, `objectives`, `role`, `architecture`, `implementation`, `technicalDecisions`, `challenges`, `results`, `futureImprovements`, and `screenshots`.
4. **Screenshots** — place files in `public/images/projects/<slug>/` and reference them with explicit dimensions:
   ```ts
   screenshots: [
     {
       src: "/images/projects/singlecart/mall-directory.webp",
       alt: "SingleCart digital galleria store directory",
       caption: "The digital galleria — store directory with categories and search",
       width: 1140,
       height: 838,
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
- Lenis is configured with `respectReducedMotion`, anchor handling, and inertia stop on navigation. It is only created on fine-pointer desktop devices; touch devices keep native momentum scrolling, and resizing or switching input mode toggles it automatically.
- Project cards use the supplied React Bits `CircularCarousel` in a cylinder layout. Each card shows only a project's landing screen; clicking or pressing Enter on the active card opens its case study, while dragging, horizontal wheel input, or arrow keys rotate the ring. Autoplay pauses on hover, and reduced-motion users get no intro, drift, or parallax.
- The carousel uses a theme-aware edge fade (`--carousel-fade`) and a responsive card width so the ring fits mobile, tablet, and desktop viewports without horizontal overflow.

### At a glance card

- The Hero’s **At a glance** panel is a React Bits `HoloCard` (`src/components/ui/HoloCard.tsx`) rendered in `GlanceLanyard.tsx`. Only the plain rounded card is shown, centred in its panel. It tilts gently toward the pointer with a soft glare and flips between front and back on click, tap, Enter, or Space; the coloured foil pattern is disabled (`intensity={0}`) and it has no frame, border, or divider lines.
- Card faces are painted in the browser by `src/lib/glance-card-art.ts` from the live theme tokens. The front is a full-bleed square profile photo with a dedicated caption area below it for the name and location; the back carries the same three verified `profileHighlights` (Education, Experience, Project range) on a plain surface. Both faces use the site background tokens, so they match the page in both themes.
- A `MutationObserver` on the root theme class repaints the faces when the theme changes. The At a glance details always remain in an `sr-only` list, the card is announced as a labelled button with `aria-pressed`, and a plain static card is shown if WebGL is unavailable.
- The card renders only while visible, tilted, or flipping, and pauses offscreen or when the tab is hidden. Under reduced motion the idle drift stops and the flip is instant.

### Antigravity field

- `GlobalAntigravity` mounts one fixed, full-viewport Antigravity canvas behind every route, so the field persists across client-side navigation instead of remounting per page.
- The supplied component is kept intact in `src/components/background/Antigravity.tsx`: instanced capsule particles, flow colour mode, repel field, pointer magnet, click ripples, and an intro reveal.
- The stage wrapper is `pointer-events: none`, `aria-hidden`, and `select-none`. Antigravity listens for pointer events on `window`, so links, buttons, scrolling, and text selection stay fully usable while the field still reacts to the cursor and clicks.
- Light and dark themes pass different palettes and the `lightMode` flag; the violet / coral / blue identity is preserved, with lightness and chroma adjusted for pale backgrounds.
- Quality tiers (`high` / `balanced` / `low`) are chosen from viewport width, pointer type, CPU cores, and device memory. Particle count, pixel ratio, opacity, and particle size scale down on mobile and low-power devices.
- The component handles WebGL2 detection, `KHR_parallel_shader_compile`, a device-pixel-ratio budget, `ResizeObserver`, `IntersectionObserver`, tab visibility, WebGL context loss/restore, and `prefers-reduced-motion`. Reduced-motion users get a static field rendered on demand rather than a continuous loop.
- If WebGL2 is unavailable, the themed CSS gradient, aurora, veil, and grain layers remain as a graceful fallback. The field pauses when scrolled out of view or when the tab is hidden.

### Glow cursor

- `GlowCursor` (`src/components/animations/GlowCursor.tsx`) renders a violet/purple dot, soft outer glow, and short fading light trail matched to the site accent in both themes on one fixed, high-DPI, `pointer-events: none` canvas mounted in the root layout.
- Movement uses a single `requestAnimationFrame` loop with exponential interpolation, a bounded trail history (age, distance, and point caps), and stops scheduling frames once the cursor settles. The loop also pauses when the tab is hidden.
- Pointer events are passive and handled with refs only; no React state updates run on mouse movement. Theme changes are observed on the root class and swap the palette without re-rendering.
- Contextual modes expand the glow for buttons, brighten links, and gently enlarge it over project cards. Form fields, textareas, selects, and contenteditable elements restore the native text/native cursor and hide the glow so typing and selection feel normal.
- The custom cursor stays completely off on touch/coarse-pointer devices and when `prefers-reduced-motion: reduce` is active. The native pointer is hidden only after a mouse pointer is detected on a fine-pointer device, and event listeners, observer, and animation frames are cleaned up on unmount.

### Navigation

- The fixed navbar starts as a full-width glass bar. On desktop, once the page scrolls past 56px, the bar physically narrows from both left and right edges into a centered nav-only pill: the logo and actions are clipped by the shrinking shell rather than fading, and become `inert` while clipped. Scrolling back to the top expands it in place.
- Primary navigation order is Home, Projects, About, Experience, Contact. On the homepage, a scroll spy maps sections to nav links (Hero → Home, Featured Projects → Projects, About preview → About, Experience preview → Experience, Contact CTA → Contact) and updates both the desktop pill and the mobile menu highlight. Inner routes highlight by pathname.

### Theming

- Light and dark palettes live as semantic CSS custom properties in `src/app/globals.css` (`:root` for light, `.dark` for dark) and are mapped into Tailwind via `@theme inline`.
- `ThemeProvider` (`src/components/theme/ThemeProvider.tsx`) wraps `next-themes` with `defaultTheme="system"`, `enableSystem`, `storageKey="portfolio-theme"`, and keeps every `meta[name="theme-color"]` in sync with the active background.
- `ThemeToggle` sits in the navbar beside **Let’s talk** on desktop and in the mobile header/menu. It shows a sun in dark mode and a moon in light mode, animates the swap (skipped under reduced motion), exposes an `aria-label` plus a hover/focus tooltip, and keeps a fixed hit area so the navbar never shifts.
- An inline-blocking script from `next-themes` applies the stored class before paint, so there is no theme flash or hydration mismatch on first load.
- Cover artwork and project screenshots remain dark media in both themes; overlays use `--on-media-*` tokens so labels stay legible.

### Responsive and performance

- Every route is verified from 320px to 1920px for horizontal overflow, broken images, console errors, and undersized tap targets. The hero grid uses a `minmax(0, 1fr)` single-column track so the At a glance card and buttons never widen the layout on narrow phones; the card scales down to fit the available width.
- Navigation, footer, and standalone action links use 40–44px minimum tap heights on touch screens, and the mobile menu locks scroll, traps focus, closes on Escape, and fits at 320px.
- Form inputs and textareas render at 16px on phones to prevent iOS focus zoom, then 15px from the `sm` breakpoint up.
- Lenis is desktop-only, the custom glow cursor is disabled on coarse pointers, `GlobalAntigravity` lowers particle count and pixel ratio on mobile/low-power devices, and the HoloCard canvas caps its pixel ratio at 1.5 on touch devices.
- Above-the-fold images use eager loading (`loading="eager"`, plus `fetchPriority="high"` for the project cover) instead of the deprecated Next.js 16 `priority` prop; all other images stay lazy with responsive `sizes`.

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
    animations/        Reveal, TextReveal, PageTransition, SmoothScroll, GlowCursor
    background/        Antigravity field and global stage wrapper
    contact/           Contact form
    layout/            Navbar, Footer, PageHeader
    projects/          ProjectCover, ProjectCarousel
    sections/          Homepage sections
    theme/             ThemeProvider, ThemeToggle
    ui/                Button, Badge, Input, Textarea, CircularCarousel, GlanceLanyard, HoloCard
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
