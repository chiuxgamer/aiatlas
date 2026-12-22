import { EditorialPage, articleMetadata } from "@/components/blog/editorial-page";
import { compareDocuments } from "@/data/guides/compare-documents";
import { newsroom } from "@/data/editorial";
import Link from "next/link";
import { notFound } from "next/navigation";
import { canonicalComparisonSlug, getComparison, isPublishedComparison, publishedComparisons } from "@/lib/comparisons";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { comparisonGuides, guideModified } from "@/data/comparison-guides";
import { toolProfiles } from "@/data/tool-profiles";
import { formatEditorialDate } from "@/data/editorial";

type Props = { params: Promise<{ slug: string }> };
type ComparisonSide = NonNullable<ReturnType<typeof getComparison>>["left"];

export function generateStaticParams() {
  return publishedComparisons.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug === compareDocuments.slug) return articleMetadata(compareDocuments);
  const comparison = getComparison(slug);
  if (!comparison) notFound();
  const canonical = canonicalComparisonSlug(slug, comparison.left.name, comparison.right.name);
  // El orden invertido de una comparativa publicada muestra esa misma página y apunta a ella con canonical.
  // Cualquier otro par es un marcador sin contenido propio: responde 200, con noindex, follow.
  const shown = isPublishedComparison(canonical) ? getComparison(canonical)! : comparison;
  return pageMetadata({ path: `/comparativas/${canonical}`, title: shown.title, description: shown.description, index: isPublishedComparison(canonical) });
}

export default async function ComparativaPage({ params }: Props) {
  const { slug: requested } = await params;
  if (requested === compareDocuments.slug) return <EditorialPage post={compareDocuments} section={{ label: "Comparativas", href: "/comparativas" }} />;
  const asked = getComparison(requested);
  if (!asked) notFound();
  const slug = canonicalComparisonSlug(requested, asked.left.name, asked.right.name);
  const comparison = getComparison(slug)!;
  const { left, right, editorial, title, description } = comparison;
  const guide = comparisonGuides[slug];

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
      {guide && <GuideBody guide={guide} left={left} right={right} />}
      {!guide && (editorial ? (
        <section className="mt-8 rounded-2xl border border-rule bg-surface p-5 sm:p-7">
          <h2 className="text-xl font-bold">Prueba con el mismo encargo</h2>
          <p className="mt-3 text-ink">{editorial.task}</p>
          <h3 className="mt-5 font-semibold">Qué observar</h3>
          <p className="mt-2 text-ink">{editorial.criterion}</p>
          <p className="mt-5 text-sm text-secondary">Ejercicio propuesto por AIAtlas. Los resultados dependen del plan y de la configuración que uses.</p>
        </section>
      ) : (
        <p className="mt-6 text-secondary">Prueba ambas herramientas con la misma tarea y revisa los límites del plan antes de decidir.</p>
      ))}
      {!guide && <p className="mt-6 rounded-lg border border-rule bg-surface p-4 text-sm text-secondary"><strong className="text-ink">Comparativa en preparación.</strong> Esta página propone un ejercicio y resume los datos oficiales que AIAtlas ha podido leer. Cuando se verifiquen los precios, límites y condiciones de ambas herramientas se convertirá en una comparativa completa.</p>}
      {!guide && <div className="mt-8 grid gap-5 md:grid-cols-2">
        {[left, right].map((tool) => (
          <section key={tool.name} className="min-w-0 rounded-xl border border-rule p-5">
            <h2 className="text-xl font-bold">{tool.name}</h2>
            <p className="mt-2 text-secondary">{tool.tagline}</p>
            {tool.entry && <Link className="mt-3 inline-block text-accent underline" href={`/herramienta/${tool.entry.slug}`}>Ficha de {tool.name}</Link>}
            {!guide && <VerifiedSummary slug={tool.entry?.slug ?? ""} name={tool.name} />}
            <a className="mt-3 block text-accent underline" href={tool.website}>Web oficial de {tool.name}</a>
          </section>
        ))}
      </div>}
    </article>
  );
}

function VerifiedSummary({ slug, name }: { slug: string; name: string }) {
  const profile = toolProfiles[slug];
  if (!profile) return <p className="mt-4 text-sm text-secondary"><strong className="text-ink">Sin verificar:</strong> AIAtlas no ha podido leer las condiciones oficiales de {name}, así que no compara su precio ni sus derechos de uso.</p>;
  return (
    <div className="mt-4 text-sm text-secondary">
      <h3 className="font-semibold text-ink">{profile.supplied?.all ? "Datos aportados, sin comprobar" : `Datos verificados el ${formatEditorialDate(profile.checked)}`}</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {profile.plans.slice(0, 4).map((plan) => <li key={plan.name}>{plan.name}: {plan.usd === 0 ? "gratis" : plan.usd !== undefined ? `${plan.usd} USD ${plan.period ?? ""}` : "no consta"}</li>)}
        <li>Uso comercial: {profile.commercial[0]}</li>
      </ul>
    </div>
  );
}

