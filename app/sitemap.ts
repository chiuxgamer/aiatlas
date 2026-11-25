import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { tools } from "@/data/tools";
import { categories, rankings } from "@/lib/catalog";
import { publishedComparisons } from "@/lib/comparisons";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/herramientas", "/comparativas", "/blog", "/rankings",
    "/app/mejor-ia-para-estudiar", "/politica-editorial", "/privacidad", "/cookies", "/terminos", "/contacto",
    ...tools.map(({ slug }) => `/herramienta/${slug}`),
    ...categories.map(({ slug }) => `/categorias/${slug}`),
    ...rankings.map(({ slug }) => `/rankings/${slug}`),
    ...publishedComparisons.map(({ slug }) => `/comparativas/${slug}`),
  ];
  return [
    ...paths.map((path) => ({ url: `${siteUrl}${path}` })),
    ...blogPosts.map(({ slug, publishedAt, updatedAt }) => ({
      url: `${siteUrl}/blog/${slug}`,
      lastModified: updatedAt ?? publishedAt,
    })),
  ];
}
