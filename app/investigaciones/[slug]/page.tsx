import { Breadcrumb } from "@/components/ui/Breadcrumb";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui/json-ld";
import { formatEditorialDate, newsroom } from "@/data/editorial";
import { getResearch, researchPieces, researchUpdated, type ResearchTable } from "@/data/research";
import { tools as catalog } from "@/data/tools";
import { pageMetadata, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return researchPieces.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const piece = getResearch((await params).slug);
  if (!piece) notFound();
  return pageMetadata({ path: `/investigaciones/${piece.slug}`, title: piece.seoTitle, description: piece.description });
}

export default async function ResearchPage({ params }: Props) {
  const piece = getResearch((await params).slug);
  if (!piece) notFound();
  const url = `${siteUrl}/investigaciones/${piece.slug}`;
  const others = researchPieces.filter((item) => item.slug !== piece.slug && !piece.related.some((link) => link.href.endsWith(`/${item.slug}`)));

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <JsonLd data={{
        "@type": "Article",
        headline: piece.title,
        description: piece.description,
        mainEntityOfPage: url,
        dateModified: researchUpdated(piece),
        author: { "@type": "Organization", name: newsroom.name, url: siteUrl + newsroom.href },
        publisher: { "@type": "Organization", name: "AIAtlas", url: siteUrl },
        citation: piece.sources.map(({ href }) => href),
        inLanguage: "es",
      }} />
      <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Investigaciones", item: `${siteUrl}/investigaciones` },
          { "@type": "ListItem", position: 3, name: piece.seoTitle, item: url },
        ],
      }} />
      <Breadcrumb items={[{ label: "Inicio", href: "/" }, { label: "Investigaciones", href: "/investigaciones" }, { label: piece.seoTitle }]} />
      <p className="kicker mt-4">Investigación de AIAtlas</p>
      <h1 className="display-title mt-3 text-3xl sm:text-5xl">{piece.title}</h1>
      <p className="mt-4 text-lg text-secondary">{piece.description}</p>
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-secondary">
        <span>Datos verificados el <time dateTime={piece.checked}>{formatEditorialDate(piece.checked)}</time></span>
        {piece.rechecked && <span>Precios revalidados el <time dateTime={piece.rechecked.date}>{formatEditorialDate(piece.rechecked.date)}</time></span>}
        <Link href={newsroom.href} className="text-link">{newsroom.name}</Link>
        <Link href="/politica-editorial#metodologia" className="text-link">Metodología editorial</Link>
      </p>

      <section aria-labelledby="pregunta" className="mt-8 rounded-2xl border border-rule bg-surface p-5 sm:p-7">
        <h2 id="pregunta" className="text-xl font-bold">La pregunta</h2>
        <p className="mt-3 text-ink">{piece.question}</p>
        <h3 className="mt-5 font-semibold">Qué hemos encontrado</h3>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-ink">{piece.findings.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section aria-labelledby="metodo" className="mt-10">
        <h2 id="metodo" className="text-2xl font-semibold">Método</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-secondary">{piece.method.map((item) => <li key={item}>{item}</li>)}</ul>
        {piece.amended && (
          <div className="mt-4 rounded-xl border border-rule bg-surface p-4 text-sm text-secondary">
            <h3 className="font-semibold text-ink">Actualización del {formatEditorialDate(piece.amended.date)}</h3>
            <p className="mt-1">{piece.amended.summary}</p>
          </div>
        )}
        {piece.rechecked && (
          <div className="mt-4 rounded-xl border border-rule bg-surface p-4 text-sm text-secondary">
            <h3 className="font-semibold text-ink">Revalidación del {formatEditorialDate(piece.rechecked.date)}</h3>
            <p className="mt-1">{piece.rechecked.summary}</p>
            {piece.rechecked.notRechecked.length > 0 && (
              <>
                <p className="mt-2 font-semibold text-ink">No se pudo revalidar (se conserva el dato del {formatEditorialDate(piece.checked)}):</p>
                <ul className="mt-1 list-disc space-y-1 pl-5">{piece.rechecked.notRechecked.map((item) => <li key={item}>{item}</li>)}</ul>
              </>
            )}
          </div>
        )}
        <p className="mt-3 text-sm text-secondary">Las cifras de esta página se calculan automáticamente a partir de los datos verificados del catálogo de AIAtlas; si un dato de origen cambia, el cálculo se rehace con él.</p>
      </section>

      <section aria-labelledby="datos" className="mt-10 space-y-8">
        <h2 id="datos" className="text-2xl font-semibold">Datos</h2>
        {piece.tables.map((table, index) => <DataTable key={table.caption} table={table} id={`tabla-${index + 1}`} />)}
      </section>

      {piece.example && (
        <section aria-labelledby="ejemplo" className="mt-10 rounded-2xl border border-rule p-5 sm:p-7">
          <h2 id="ejemplo" className="text-2xl font-semibold">Ejemplo reproducible</h2>
          <h3 className="mt-2 font-semibold">{piece.example.title}</h3>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-secondary">{piece.example.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          <p className="mt-3 text-sm text-secondary">Puedes repetirlo con los precios de la tabla y la <Link className="text-link" href="/recursos/calculadora-suscripciones-ia">calculadora de suscripciones</Link>.</p>
        </section>
      )}

      <section aria-labelledby="limites" className="mt-10">
        <h2 id="limites" className="text-2xl font-semibold">Qué no se puede concluir</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-secondary">{piece.limitations.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section aria-labelledby="fuentes" className="mt-10 text-sm text-secondary">
        <h2 id="fuentes" className="text-lg font-semibold text-ink">Fuentes oficiales ({piece.sources.length})</h2>
        <p className="mt-1">Consultadas el {formatEditorialDate(piece.checked)}. Si encuentras un dato desactualizado, escríbenos desde <Link className="text-link" href="/contacto">contacto y correcciones</Link>.</p>
        <ul className="mt-3 grid gap-1 sm:grid-cols-2">
          {piece.sources.map((source) => <li key={source.href} className="min-w-0 break-words"><a className="text-link" href={source.href} rel="noopener">{source.title}</a></li>)}
        </ul>
      </section>

      <section aria-labelledby="fichas" className="mt-10">
        <h2 id="fichas" className="text-lg font-semibold">Fichas de las herramientas citadas ({piece.tools.length})</h2>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {piece.tools.map((slug) => {
            const tool = catalog.find((item) => item.slug === slug);
            return tool ? <li key={slug}><Link className="text-link" href={`/herramienta/${slug}`}>{tool.name}</Link></li> : null;
          })}
        </ul>
      </section>

      <nav aria-labelledby="sigue" className="mt-10 rounded-2xl border border-rule p-5 sm:p-7">
        <h2 id="sigue" className="text-lg font-semibold">Sigue leyendo</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {piece.related.map((link) => <li key={link.href}><Link className="text-link" href={link.href}>{link.label}</Link></li>)}
          {others.slice(0, 4).map((item) => <li key={item.slug}><Link className="text-link" href={`/investigaciones/${item.slug}`}>{item.seoTitle}</Link></li>)}
        </ul>
      </nav>
    </article>
  );
}

function DataTable({ table, id }: { table: ResearchTable; id: string }) {
  const wide = table.head.length > 3;
  return (
    <figure aria-labelledby={id}>
      <h3 id={id} className="text-lg font-semibold">{table.caption}</h3>
      <div className="mt-3 overflow-x-auto" role="region" aria-label={table.caption} tabIndex={0}>
        <table className={`w-full border-collapse text-left text-sm ${wide ? "min-w-[48rem]" : ""}`}>
          <caption className="sr-only">{table.caption}</caption>
          <thead>
            <tr className="border-b border-rule">{table.head.map((cell) => <th key={cell} scope="col" className="py-3 pr-3 align-bottom font-semibold">{cell}</th>)}</tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={`${row[0]}-${rowIndex}`} className="border-b border-rule align-top">
                {row.map((cell, cellIndex) => cellIndex === 0
                  ? <th key={cellIndex} scope="row" className="py-3 pr-3 font-semibold">{cell}</th>
                  : <td key={cellIndex} className="py-3 pr-3 text-secondary">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <figcaption className="mt-2 text-sm text-secondary">{table.note}</figcaption>}
    </figure>
  );
}
