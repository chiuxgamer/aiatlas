import { categoryCompare } from "@/data/category-compare";
import { CategoryComparison } from "@/components/category-comparison";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolCard } from "@/components/tool/tool-card";
import { tools } from "@/data/tools";
import { categories } from "@/lib/catalog";
import { categoryGuides } from "@/data/category-guides";
import { planPresets } from "@/data/subscription-plans";
import { toolReviews } from "@/data/tool-reviews";
import { toolProfiles } from "@/data/tool-profiles";
import { clipDescription, pageMetadata } from "@/lib/seo";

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
    description: categoryGuides[category.slug] ? clipDescription(categoryGuides[category.slug].intro) : `Explora fichas, casos de uso y límites de las herramientas de IA de la categoría ${category.name}.`,
  });
}

export default async function CategoriaPage({ params }: Props) {
  const category = getCategory((await params).slug);
  const guide = categoryGuides[category.slug];
  const list = tools.filter((tool) => tool.category === category.name);
  const withPlans = list.filter((tool) => planPresets.some(({ slug }) => slug === tool.slug)).length;
  const withFree = list.filter((tool) => toolReviews[tool.slug]?.access === "free").length;
  const withProfile = list.filter((tool) => toolProfiles[tool.slug] && !toolProfiles[tool.slug].supplied?.all).length;
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumb schema items={[{ label: "Inicio", href: "/" }, { label: "Herramientas", href: "/herramientas" }, { label: category.name }]} />
      <h1 className="mt-4 text-3xl font-bold sm:text-5xl">IA por categoría · {category.name}</h1>
      {guide && (
        <div className="mt-6 max-w-3xl space-y-5">
          <p className="text-lg leading-8 text-secondary">{guide.intro}</p>
          <section aria-labelledby="criterios">
            <h2 id="criterios" className="text-xl font-semibold">Qué comprobar antes de elegir</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-secondary">{guide.check.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <p className="rounded-lg border border-rule bg-surface p-4 text-sm text-secondary">
            <strong className="text-ink">Estado de los datos en esta categoría:</strong> {list.length} fichas, {withPlans} con precios oficiales publicados, {withFree} con plan gratuito verificado y {withProfile} con ficha de decisión completa.
            Las fichas se muestran en el orden del catálogo, sin clasificación ni puntuación. Una ficha sin precio indica que AIAtlas aún no ha podido verificarlo en la fuente oficial. <Link className="text-link" href="/politica-editorial#metodologia">Cómo trabajamos</Link>.
          </p>
          {guide.related && <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm">{guide.related.map(({ href, label }) => <Link key={href} className="text-link" href={href}>{label}</Link>)}</p>}
        </div>
      )}
      {categoryCompare[category.slug] && <CategoryComparison compare={categoryCompare[category.slug]} />}
      <h2 className="mt-10 text-2xl font-semibold">Herramientas de {category.name}</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((tool) => (
          <li key={tool.slug}><ToolCard tool={tool} /></li>
        ))}
      </ul>
    </section>
  );
}
