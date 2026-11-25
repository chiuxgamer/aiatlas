import type { Metadata } from "next";

export const siteUrl = "https://www.aiatlas.es";

export function pageMetadata({
  path,
  title,
  description,
  publishedAt,
  updatedAt,
}: {
  path: string;
  title: string;
  description: string;
  publishedAt?: string;
  updatedAt?: string;
}): Metadata {
  const brandedTitle = `${title} | AIAtlas`;
  const images = [{ url: "/aiatlas-social.webp", width: 1200, height: 630, alt: "AIAtlas" }];

  return {
    title: brandedTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      locale: "es_ES",
      siteName: "AIAtlas",
      url: path,
      title: brandedTitle,
      description,
      images,
      ...(publishedAt
        ? { type: "article", publishedTime: publishedAt, modifiedTime: updatedAt }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: brandedTitle, description, images },
  };
}