function GuideBody({ guide, left: leftTool, right: rightTool }: { guide: (typeof comparisonGuides)[string]; left: ComparisonSide; right: ComparisonSide }) {
  const left = leftTool.name, right = rightTool.name;
  const label = { left, right, depends: "Depende de tu caso" } as const;
  return (
    <div className="mt-8 space-y-10">
      <JsonLd data={{ "@type": "Article", headline: `${left} vs ${right}`, dateModified: guideModified(guide), inLanguage: "es", citation: guide.sources.filter((source) => !source.supplied).map(({ href }) => href), publisher: { "@type": "Organization", name: "AIAtlas", url: siteUrl } }} />
      <section className="rounded-2xl border border-rule bg-surface p-5 sm:p-7">
        <h2 className="text-xl font-bold">La decisión que ayuda a tomar</h2>
        <p className="mt-3 text-ink">{guide.decision}</p>
        <h3 className="mt-5 font-semibold">Cómo se ha hecho</h3>
        <p className="mt-2 text-secondary">{guide.method}</p>
        <p className="mt-3 text-sm text-secondary">{guide.supplied ? "Revisado el " : "Datos verificados el "}<time dateTime={guide.checked}>{formatEditorialDate(guide.checked)}</time>{guide.updated && <>; {guide.updated.scope} el <time dateTime={guide.updated.date}>{formatEditorialDate(guide.updated.date)}</time></>}. Análisis documental, sin pruebas de uso propias.</p>
        {guide.supplied && <p className="mt-3 border-l-2 border-accent pl-3 text-sm text-secondary"><strong className="text-ink">Datos sin comprobar:</strong> {guide.supplied}</p>}
      </section>
      <section aria-labelledby="tabla">
        <h2 id="tabla" className="text-2xl font-semibold">{guide.supplied ? "Tabla comparativa" : "Tabla comparativa con datos oficiales"}</h2>
        <div className="mt-4 overflow-x-auto" role="region" aria-label="Tabla comparativa, desplazable en horizontal" tabIndex={0}>
          <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
            <caption className="sr-only">{left} frente a {right}</caption>
            <thead><tr className="border-b border-rule"><th scope="col" className="w-40 py-3 pr-3">Criterio</th><th scope="col" className="py-3 pr-3 font-display text-lg">{left}</th><th scope="col" className="py-3 font-display text-lg">{right}</th></tr></thead>
            <tbody>
              {guide.rows.map((row) => (
                <tr key={row.criterion} className="border-b border-rule align-top">
                  <th scope="row" className="py-3 pr-3 font-semibold">{row.criterion}</th>
                  <td className="py-3 pr-3 text-secondary">{row.left}</td>
                  <td className="py-3 text-secondary">{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="diferencias">
        <h2 id="diferencias" className="text-2xl font-semibold">Diferencias que importan</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-secondary">{guide.differences.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section aria-labelledby="perfiles">
        <h2 id="perfiles" className="text-2xl font-semibold">Qué conviene según tu situación</h2>
        <p className="mt-2 text-secondary">No hay un ganador absoluto: depende de qué necesites y de qué dato pese más para ti.</p>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {guide.scenarios.map((scenario) => (
            <li key={scenario.profile} className="rounded-xl border border-rule p-4">
              <h3 className="font-semibold">{scenario.profile}</h3>
              <p className="mt-1 text-sm font-semibold text-accent">{label[scenario.leaning]}</p>
              <p className="mt-2 text-secondary">{scenario.why}</p>
            </li>
          ))}
        </ul>
      </section>
      {guide.practice && (
        <section aria-labelledby="ejercicio" className="rounded-2xl border border-rule bg-surface p-5 sm:p-7">
          <h2 id="ejercicio" className="text-2xl font-semibold">Compruébalo tú: el mismo encargo en los dos</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-secondary">{guide.practice.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          <p className="mt-4 text-ink">{guide.practice.observe}</p>
          <p className="mt-3 text-sm text-secondary">Ejercicio propuesto por AIAtlas. No publicamos resultados porque no hemos hecho la prueba con cuentas propias.</p>
        </section>
      )}
      <section aria-labelledby="cautelas">
        <h2 id="cautelas" className="text-2xl font-semibold">Qué no se puede concluir</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-secondary">{guide.caveats.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section aria-labelledby="fuentes-comp" className="text-sm text-secondary">
        <h2 id="fuentes-comp" className="text-lg font-semibold text-ink">Fuentes oficiales</h2>
        <ul className="mt-2 grid gap-1 sm:grid-cols-2">{guide.sources.map((source) => <li key={source.href}><a className="text-link" href={source.href} rel="noopener">{source.title}</a>{source.supplied && " — aportada; AIAtlas no la ha podido leer"}</li>)}</ul>
        <p className="mt-3">Fichas: {[leftTool, rightTool].map((tool, index) => <span key={tool.name}>{index > 0 && " y "}{tool.entry ? <Link className="text-link" href={`/herramienta/${tool.entry.slug}`}>{tool.name}</Link> : tool.name}</span>)}.</p>
        <p className="mt-3">Compara también con la <Link className="text-link" href="/recursos/calculadora-suscripciones-ia">calculadora de suscripciones</Link> y el <Link className="text-link" href="/recursos/comparador-herramientas-ia">comparador de herramientas</Link>.</p>
      </section>
    </div>
  );
}
