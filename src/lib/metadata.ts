import type { Metadata } from "next";

import { siteConfig } from "@/data/site";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  /** Use when the title should not receive the root template. */
  absoluteTitle?: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  type = "website",
  image = "/opengraph-image",
  imageAlt = `${siteConfig.name} — ${siteConfig.role}`,
}: PageMetadataInput): Metadata {
  const socialTitle = absoluteTitle ?? `${title} — ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type,
      locale: "en_US",
      url: path,
      siteName: siteConfig.name,
      title: socialTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}
