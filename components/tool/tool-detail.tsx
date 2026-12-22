import Link from "next/link";
import { ToolCard } from "@/components/tool/tool-card";
import { ToolGuide } from "@/components/tool/tool-guide";
import type { ToolGuide as Guide } from "@/data/tool-guides";
import { ToolLogo } from "@/components/tool/tool-logo";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { formatEditorialDate, newsroom } from "@/data/editorial";
import { planPresets } from "@/data/subscription-plans";
import { PlanFlags } from "@/components/resources/plan-flags";
import { dayIn } from "@/lib/promo";
import { researchForTool } from "@/data/research";
import { decisionSheets } from "@/data/decision-sheets";
import { workflows } from "@/data/workflows";
import { WorkflowSection } from "@/components/tool/workflow";
import { DecisionSheetSection } from "@/components/tool/decision-sheet";
import { rankings } from "@/lib/catalog";
import { publishedComparisons } from "@/lib/comparisons";
import { toolFacts } from "@/data/tool-facts";
import { toolProfiles } from "@/data/tool-profiles";
import { TrackedLink } from "@/components/tool/tracked-link";
import { ToolProfileSection } from "@/components/tool/tool-profile";
import { toolReviews } from "@/data/tool-reviews";
import type { Tool } from "@/data/tools";

