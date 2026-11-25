import Link from "next/link";
import { notFound } from "next/navigation";
import { getComparison, publishedComparisons } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedComparisons.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const comparison = getComparison(slug);
  if (!comparison) notFound();
  return pageMetadata({ path: `/comparativas/${slug}`, ...comparison });
}

export default async function ComparativaPage({ params }: Props) {
  const { slug } = await params;
  const comparison = getComparison(slug);
  if (!comparison) notFound();
  const { left, right, editorial, title, description } = comparison;

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <Link href="/comparativas" className="text-sm text-violet-300 underline">Todas las comparativas</Link>
      <h1 className="mt-4 text-3xl font-bold sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg text-zinc-300">{description}</p>
      {editorial ? (
        <section className="mt-8 rounded-2xl border border-violet-400/30 bg-violet-500/10 p-5 sm:p-7">
          <h2 className="text-xl font-bold">Prueba con el mismo encargo</h2>
          <p className="mt-3 text-zinc-200">{editorial.task}</p>
          <h3 className="mt-5 font-semibold">Qué observar</h3>
          <p className="mt-2 text-zinc-200">{editorial.criterion}</p>
          <p className="mt-5 text-sm text-zinc-300">Ejercicio propuesto por AIAtlas. Los resultados dependen del plan y de la configuración que uses.</p>
        </section>
      ) : (
        <p className="mt-6 text-zinc-300">Prueba ambas herramientas con la misma tarea y revisa los límites del plan antes de decidir.</p>
      )}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {[left, right].map((tool) => (
          <section key={tool.name} className="min-w-0 rounded-xl border border-white/10 p-5">
            <h2 className="text-xl font-bold">{tool.name}</h2>
            <p className="mt-2 text-zinc-300">{tool.tagline}</p>
            {tool.entry && (
              <>
                <h3 className="mt-5 font-semibold">Ventajas a considerar</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-300">{tool.entry.pros.map((item) => <li key={item}>{item}</li>)}</ul>
                <h3 className="mt-5 font-semibold">Límites a considerar</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-300">{tool.entry.cons.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link className="mt-5 inline-block text-violet-300 underline" href={`/herramienta/${tool.entry.slug}`}>Ficha de {tool.name}</Link>
              </>
            )}
            <a className="mt-3 block text-violet-300 underline" href={tool.website}>Web oficial de {tool.name}</a>
          </section>
        ))}
      </div>
    </article>
  );
}
