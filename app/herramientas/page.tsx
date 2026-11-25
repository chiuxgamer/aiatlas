import Link from "next/link";
import { ToolsSection } from "@/components/tool/tools-section";
import { tools } from "@/data/tools";
import { categories } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/herramientas",
  title: "Directorio de herramientas de IA",
  description: "Busca herramientas de inteligencia artificial en español y explora el catálogo por categorías.",
});

const cards = tools
  .map(({ slug, name, category, tagline, logo }) => ({ slug, name, category, tagline, logo }))
  .sort((a, b) => a.name.localeCompare(b.name, "es"));

export default function HerramientasPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-3xl font-bold sm:text-5xl">Directorio de herramientas de IA</h1>
      <p className="mt-4 text-zinc-300">Consulta fichas, límites y enlaces a los proveedores.</p>
      <ToolsSection tools={cards} categories={categories.map(({ name }) => name)} />
      <nav aria-label="Páginas de categorías" className="mt-10">
        <h2 className="text-xl font-semibold">Explorar por categoría</h2>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
          {categories.map(({ name, slug }) => (
            <li key={slug}><Link className="text-violet-300 underline" href={`/categorias/${slug}`}>{name}</Link></li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
