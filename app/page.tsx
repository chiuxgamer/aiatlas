import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calculator, PenLine } from "lucide-react";
import { EditorialCard } from "@/components/blog/editorial-card";
import { ToolCard } from "@/components/tool/tool-card";
import { JsonLd } from "@/components/ui/json-ld";
import { blogPosts } from "@/data/blog";
import { compareDocuments } from "@/data/guides/compare-documents";
import { editorialTopics, formatEditorialDate, postPath } from "@/data/editorial";
import { toolReviews } from "@/data/tool-reviews";
import { latestNews } from "@/lib/news";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tools";

const [lead, ...otherNews] = latestNews;
const featuredTools = ["gemini", "n8n", "notebooklm"].flatMap((slug) => {
  const tool = getToolBySlug(slug);
  return tool ? [{ ...tool, verifiedFree: Boolean(toolReviews[slug]) }] : [];
});

export const metadata = pageMetadata({
  path: "/",
  title: "Noticias, guías y herramientas de inteligencia artificial",
  description: "Últimas noticias de IA en español, comparativas con criterios reproducibles, guías prácticas y herramientas gratuitas.",
});

export default function Home() {
  return (
    <div className="site-wrap py-8 sm:py-11">
      <JsonLd data={{ "@type": "WebSite", name: "AIAtlas", url: siteUrl, inLanguage: "es" }} />
      <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-4">
        <h1 className="display-title text-[clamp(2.3rem,5vw,3.35rem)]">Inteligencia artificial, en contexto</h1>
        <Link href="/noticias" className="flex min-h-9 items-center gap-2 text-sm font-semibold hover:text-accent">Toda la actualidad <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      {lead && <section aria-labelledby="portada-title" className="mt-4 grid rounded-2xl border border-rule bg-surface lg:grid-cols-[1.35fr_1fr]">
        <Link href={postPath(lead)} className="block min-w-0" aria-label={lead.title} prefetch={false}>
          <Image src={lead.image.src} width={lead.image.width} height={lead.image.height} alt="" sizes="(min-width: 1280px) 760px, (min-width: 1024px) 58vw, calc(100vw - 40px)" loading="eager" fetchPriority="high" className="aspect-video h-auto w-full rounded-t-2xl bg-rule object-cover lg:rounded-l-2xl lg:rounded-tr-none" />
        </Link>
        <div className="flex min-w-0 flex-col justify-center px-5 py-5 lg:px-8 lg:py-7">
          <p className="kicker">{editorialTopics[lead.topics[0]]} · En portada</p>
          <h2 id="portada-title" className="display-title mt-3 text-[clamp(1.85rem,3.3vw,2.7rem)]">
            <Link href={postPath(lead)} className="hover:text-accent hover:underline">{lead.title}</Link>
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-secondary">{lead.excerpt}</p>
          <time dateTime={lead.publishedAt} className="mt-4 text-xs text-muted">{formatEditorialDate(lead.publishedAt)}</time>
        </div>
      </section>}
      <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <section aria-labelledby="ultimas" className="section-rule">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 id="ultimas" className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl">Noticias recientes</h2>
            <Link href="/noticias" className="text-link text-sm font-semibold">Ver todas</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {otherNews.slice(0, 3).map((post) => <EditorialCard post={post} key={post.slug} />)}
          </div>
        </section>
        <aside aria-labelledby="recursos-portada" className="self-start rounded-2xl bg-night p-6 text-white lg:p-7">
          <h2 id="recursos-portada" className="font-display text-3xl font-semibold tracking-tight">Recursos prácticos</h2>
          <ul className="mt-5 divide-y divide-stone-500">
            <li className="py-4">
              <Link href="/recursos/calculadora-coste-tokens" className="flex items-center gap-3 font-semibold underline-offset-4 hover:underline"><Calculator size={19} aria-hidden="true" /> Calculadora de coste de tokens</Link>
              <p className="mt-2 text-sm text-stone-200">Compara dos tarifas y estima el coste por tarea y por mes.</p>
            </li>
            <li className="py-4">
              <Link href="/recursos/generador-prompts" className="flex items-center gap-3 font-semibold underline-offset-4 hover:underline"><PenLine size={19} aria-hidden="true" /> Generador de prompts</Link>
              <p className="mt-2 text-sm text-stone-200">Prepara instrucciones para estudiar, programar o trabajar.</p>
            </li>
          </ul>
          <Link href="/recursos" className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold underline underline-offset-4">Abrir recursos <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link href="/investigaciones" className="mt-1 flex min-h-10 items-center gap-2 text-sm font-semibold underline underline-offset-4">Investigaciones con precios oficiales <ArrowRight size={16} aria-hidden="true" /></Link>
        </aside>
      </div>
      <section aria-labelledby="guias-portada" className="section-rule mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="guias-portada" className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Guías y comparativas</h2>
          <div className="flex gap-4 text-sm font-semibold">
            <Link href="/blog" className="text-link">Ver guías</Link>
            <Link href="/comparativas" className="text-link">Ver comparativas</Link>
          </div>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...blogPosts, compareDocuments].map((post) => <EditorialCard post={post} key={post.slug} />)}
        </div>
      </section>
      <section aria-labelledby="destacadas" className="section-rule mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="destacadas" className="font-display text-3xl font-semibold tracking-tight">Herramientas destacadas</h2>
          <Link href="/herramientas" className="text-link text-sm font-semibold">Ver directorio</Link>
        </div>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTools.map((tool) => <li key={tool.slug}><ToolCard tool={tool} headingLevel={3} /></li>)}
        </ul>
      </section>
      <section aria-labelledby="explorar" className="section-rule mt-12">
        <h2 id="explorar" className="font-display text-3xl font-semibold tracking-tight">Explora AIAtlas</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            ["/herramientas", "Directorio de herramientas", "Busca por nombre, tarea o categoría."],
            ["/comparativas", "Comparativas", "Prueba dos herramientas con un mismo encargo."],
            ["/rankings/trabajo", "IA para el trabajo", "Elige una herramienta y comprueba qué aporta a tu tarea."],
          ].map(([href, title, description]) => (
            <Link key={href} href={href} className="block border border-rule bg-surface p-5 hover:border-accent">
              <h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm text-secondary">{description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
