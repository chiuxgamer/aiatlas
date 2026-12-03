import type { Metadata } from "next";
import { postPath, type EditorialPost } from "@/data/editorial";

export const siteUrl = "https://www.aiatlas.es";

// Recorta un texto a una meta descripción: frases completas hasta max caracteres y, si la primera ya es larga, corte en palabra.
export function clipDescription(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+/g) ?? [clean];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).trim().length > max) break;
    out = (out + sentence).trim() + " ";
  }
  out = out.trim();
  if (out.length >= 90) return out;
  return clean.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

export function pageMetadata({
  path,
  title,
  description,
  publishedAt,
  updatedAt,
  image,
  index = true,
}: {
  path: string;
  title: string;
  description: string;
  publishedAt?: string;
  updatedAt?: string;
  image?: EditorialPost["image"];
  index?: boolean;
}): Metadata {
  const brandedTitle = `${title} | AIAtlas`;
  const images = image
    ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
    : [{ url: "/aiatlas-social.webp", width: 1200, height: 630, alt: "AIAtlas" }];

  return {
    title: brandedTitle,
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/noticias/rss.xml" } },
    robots: { index, follow: true, "max-image-preview": "large" },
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

export function articleMetadata(post: EditorialPost) {
  return pageMetadata({
    path: postPath(post),
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    image: post.image,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
  });
}
