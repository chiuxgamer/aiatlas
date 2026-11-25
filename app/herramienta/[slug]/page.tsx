import { notFound } from "next/navigation";
import { ToolDetail } from "@/components/tool/tool-detail";
import { JsonLd } from "@/components/ui/json-ld";
import { toolGuides } from "@/data/tool-guides";
import { categories } from "@/lib/catalog";
import { pageMetadata, siteUrl } from "@/lib/seo";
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
    title: guide?.seoTitle ?? `${tool.name}: ${tool.tagline}`,
    description: guide?.description ?? tool.description,
    image: guide?.image,
  });
}

export default async function HerramientaPage({ params }: Props) {
  const tool = getTool((await params).slug);
  return (
    <>
      <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Herramientas", item: `${siteUrl}/herramientas` },
          { "@type": "ListItem", position: 3, name: tool.name, item: `${siteUrl}/herramienta/${tool.slug}` },
        ],
      }} />
      <ToolDetail
        tool={tool}
        guide={toolGuides[tool.slug]}
        relatedTools={getRelatedTools(tool)}
        categorySlug={categories.find(({ name }) => name === tool.category)?.slug}
      />
    </>
  );
}
