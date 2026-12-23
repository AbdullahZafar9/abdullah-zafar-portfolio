import { Suspense, type ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Manrope,
} from "next/font/google";

import { GlobalAntigravity } from "@/components/background/GlobalAntigravity";
import { GlowCursor } from "@/components/animations/GlowCursor";
import { PageTransition } from "@/components/animations/PageTransition";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { siteConfig } from "@/data/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const defaultTitle = `${siteConfig.name} — ${siteConfig.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  keywords: [
    "Abdullah Zafar",
    "Full-Stack Developer",
    "Computer Science",
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Supabase",
    "Flutter",
    "Firebase",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F2FA" },
    { media: "(prefers-color-scheme: dark)", color: "#060713" },
  ],
  colorScheme: "light dark",
};

function buildPersonSchema() {
  const sameAs = [siteConfig.social.github, siteConfig.social.linkedin].filter(
    (value): value is string => Boolean(value && value.trim().length > 0),
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/profile/abdullah-zafar.webp`,
    jobTitle: siteConfig.role,
    description: siteConfig.shortDescription,
    ...(siteConfig.email ? { email: `mailto:${siteConfig.email}` } : {}),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Sir Syed CASE Institute of Technology",
    },
    knowsAbout: [
      "Full-Stack Web Development",
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Flutter",
      "Firebase",
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

const personSchema = JSON.stringify(buildPersonSchema()).replace(
  /</g,
  "\\u003c",
);

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      id="top"
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${manrope.variable} ${instrumentSerif.variable} ${jetBrainsMono.variable}`}
    >
      <body className="relative min-h-dvh bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <GlobalAntigravity />
          <GlowCursor />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-accent-foreground"
          >
            Skip to content
          </a>

          <SmoothScroll />

          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="fixed inset-x-0 top-0 z-50 h-20"
              />
            }
          >
            <Navbar />
          </Suspense>

          <main
            id="main-content"
            tabIndex={-1}
            className="relative z-10 outline-none"
          >
            <Suspense fallback={children}>
              <PageTransition>{children}</PageTransition>
            </Suspense>
          </main>

          <Footer />

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: personSchema }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
