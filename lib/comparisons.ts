import { comparisons } from "@/data/comparisons";
import type { Tool } from "@/data/tools";
import { getToolBySlug } from "@/lib/tools";

type ComparisonTool = Pick<Tool, "name" | "tagline" | "website"> & { entry?: Tool };

function comparisonTool(slug: string): ComparisonTool | undefined {
  const entry = getToolBySlug(slug === "leonardo-ai" ? "leonardo" : slug);
  if (!entry) return;
  const { name, tagline, website } = entry;
  return { name, tagline, website, entry };
}

export function getComparison(slug: string) {
  const editorial = comparisons.find((entry) => entry.slug === slug);
  const pair = editorial ? [editorial.left, editorial.right] : slug.split("-vs-");
  if (pair.length !== 2) return;

  const left = comparisonTool(pair[0]);
  const right = comparisonTool(pair[1]);
  if (!left || !right || left.name === right.name) return;
  return {
    editorial,
    left,
    right,
    title: `${left.name} vs ${right.name}`,
    description: editorial?.description ?? `Compara los casos de uso de ${left.name} y ${right.name} y decide qué comprobar antes de elegir.`,
  };
}

export const publishedComparisons = comparisons.map(({ slug }) => {
  const comparison = getComparison(slug);
  if (!comparison) throw new Error(`Comparativa con herramientas desconocidas: ${slug}`);
  return { slug, ...comparison };
});

/** Solo las comparativas publicadas tienen contenido propio; el resto de pares se genera al vuelo y no se indexa. */
export const isPublishedComparison = (slug: string) => publishedComparisons.some((entry) => entry.slug === slug);

export function canonicalComparisonSlug(slug: string, left: string, right: string) {
  return publishedComparisons.find((entry) =>
    (entry.left.name === left && entry.right.name === right) ||
    (entry.left.name === right && entry.right.name === left),
  )?.slug ?? slug;
}
