import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { founder, postPath, newsTopics } from "@/data/editorial";
import { compareDocuments } from "@/data/guides/compare-documents";
import { resources } from "@/data/resources";
import { tools } from "@/data/tools";
import { toolGuides } from "@/data/tool-guides";
import { categories, rankings } from "@/lib/catalog";
import { publishedComparisons } from "@/lib/comparisons";
import { latestNews, newsPageCount, newsPagePath, postsForTopic } from "@/lib/news";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/herramientas", "/comparativas", "/blog", "/rankings", "/noticias", "/recursos",
    "/app/mejor-ia-para-estudiar", "/sobre-nosotros", "/autores", founder.href, "/autores/redaccion", "/politica-editorial",
    "/privacidad", "/cookies", "/terminos", "/contacto",
    ...categories.map(({ slug }) => `/categorias/${slug}`),
    ...rankings.map(({ slug }) => `/rankings/${slug}`),
    ...publishedComparisons.filter(({ slug }) => slug !== compareDocuments.slug).map(({ slug }) => `/comparativas/${slug}`),
    ...resources.map(({ href }) => href),
    ...newsTopics.filter((topic) => postsForTopic(topic).length).map((topic) => `/noticias/temas/${topic}`),
    ...Array.from({ length: newsPageCount - 1 }, (_, index) => newsPagePath(index + 2)),
  ];
  return [
    ...paths.map((path) => ({ url: siteUrl + path })),
    ...tools.map(({ slug }) => {
      const guide = toolGuides[slug];
      return {
        url: `${siteUrl}/herramienta/${slug}`,
        ...(guide && { lastModified: guide.checked, images: [siteUrl + guide.image.src] }),
      };
    }),
    ...[...blogPosts, ...latestNews, compareDocuments].map((post) => ({
      url: siteUrl + postPath(post),
      lastModified: post.updatedAt ?? post.publishedAt,
      images: [siteUrl + post.image.src],
    })),
  ];
}