export function ToolDetail({ tool, relatedTools, categorySlug, guide }: {
  tool: Tool;
  relatedTools: Tool[];
  categorySlug?: string;
  guide?: Guide;
}) {
  const review = toolReviews[tool.slug];
  const profile = toolProfiles[tool.slug];
  const facts = profile ? undefined : toolFacts[tool.slug];
  const plans = planPresets.filter(({ slug }) => slug === tool.slug);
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
        <TrackedLink href={tool.website} slug={tool.slug} className="primary-button">Web oficial de {tool.name}</TrackedLink>
      </header>

      {(decisionSheets[tool.slug] || workflows[tool.slug]) && (
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
          {tool.slug === "gemini" && <span className="inline-flex min-h-9 items-center text-secondary">¿Quieres entrar en Gemini? Es&nbsp;<a className="text-link" href="https://gemini.google.com" rel="noopener">gemini.google.com</a>, la web oficial de Google. AIAtlas no es Google.</span>}
          {decisionSheets[tool.slug] && <a className="text-link inline-flex min-h-9 items-center" href="#hoja-decision">Privacidad, derechos y coste en cinco preguntas</a>}
          {workflows[tool.slug] && <a className="text-link inline-flex min-h-9 items-center" href="#flujo">{workflows[tool.slug].title}</a>}
        </p>
      )}
      {guide ? <ToolGuide guide={guide} related={relatedTools.length > 0} /> : (
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="space-y-8">
          {profile ? <ToolProfileSection profile={profile} name={tool.name} /> : (<>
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
          </>)}
          {facts && (
            <section aria-labelledby="analisis" className="space-y-5 border-y border-rule py-6">
              <h2 id="analisis" className="text-2xl font-semibold">Qué documenta el proveedor</h2>
              <p className="leading-7 text-secondary">{facts.summary}</p>
              <div>
                <h3 className="font-semibold">Funciones documentadas</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-secondary">{facts.features.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h3 className="font-semibold">Condiciones y límites</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-secondary">{facts.conditions.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <p className="text-secondary"><strong className="text-ink">Para quién, según el proveedor:</strong> {facts.audience}</p>
              <p className="text-secondary"><strong className="text-ink">Cuándo tiene sentido:</strong> {facts.choose}</p>
              {facts.note && <p className="border-l-2 border-accent pl-3 text-secondary"><strong className="text-ink">Aviso:</strong> {facts.note}</p>}
              <p className="text-sm text-secondary">
                Información contrastada el <time dateTime={facts.checked}>{formatEditorialDate(facts.checked)}</time> en fuentes del propio proveedor.
                AIAtlas no ha probado esta herramienta con una cuenta propia. {facts.sources.map((source, index) => (
                  <span key={source.href}>{index > 0 && " · "}<a className="text-link" href={source.href} rel="noopener">{source.title}</a></span>
                ))}
              </p>
            </section>
          )}
          {!profile && tool.features && tool.features.length > 0 && (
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
          {plans.length > 0 && (
            <div className="mt-5 border-t border-rule pt-4 text-sm text-secondary">
              <h3 className="font-semibold text-ink">Precios publicados</h3>
              <ul className="mt-2 space-y-2">
                {plans.map((plan) => (
                  <li key={plan.id}>
                    <strong className="text-ink">{plan.plan}</strong>: {new Intl.NumberFormat("es-ES", { style: "currency", currency: plan.currency }).format(plan.monthly)} al mes. {plan.note}.
                    <PlanFlags plan={plan} serverDay={dayIn()} />
                  </li>
                ))}
              </ul>
              <p className="mt-2">Consultado el <time dateTime={plans[0].checked}>{formatEditorialDate(plans[0].checked)}</time>{plans.some(({ checked }) => checked !== plans[0].checked) && " (fecha del primer plan; cada aviso indica la suya)"}. El importe final depende de tu país, impuestos y promociones.</p>
              <a className="text-link mt-2 inline-block" href={plans[0].source} rel="noopener">Consultar fuente oficial</a>
              <Link className="text-link mt-2 block" href="/recursos/calculadora-suscripciones-ia">Calcular el coste anual</Link>
            </div>
          )}
        </aside>
      </div>

      )}

      {workflows[tool.slug] && <WorkflowSection workflow={workflows[tool.slug]} />}

      {decisionSheets[tool.slug] && <DecisionSheetSection sheet={decisionSheets[tool.slug]} name={tool.name} />}

      <ToolResearch slug={tool.slug} name={tool.name} />

      <nav aria-label="Seguir explorando" className="mt-12 border-t border-rule pt-6">
        <h2 className="text-xl font-semibold">Seguir explorando</h2>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          <li><Link className="text-link" href="/recursos/comparador-herramientas-ia">Comparar herramientas</Link></li>
          <li><Link className="text-link" href="/recursos/recomendador-herramientas-ia">Recomendador por perfil</Link></li>
          <li><Link className="text-link" href="/recursos/calculadora-suscripciones-ia">Calculadora de suscripciones</Link></li>
          {(profile || decisionSheets[tool.slug]) && <li><Link className="text-link" href="/recursos/derechos-y-privacidad-ia">Privacidad y derechos, lado a lado</Link></li>}
          {categorySlug && <li><Link className="text-link" href={`/categorias/${categorySlug}`}>Más de {tool.category}</Link></li>}
          {rankings.filter(({ slug }) => tool.bestFor?.includes(slug)).map(({ slug, title }) => <li key={slug}><Link className="text-link" href={`/rankings/${slug}`}>{title}</Link></li>)}
          {tool.bestFor?.includes("estudiar") && <li><Link className="text-link" href="/app/mejor-ia-para-estudiar">Qué IA usar para estudiar</Link></li>}
          {publishedComparisons.filter(({ left, right }) => left.entry?.slug === tool.slug || right.entry?.slug === tool.slug).map(({ slug, title }) => <li key={slug}><Link className="text-link" href={`/comparativas/${slug}`}>{title}</Link></li>)}
        </ul>
      </nav>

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

// Investigaciones propias que usan datos de esta herramienta: enlaces a análisis con método y fuentes, sin repetir su contenido.
function ToolResearch({ slug, name }: { slug: string; name: string }) {
  const pieces = researchForTool(slug);
  if (!pieces.length) return null;
  return (
    <section aria-labelledby="investigaciones-ficha" className="mt-12 border-t border-rule pt-6">
      <h2 id="investigaciones-ficha" className="text-xl font-semibold">{name} en las investigaciones de AIAtlas</h2>
      <p className="mt-2 text-sm text-secondary">Análisis que comparan esta herramienta con otras con el mismo método y fuentes oficiales.</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {pieces.map((piece) => <li key={piece.slug}><Link className="text-link" href={`/investigaciones/${piece.slug}`}>{piece.seoTitle}</Link></li>)}
      </ul>
    </section>
  );
}
