import { EditorialPage, articleMetadata } from "@/components/blog/editorial-page";
import { compareDocuments } from "@/data/guides/compare-documents";
import { newsroom } from "@/data/editorial";
import Link from "next/link";
import { notFound } from "next/navigation";
import { canonicalComparisonSlug, getComparison, publishedComparisons } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedComparisons.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === compareDocuments.slug) return articleMetadata(compareDocuments);
  const comparison = getComparison(slug);
  if (!comparison) notFound();
  const canonical = canonicalComparisonSlug(slug, comparison.left.name, comparison.right.name);
  return pageMetadata({ path: `/comparativas/${canonical}`, ...comparison });
}

export default async function ComparativaPage({ params }: Props) {
  const { slug } = await params;
  if (slug === compareDocuments.slug) return <EditorialPage post={compareDocuments} section={{ label: "Comparativas", href: "/comparativas" }} />;
  const comparison = getComparison(slug);
  if (!comparison) notFound();
  const { left, right, editorial, title, description } = comparison;

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <Link href="/comparativas" className="text-sm text-accent underline">Todas las comparativas</Link>
      <p className="kicker mt-4">Ficha comparativa</p>
      <h1 className="display-title mt-3 text-4xl sm:text-6xl">{title}</h1>
      <p className="mt-4 text-lg text-secondary">{description}</p>
      <p className="mt-3 flex flex-wrap gap-x-4 text-sm">
        <Link href={newsroom.href} className="text-link">{newsroom.name}</Link>
        <Link href="/politica-editorial#metodologia" className="text-link">Metodología editorial</Link>
      </p>
      {editorial ? (
        <section className="mt-8 rounded-2xl border border-rule bg-surface p-5 sm:p-7">
          <h2 className="text-xl font-bold">Prueba con el mismo encargo</h2>
          <p className="mt-3 text-ink">{editorial.task}</p>
          <h3 className="mt-5 font-semibold">Qué observar</h3>
          <p className="mt-2 text-ink">{editorial.criterion}</p>
          <p className="mt-5 text-sm text-secondary">Ejercicio propuesto por AIAtlas. Los resultados dependen del plan y de la configuración que uses.</p>
        </section>
      ) : (
        <p className="mt-6 text-secondary">Prueba ambas herramientas con la misma tarea y revisa los límites del plan antes de decidir.</p>
      )}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {[left, right].map((tool) => (
          <section key={tool.name} className="min-w-0 rounded-xl border border-rule p-5">
            <h2 className="text-xl font-bold">{tool.name}</h2>
            <p className="mt-2 text-secondary">{tool.tagline}</p>
            {tool.entry && (
              <>
                <h3 className="mt-5 font-semibold">Ventajas a considerar</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-secondary">{tool.entry.pros.map((item) => <li key={item}>{item}</li>)}</ul>
                <h3 className="mt-5 font-semibold">Límites a considerar</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-secondary">{tool.entry.cons.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link className="mt-5 inline-block text-accent underline" href={`/herramienta/${tool.entry.slug}`}>Ficha de {tool.name}</Link>
              </>
            )}
            <a className="mt-3 block text-accent underline" href={tool.website}>Web oficial de {tool.name}</a>
          </section>
        ))}
      </div>
    </article>
  );
}
