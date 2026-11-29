import Link from "next/link";
import { Search } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { postPath, formatLabels } from "@/data/editorial";
import { resources } from "@/data/resources";
import { tools } from "@/data/tools";
import { publishedComparisons } from "@/lib/comparisons";
import { latestNews } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";
import { matchesSearch, normalizeSearch } from "@/lib/search";

export const metadata = pageMetadata({
  path: "/buscar", title: "Buscar en AIAtlas", description: "Busca noticias, guías, comparativas, herramientas y recursos en AIAtlas.", index: false,
});

const entries = [
  ...[...latestNews, ...blogPosts].map((post) => ({ href: postPath(post), title: post.title, description: post.excerpt, kind: formatLabels[post.format], keywords: post.topics.join(" ") })),
  ...publishedComparisons.map(({ slug, title, description }) => ({ href: `/comparativas/${slug}`, title, description, kind: "Comparativa", keywords: "" })),
  ...resources.map((entry) => ({ ...entry, kind: "Recurso", keywords: "" })),
  ...tools.map(({ slug, name, tagline, category, useCases }) => ({ href: `/herramienta/${slug}`, title: name, description: tagline, kind: "Herramienta", keywords: `${category} ${useCases.join(" ")}` })),
];

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.slice(0, 120).trim() ?? "";
  const results = query ? entries
    .filter(({ title, description, kind, keywords }) => matchesSearch(`${title} ${description} ${kind} ${keywords}`, query))
    .sort((a, b) => score(b.title, query) - score(a.title, query)) : [];

  return (
    <div className="site-wrap max-w-4xl py-10">
      <h1 className="display-title text-5xl sm:text-7xl">Buscar en AIAtlas</h1>
      <form action="/buscar" role="search" className="mt-6 max-w-2xl">
        <label className="mb-2 block font-semibold" htmlFor="consulta">Qué quieres encontrar</label>
        <div className="flex flex-wrap gap-2 sm:flex-nowrap">
          <input type="search" id="consulta" name="q" defaultValue={query} required maxLength={120} className="field min-w-0" placeholder="Ejemplo: Claude o coste de tokens" />
          <button type="submit" className="primary-button"><Search size={18} aria-hidden="true" /> Buscar</button>
        </div>
      </form>
      {query && (
        <section className="section-rule mt-8" aria-labelledby="resultados">
          <h2 id="resultados" className="font-display text-2xl font-semibold">
            {results.length === 1 ? "1 resultado" : `${results.length} resultados`}
          </h2>
          {results.length ? (
            <ul className="mt-4 divide-y divide-rule border-y border-rule">
              {results.slice(0, 30).map(({ href, title, description, kind }) => (
                <li key={href} className="py-4"><p className="kicker">{kind}</p><Link href={href} className="text-link mt-1 block font-display text-xl font-semibold">{title}</Link><p className="mt-1 text-secondary">{description}</p></li>
              ))}
            </ul>
          ) : <p className="mt-3 text-secondary">Prueba con otro término o visita el <Link href="/herramientas" className="text-link">directorio de herramientas</Link>.</p>}
          {results.length > 30 && <p className="mt-4 text-sm text-secondary">Se muestran los primeros 30 resultados. Añade un término para afinar la búsqueda.</p>}
        </section>
      )}
    </div>
  );
}

function score(title: string, query: string) {
  const normalized = normalizeSearch(title);
  const term = normalizeSearch(query);
  return normalized === term ? 2 : normalized.includes(term) ? 1 : 0;
}
