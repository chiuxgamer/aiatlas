import Link from "next/link";
import { ToolCard } from "@/components/tool/tool-card";
import { JsonLd } from "@/components/ui/json-ld";
import { blogPosts } from "@/data/blog";
import { publishedComparisons } from "@/lib/comparisons";
import { rankings } from "@/lib/catalog";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

export const metadata = pageMetadata({
  path: "/",
  title: "Inteligencia artificial en español",
  description: "Guías, comparativas con ejercicios repetibles y fichas de herramientas de inteligencia artificial para estudiar y trabajar.",
});

const featuredTools = ["chatgpt", "claude", "gemini"].map(getToolBySlug).filter((tool) => tool !== undefined);

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-5 py-12 sm:py-16">
      <JsonLd data={{ "@type": "WebSite", name: "AIAtlas", url: siteUrl, inLanguage: "es" }} />
      <section className="rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-950/70 to-zinc-900 px-5 py-10 sm:px-10 sm:py-16">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Inteligencia artificial para tus tareas reales</h1>
        <p className="mt-5 max-w-2xl text-lg text-zinc-200">Encuentra una herramienta, pruébala con un encargo concreto y comprueba si te ayuda a estudiar o trabajar mejor.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link className="rounded-lg bg-violet-700 px-4 py-3 font-semibold hover:bg-violet-600" href="/herramientas">Explorar herramientas</Link>
          <Link className="rounded-lg border border-zinc-500 px-4 py-3 font-semibold hover:bg-white/10" href="/blog/mejores-ia-gratis">Elegir una IA gratis</Link>
        </div>
      </section>

      <section aria-labelledby="guias">
        <h2 id="guias" className="text-2xl font-bold sm:text-3xl">Guías prácticas</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <Link className="block h-full rounded-xl border border-white/10 p-5 hover:border-violet-400" href={`/blog/${post.slug}`}>
                <h3 className="text-xl font-semibold">{post.title}</h3>
                <p className="mt-2 text-zinc-300">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="comparativas">
        <h2 id="comparativas" className="text-2xl font-bold sm:text-3xl">Comparativas de IA</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {publishedComparisons.map(({ slug, title }) => (
            <li key={slug}><Link className="block rounded-xl border border-white/10 p-4 hover:border-violet-400" href={`/comparativas/${slug}`}>{title}</Link></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tareas">
        <h2 id="tareas" className="text-2xl font-bold sm:text-3xl">IA por tarea</h2>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
          {rankings.map(({ slug, title }) => (
            <li key={slug}><Link className="text-violet-300 underline" href={`/rankings/${slug}`}>{title}</Link></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="herramientas">
        <h2 id="herramientas" className="text-2xl font-bold sm:text-3xl">Herramientas destacadas</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTools.map((tool) => <li key={tool.slug}><ToolCard tool={tool} headingLevel={3} /></li>)}
        </ul>
        <Link className="mt-5 inline-block text-violet-300 underline" href="/herramientas">Ver el directorio completo</Link>
      </section>
    </div>
  );
}
