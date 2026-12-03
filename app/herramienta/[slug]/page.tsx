import { notFound } from "next/navigation";
import { ToolDetail } from "@/components/tool/tool-detail";
import { JsonLd } from "@/components/ui/json-ld";
import { newsroom } from "@/data/editorial";
import { toolGuides } from "@/data/tool-guides";
import { categories } from "@/lib/catalog";
import { clipDescription, pageMetadata, siteUrl } from "@/lib/seo";
import { toolProfiles } from "@/data/tool-profiles";
import { getAllToolSlugs, getRelatedTools, getToolBySlug } from "@/lib/tools";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllToolSlugs().map((slug) => ({ slug }));
}

function getTool(slug: string) {
  const tool = getToolBySlug(slug);
  if (!tool) notFound();
  return tool;
}

export async function generateMetadata({ params }: Props) {
  const tool = getTool((await params).slug);
  const guide = toolGuides[tool.slug];
  return pageMetadata({
    path: `/herramienta/${tool.slug}`,
    title: guide?.seoTitle ?? (toolProfiles[tool.slug] ? `${tool.name}: precios, límites y alternativas` : `${tool.name}: qué es y para qué sirve`),
    description: guide?.description ?? clipDescription(toolProfiles[tool.slug]?.does ?? tool.description),
    image: guide?.image,
  });
}

export default async function HerramientaPage({ params }: Props) {
  const tool = getTool((await params).slug);
  const guide = toolGuides[tool.slug];
  const url = `${siteUrl}/herramienta/${tool.slug}`;
  return (
    <>
      {guide && <JsonLd data={{
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        mainEntityOfPage: url,
        dateModified: guide.checked,
        author: { "@type": "Organization", name: newsroom.name, url: siteUrl + newsroom.href },
        publisher: { "@type": "Organization", name: "AIAtlas", url: siteUrl },
        image: [siteUrl + guide.image.src],
        citation: guide.sources.map(({ href }) => href),
        inLanguage: "es",
      }} />}
      <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Herramientas", item: `${siteUrl}/herramientas` },
          { "@type": "ListItem", position: 3, name: tool.name, item: url },
        ],
      }} />
      <ToolDetail
        tool={tool}
        guide={guide}
        relatedTools={getRelatedTools(tool)}
        categorySlug={categories.find(({ name }) => name === tool.category)?.slug}
      />
    </>
  );
}
