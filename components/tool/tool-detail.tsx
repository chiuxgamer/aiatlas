import Link from "next/link";
import { ToolCard } from "@/components/tool/tool-card";
import { ToolGuide } from "@/components/tool/tool-guide";
import type { ToolGuide as Guide } from "@/data/tool-guides";
import { ToolLogo } from "@/components/tool/tool-logo";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { formatEditorialDate, newsroom } from "@/data/editorial";
import { toolReviews } from "@/data/tool-reviews";
import type { Tool } from "@/data/tools";

export function ToolDetail({ tool, relatedTools, categorySlug, guide }: {
  tool: Tool;
  relatedTools: Tool[];
  categorySlug?: string;
  guide?: Guide;
}) {
  const review = toolReviews[tool.slug];
  const overview = [
    ["Empresa", tool.company],
    ["Lanzamiento", tool.launchYear],
    ["Plataformas", tool.platforms],
    ["API", tool.api],
  ].filter(([, value]) => Boolean(value));

  return (
    <article className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
      <Breadcrumb items={[
        { label: "Inicio", href: "/" },
        { label: "Herramientas", href: "/herramientas" },
        { label: tool.name },
      ]} />
      <header className={guide ? "flex flex-col items-start gap-5 rounded-2xl bg-night p-5 text-white sm:flex-row sm:items-center sm:p-8" : "flex flex-wrap items-center gap-5 border-b border-rule pb-8"}>
        {!guide && <ToolLogo name={tool.name} />}
        <div className="min-w-0 flex-1">
          <h1 className={`display-title wrap-break-word ${guide ? "text-3xl sm:text-5xl" : "text-4xl sm:text-6xl"}`}>{guide?.title ?? tool.name}</h1>
          <p className={guide ? "mt-3 text-lg text-stone-200" : "mt-2 text-lg text-secondary"}>{guide?.description ?? tool.tagline}</p>
          {categorySlug && (
            <Link href={`/categorias/${categorySlug}`} className={guide ? "mt-3 inline-block text-sm text-stone-200 underline" : "mt-3 inline-block text-sm text-accent underline"}>{tool.category}</Link>
          )}
        </div>
        <a href={tool.website} className="primary-button">Web oficial de {tool.name}</a>
      </header>

      {guide ? <ToolGuide guide={guide} related={relatedTools.length > 0} /> : (
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold">Qué es {tool.name}</h2>
            <p className="mt-3 leading-7 text-secondary">{tool.description}</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Para qué puedes usarla</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-secondary">
              {tool.useCases.map((useCase) => <li key={useCase}>{useCase}</li>)}
            </ul>
          </section>
          <div className="grid gap-4 sm:grid-cols-2">
            {[{ title: "Ventajas", items: tool.pros }, { title: "Límites a considerar", items: tool.cons }].map(({ title, items }) => (
              <section key={title} className="rounded-xl border border-rule p-5">
                <h2 className="text-xl font-semibold">{title}</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-secondary">{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            ))}
          </div>
          {tool.features && tool.features.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold">Funciones</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {tool.features.map((feature) => <li key={feature} className="rounded-lg bg-surface px-3 py-1 text-sm text-secondary">{feature}</li>)}
              </ul>
            </section>
          )}
        </div>
        <aside aria-labelledby="datos-ficha" className="self-start rounded-xl border border-rule p-5">
          <h2 id="datos-ficha" className="text-xl font-semibold">Datos del catálogo</h2>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link href={newsroom.href} className="text-link">{newsroom.name}</Link>
            <Link href="/politica-editorial#metodologia" className="text-link">Metodología editorial</Link>
          </p>
          <dl className="mt-4 space-y-4">
            {overview.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm font-semibold">{label}</dt>
                <dd className="mt-1 text-secondary">{value}</dd>
              </div>
            ))}
          </dl>
          {review ? (
            <div className="mt-5 border-t border-rule pt-4 text-sm text-secondary">
              <h3 className="font-semibold text-ink">Acceso gratuito verificado</h3>
              <p className="mt-2">{review.note}</p>
              <p className="mt-2">Revisado el <time dateTime={review.checked}>{formatEditorialDate(review.checked)}</time>.</p>
              <a className="text-link mt-2 inline-block" href={review.source}>Consultar fuente oficial</a>
            </div>
          ) : <p className="mt-5 text-sm text-secondary">Consulta el proveedor para confirmar el precio y las condiciones del plan.</p>}
        </aside>
      </div>

      )}

      {relatedTools.length > 0 && (
        <section className="mt-12" id={guide ? "relacionadas" : undefined}>
          <h2 className="text-2xl font-semibold">Herramientas relacionadas</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((related) => <li key={related.slug}><ToolCard tool={related} headingLevel={3} /></li>)}
          </ul>
        </section>
      )}
    </article>
  );
}
