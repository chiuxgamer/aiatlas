// Comprobaciones puras que usan scripts/check-routes.mjs y las pruebas.

/** Atributos de una etiqueta HTML, con nombres en minúsculas (el orden y las mayúsculas no importan). */
const attributes = (tag: string) =>
  Object.fromEntries([...tag.matchAll(/([a-zA-Z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((m) => [m[1].toLowerCase(), m[2] ?? m[3] ?? ""]));

// Una directiva por elemento separado por comas, con prefijo opcional de robot («googlebot: noindex»).
// «max-image-preview:none» no es «none».
const blocks = (value: string) => value.split(",").some((token) => /^(?:(?!max-)[\w-]+\s*:\s*)?(?:noindex|none)$/i.test(token.trim()));

export function metaNoindex(html: string): boolean {
  return [...html.matchAll(/<meta\b[^>]*>/gi)].some(([tag]) => {
    const { name, content } = attributes(tag);
    return /^(robots|googlebot)$/i.test(name ?? "") && blocks(content ?? "");
  });
}

export const headerNoindex = (header: string | null | undefined) => blocks(header ?? "");

/** Problemas del Article de una investigación. No exige datePublished ni imagen: no existen. */
export function researchArticleIssues(jsonLd: unknown[], { url, lastmod, today }: { url: string; lastmod?: string; today: string }): string[] {
  const article = jsonLd.find((item): item is Record<string, unknown> => (item as { "@type"?: string })?.["@type"] === "Article");
  if (!article) return ["sin Article"];
  const issues: string[] = [];
  const author = article.author as { name?: string; url?: string } | undefined;
  if (!author?.name || !author.url?.startsWith("https://")) issues.push("autor sin nombre o sin URL");
  const modified = String(article.dateModified ?? "");
  if (!/^\d{4}-\d{2}-\d{2}/.test(modified) || Number.isNaN(Date.parse(modified))) issues.push("dateModified ausente o inválido");
  else {
    if (modified.slice(0, 10) > today) issues.push("dateModified en el futuro");
    if (lastmod && lastmod.slice(0, 10) !== modified.slice(0, 10)) issues.push(`dateModified ${modified} distinto del lastmod ${lastmod}`);
  }
  if (article.mainEntityOfPage !== url) issues.push("mainEntityOfPage distinto de la URL");
  return issues;
}
