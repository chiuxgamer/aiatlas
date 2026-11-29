import Link from "next/link";
import { ToolsSection } from "@/components/tool/tools-section";
import { toolReviews } from "@/data/tool-reviews";
import { tools } from "@/data/tools";
import { categories } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/herramientas",
  title: "Directorio de herramientas de IA",
  description: "Busca herramientas de inteligencia artificial en español y explora el catálogo por categorías.",
});

const cards = tools
  .map(({ slug, name, category, tagline, useCases, pricing }) => ({ slug, name, category, tagline, pricing, keywords: useCases.join(" "), verifiedFree: toolReviews[slug]?.access === "free" }))
  .sort((a, b) => a.name.localeCompare(b.name, "es"));

export default function HerramientasPage() {
  return (
    <section className="site-wrap py-10">
      <p className="kicker">Catálogo de AIAtlas</p>
      <h1 className="display-title mt-3 text-5xl sm:text-7xl">Directorio de herramientas de IA</h1>
      <p className="mt-4 text-secondary">Busca por tarea o categoría. Las fichas con planes contrastados enlazan a la fuente oficial.</p>
      <ToolsSection tools={cards} categories={categories.map(({ name }) => name)} />
      <nav aria-label="Páginas de categorías" className="mt-10">
        <h2 className="text-xl font-semibold">Explorar por categoría</h2>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
          {categories.map(({ name, slug }) => (
            <li key={slug}><Link className="text-accent underline" href={`/categorias/${slug}`}>{name}</Link></li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
