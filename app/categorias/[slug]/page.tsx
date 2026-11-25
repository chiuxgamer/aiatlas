import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolCard } from "@/components/tool/tool-card";
import { tools } from "@/data/tools";
import { categories } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

function getCategory(slug: string) {
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  return category;
}

export async function generateMetadata({ params }: Props) {
  const category = getCategory((await params).slug);
  return pageMetadata({
    path: `/categorias/${category.slug}`,
    title: `${category.name}: herramientas de IA`,
    description: `Explora fichas, casos de uso y límites de las herramientas de IA de la categoría ${category.name}.`,
  });
}

export default async function CategoriaPage({ params }: Props) {
  const category = getCategory((await params).slug);
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <Link className="text-violet-300 underline" href="/herramientas">Directorio de herramientas</Link>
      <h1 className="mt-4 text-3xl font-bold sm:text-5xl">IA por categoría · {category.name}</h1>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.filter((tool) => tool.category === category.name).map((tool) => (
          <li key={tool.slug}><ToolCard tool={tool} /></li>
        ))}
      </ul>
    </section>
  );
}
