import Link from "next/link";
import { notFound } from "next/navigation";
import { rankings } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { getToolsByBestFor } from "@/lib/tools";

type Props = { params: Promise<{ slug: string }> };

function getRanking(slug: string) {
  const tools = getToolsByBestFor(slug);
  if (!tools.length) notFound();
  const entry = rankings.find((ranking) => ranking.slug === slug);
  return {
    tools,
    title: entry?.title ?? `Herramientas de IA para ${slug}`,
    description: entry?.description ?? `Selección de herramientas de IA del catálogo de AIAtlas para ${slug}.`,
  };
}

export function generateStaticParams() {
  return rankings.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return pageMetadata({ path: `/rankings/${encodeURIComponent(slug)}`, ...getRanking(slug) });
}

export default async function RankingPage({ params }: Props) {
  const { slug } = await params;
  const { title, description, tools } = getRanking(slug);

  return (
    <section className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-3xl font-bold sm:text-5xl">{title}</h1>
      <p className="mt-4 text-zinc-300">{description}</p>
      {slug === "estudiar" && (
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          <Link className="text-violet-300 underline" href="/blog/mejor-ia-para-estudiar">Tutorial para estudiar con IA</Link>
          <Link className="text-violet-300 underline" href="/app/mejor-ia-para-estudiar">Qué IA usar según la tarea</Link>
        </div>
      )}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {[...tools].sort((a, b) => a.name.localeCompare(b.name, "es")).map((tool) => (
          <li key={tool.slug}>
            <Link href={`/herramienta/${tool.slug}`} className="block h-full rounded-xl border border-white/10 p-5 hover:border-violet-400">
              <h2 className="text-xl font-semibold">{tool.name}</h2>
              <p className="mt-2 text-zinc-300">{tool.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
