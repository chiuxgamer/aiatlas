import type { Metadata } from "next";
import { postPath, type EditorialPost } from "@/data/editorial";

export const siteUrl = "https://www.aiatlas.es";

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
