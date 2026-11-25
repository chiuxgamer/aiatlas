import Link from "next/link";
import { ToolCard } from "@/components/tool/tool-card";
import { ToolLogo } from "@/components/tool/tool-logo";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import type { Tool } from "@/data/tools";

export function ToolDetail({ tool, relatedTools, categorySlug }: {
  tool: Tool;
  relatedTools: Tool[];
  categorySlug?: string;
}) {
  const overview = [
    ["Empresa", tool.company],
    ["Lanzamiento", tool.launchYear],
    ["Modalidad", tool.pricing],
    ["Plan gratuito", tool.freePlan],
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
      <header className="flex flex-wrap items-center gap-5 border-b border-white/10 pb-8">
        <ToolLogo logo={tool.logo} slug={tool.slug} />
        <div className="min-w-0 flex-1">
          <h1 className="wrap-break-word text-3xl font-bold sm:text-5xl">{tool.name}</h1>
          <p className="mt-2 text-lg text-zinc-300">{tool.tagline}</p>
          {categorySlug && (
            <Link href={`/categorias/${categorySlug}`} className="mt-3 inline-block text-sm text-violet-300 underline">{tool.category}</Link>
          )}
        </div>
        <a href={tool.website} className="rounded-lg bg-violet-700 px-4 py-3 font-semibold hover:bg-violet-600">Web oficial de {tool.name}</a>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold">Qué es {tool.name}</h2>
            <p className="mt-3 leading-7 text-zinc-300">{tool.description}</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Para qué puedes usarla</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-300">
              {tool.useCases.map((useCase) => <li key={useCase}>{useCase}</li>)}
            </ul>
          </section>
          <div className="grid gap-4 sm:grid-cols-2">
            {[{ title: "Ventajas", items: tool.pros }, { title: "Límites a considerar", items: tool.cons }].map(({ title, items }) => (
              <section key={title} className="rounded-xl border border-white/10 p-5">
                <h2 className="text-xl font-semibold">{title}</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-300">{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            ))}
          </div>
          {tool.features && tool.features.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold">Funciones</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {tool.features.map((feature) => <li key={feature} className="rounded-lg bg-white/5 px-3 py-1 text-sm text-zinc-300">{feature}</li>)}
              </ul>
            </section>
          )}
        </div>
        <aside aria-labelledby="datos-ficha" className="self-start rounded-xl border border-white/10 p-5">
          <h2 id="datos-ficha" className="text-xl font-semibold">Datos del catálogo</h2>
          <dl className="mt-4 space-y-4">
            {overview.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm font-semibold">{label}</dt>
                <dd className="mt-1 text-zinc-300">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-zinc-300">Consulta el proveedor para confirmar el precio, la disponibilidad y las condiciones del plan.</p>
        </aside>
      </div>

      {relatedTools.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Herramientas relacionadas</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((related) => <li key={related.slug}><ToolCard tool={related} headingLevel={3} /></li>)}
          </ul>
        </section>
      )}
    </article>
  );
}
