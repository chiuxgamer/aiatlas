import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { founder, postPath, newsTopics } from "@/data/editorial";
import { compareDocuments } from "@/data/guides/compare-documents";
import { resources } from "@/data/resources";
import { tools } from "@/data/tools";
import { toolGuides } from "@/data/tool-guides";
import { categories, rankings } from "@/lib/catalog";
import { publishedComparisons } from "@/lib/comparisons";
import { latestNews, newsPageCount, newsPagePath, isIndexableTopic } from "@/lib/news";
import { siteUrl } from "@/lib/seo";
import { comparisonGuides, guideModified } from "@/data/comparison-guides";
import { planPresets } from "@/data/subscription-plans";
import { rateDate } from "@/data/token-rates";
import { categoryCompare } from "@/data/category-compare";
import { batchRows } from "@/data/batch-rates";
import { decisionSheets } from "@/data/decision-sheets";
import { workflows } from "@/data/workflows";
import { toolFacts } from "@/data/tool-facts";
import { toolProfiles } from "@/data/tool-profiles";
import { toolReviews } from "@/data/tool-reviews";
import { researchPieces, researchUpdated } from "@/data/research";
import { taskGuides, taskGuidesUpdated } from "@/data/task-guides";

// lastModified solo se informa cuando hay una fecha real de revisión del contenido; el resto de páginas no declara fecha.
const latest = (dates: (string | undefined)[]) => dates.filter((date): date is string => Boolean(date)).sort().at(-1);
const toolDate = (slug: string) => latest([
  toolGuides[slug]?.checked, toolProfiles[slug]?.checked, toolProfiles[slug]?.corrected?.date, toolFacts[slug]?.checked, toolReviews[slug]?.checked, decisionSheets[slug]?.checked, workflows[slug]?.checked,
  ...planPresets.filter((plan) => plan.slug === slug).map((plan) => plan.checked),
]);
const editorialUpdate = "2026-12-03";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/herramientas", "/comparativas", "/blog", "/rankings", "/noticias", "/recursos",
    "/app/mejor-ia-para-estudiar", "/sobre-nosotros", "/autores", founder.href, "/autores/redaccion", "/politica-editorial",
    "/privacidad", "/cookies", "/terminos", "/contacto",
    ...categories.map(({ slug }) => `/categorias/${slug}`),
    ...rankings.map(({ slug }) => `/rankings/${slug}`),
    ...publishedComparisons.filter(({ slug }) => slug !== compareDocuments.slug).map(({ slug }) => `/comparativas/${slug}`),
    ...resources.map(({ href }) => href),
    "/investigaciones",
    ...researchPieces.map(({ slug }) => `/investigaciones/${slug}`),
    ...newsTopics.filter(isIndexableTopic).map((topic) => `/noticias/temas/${topic}`),
    ...Array.from({ length: newsPageCount - 1 }, (_, index) => newsPagePath(index + 2)),
  ];
  const dated = (path: string) => {
    if (path === "/app/mejor-ia-para-estudiar" || (path.startsWith("/rankings/") && path.split("/")[2] in taskGuides && path !== "/rankings/estudiar")) return taskGuidesUpdated;
    if (path.startsWith("/categorias/") && categoryCompare[path.split("/")[2]]) return categoryCompare[path.split("/")[2]].updated;
    if (path.startsWith("/categorias/") || path.startsWith("/rankings/")) return editorialUpdate;
    if (path.startsWith("/comparativas/")) { const guide = comparisonGuides[path.split("/")[2]]; return guide && guideModified(guide); }
    if (path === "/recursos/calculadora-coste-tokens") return rateDate;
    if (path === "/recursos/simulador-coste-lote") return latest(batchRows.map((row) => row.date));
    if (path === "/recursos/derechos-y-privacidad-ia") return latest([...Object.values(toolProfiles).map((profile) => profile.corrected?.date ?? profile.checked), ...Object.values(decisionSheets).map((sheet) => sheet.checked)]);
    // El índice solo lista las piezas: una corrección dentro de una pieza no lo cambia.
    if (path === "/investigaciones") return latest(researchPieces.map((piece) => piece.rechecked?.date ?? piece.checked));
    if (path.startsWith("/investigaciones/")) { const piece = researchPieces.find(({ slug }) => slug === path.split("/")[2]); return piece && researchUpdated(piece); }
    if (path === "/recursos/calculadora-suscripciones-ia") return latest(planPresets.map((plan) => plan.checked));
  };
  return [
    ...paths.map((path) => ({ url: siteUrl + path, ...(dated(path) && { lastModified: dated(path) }) })),
    ...tools.map(({ slug }) => {
      const guide = toolGuides[slug];
      const lastModified = toolDate(slug);
      return {
        url: `${siteUrl}/herramienta/${slug}`,
        ...(lastModified && { lastModified }),
        ...(guide && { images: [siteUrl + guide.image.src] }),
      };
    }),
    ...[...blogPosts, ...latestNews, compareDocuments].map((post) => ({
      url: siteUrl + postPath(post),
      lastModified: post.updatedAt ?? post.publishedAt,
      images: [siteUrl + post.image.src],
    })),
  ];
}
