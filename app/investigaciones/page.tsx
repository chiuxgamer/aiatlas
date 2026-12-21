import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/ui/json-ld";
import { formatEditorialDate, newsroom } from "@/data/editorial";
import { pricesRechecked, researchChecked, researchPieces } from "@/data/research";
import { pageMetadata, siteUrl } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/investigaciones",
  title: "Investigaciones propias sobre precios y condiciones de la IA",
  description: "Diez análisis de AIAtlas calculados con precios y condiciones oficiales: costes anuales, planes gratuitos, uso comercial, español y tarifas de API.",
});

export default function ResearchIndexPage() {
  return (
    <section className="site-wrap py-10">
      <JsonLd data={{
        "@type": "CollectionPage",
        name: "Investigaciones de AIAtlas",
        url: `${siteUrl}/investigaciones`,
        inLanguage: "es",
        hasPart: researchPieces.map((piece) => ({ "@type": "Article", headline: piece.title, url: `${siteUrl}/investigaciones/${piece.slug}` })),
      }} />
      <p className="kicker">Análisis documental de AIAtlas</p>
      <h1 className="display-title mt-3 text-5xl sm:text-7xl">Investigaciones</h1>
      <p className="mt-4 max-w-3xl text-lg text-secondary">
        Cálculos propios hechos con los precios y las condiciones que publican los proveedores. Cada pieza explica su método,
        enseña las tablas completas, enlaza sus fuentes oficiales y dice qué no permite concluir.
      </p>
      <div className="mt-6 max-w-3xl rounded-xl border border-rule bg-surface p-5 text-sm text-secondary">
        <h2 className="text-base font-semibold text-ink">Cómo se hacen</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Datos leídos en páginas oficiales el <time dateTime={researchChecked}>{formatEditorialDate(researchChecked)}</time>. Las cifras se calculan a partir de esos datos, sin escribirlas a mano.</li>
          <li>Las tarifas que más cambian (suscripciones y precios de API) se revalidaron el <time dateTime={pricesRechecked}>{formatEditorialDate(pricesRechecked)}</time>. Cada pieza indica qué se confirmó y qué no se pudo revalidar.</li>
          <li>Es análisis documental: AIAtlas no ha probado estas herramientas con una cuenta propia ni mide la calidad de sus resultados.</li>
          <li>Los importes en dólares se aproximan a euros con el tipo de referencia del BCE y no incluyen impuestos.</li>
          <li>Firma: <Link className="text-link" href={newsroom.href}>{newsroom.name}</Link>. Criterios en la <Link className="text-link" href="/politica-editorial#metodologia">metodología editorial</Link>.</li>
        </ul>
      </div>
      <ul className="section-rule mt-9 grid gap-5 sm:grid-cols-2">
        {researchPieces.map((piece) => (
          <li key={piece.slug}>
            <Link href={`/investigaciones/${piece.slug}`} className="flex h-full items-start justify-between gap-4 border border-rule bg-surface p-5 hover:border-accent">
              <div>
                <h2 className="font-display text-xl font-semibold sm:text-2xl">{piece.title}</h2>
                <p className="mt-2 text-secondary">{piece.description}</p>
              </div>
              <ArrowUpRight aria-hidden="true" className="shrink-0 text-accent" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-secondary">
        Para hacer tus propios cálculos, usa la <Link className="text-link" href="/recursos/calculadora-suscripciones-ia">calculadora de suscripciones</Link> o
        el <Link className="text-link" href="/recursos/comparador-herramientas-ia">comparador de herramientas</Link>.
      </p>
    </section>
  );
}
