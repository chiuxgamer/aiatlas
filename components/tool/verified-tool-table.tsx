import Link from "next/link";
import { formatEditorialDate } from "@/data/editorial";
import { planPresets, type PlanPreset } from "@/data/subscription-plans";
import { taskGuidesUpdated, type TaskGuide } from "@/data/task-guides";
import { toolProfiles, type ProfilePlan } from "@/data/tool-profiles";
import { getToolBySlug } from "@/lib/tools";
import { PlanFlags } from "@/components/resources/plan-flags";
import { dayIn } from "@/lib/promo";

const money = (value: number, currency: "EUR" | "USD") => new Intl.NumberFormat("es-ES", { style: "currency", currency }).format(value);
const pending = "Sin ficha verificada";

function cheapestPreset(slug: string): PlanPreset | undefined {
  return planPresets.filter((plan) => plan.slug === slug).sort((a, b) => a.monthly - b.monthly)[0];
}

function firstPaid(plans: ProfilePlan[]) {
  return plans.find((plan) => (plan.usd ?? plan.eur ?? 0) > 0);
}

// Tabla homogénea con datos ya verificados: plan gratuito, plan de pago más barato, derechos y entrenamiento.
// No añade datos nuevos: todo sale de las fichas y de la calculadora, con su fecha y sus avisos.
export function VerifiedToolTable({ guide, caption }: { guide: TaskGuide; caption: string }) {
  const serverDay = dayIn();
  const rows = guide.tools.map((slug) => ({ slug, tool: getToolBySlug(slug), profile: toolProfiles[slug], preset: cheapestPreset(slug) }));
  return (
    <section aria-labelledby="datos-verificados" className="mt-10">
      <h2 id="datos-verificados" className="text-2xl font-semibold">Comparación con datos verificados</h2>
      <p className="mt-2 text-secondary">Mismos criterios para todas: lo que da el plan gratuito, el plan de pago más barato publicado, quién tiene los derechos sobre el resultado y si usan tus datos para entrenar. «No consta» significa que la página oficial leída no lo indica.</p>
      <div className="relative mt-4 overflow-x-auto" role="region" aria-label={caption} tabIndex={0}>
        <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-rule">
              <th scope="col" className="py-3 pr-3">Herramienta</th>
              <th scope="col" className="py-3 pr-3">Plan gratuito</th>
              <th scope="col" className="py-3 pr-3">Plan de pago más barato</th>
              <th scope="col" className="py-3 pr-3">Derechos y uso comercial</th>
              <th scope="col" className="py-3 pr-3">Entrenamiento con tus datos</th>
              <th scope="col" className="py-3">Fecha de los datos</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ slug, tool, profile, preset }) => {
              const paid = profile && firstPaid(profile.plans);
              const profileDate = profile && (profile.corrected?.date ?? profile.checked);
              return (
                <tr key={slug} className="border-b border-rule align-top">
                  <th scope="row" className="py-3 pr-3 font-semibold"><Link className="text-link" href={`/herramienta/${slug}`}>{tool?.name ?? slug}</Link></th>
                  <td className="py-3 pr-3 text-secondary">{profile?.free[0] ?? pending}</td>
                  <td className="py-3 pr-3 text-secondary">
                    {preset ? <>{preset.plan}: {money(preset.monthly, preset.currency)} al mes<PlanFlags plan={preset} serverDay={serverDay} /></>
                      : paid ? <>{/API/.test(paid.name) ? "Solo consta precio de API. " : ""}{paid.name}: {paid.usd !== undefined ? `${paid.usd} USD` : `${paid.eur} €`}{paid.period ? ` ${paid.period}` : ""}</>
                      : "No consta"}
                    {!preset && profile?.notRechecked && <span className="mt-1 block text-xs"><strong className="text-ink">Sin revalidar:</strong> {profile.notRechecked.reason}.</span>}
                  </td>
                  <td className="py-3 pr-3 text-secondary">{profile?.commercial[0] ?? pending}</td>
                  <td className="py-3 pr-3 text-secondary">{profile?.privacy[0] ?? pending}</td>
                  <td className="py-3 text-secondary">
                    {preset && <span className="block">Precio: <time dateTime={preset.checked}>{formatEditorialDate(preset.checked)}</time>, <a className="text-link" href={preset.source} rel="noopener">fuente<span className="sr-only"> del precio de {tool?.name}</span></a></span>}
                    {profile && profileDate && <span className="block">Ficha: <time dateTime={profileDate}>{formatEditorialDate(profileDate)}</time>, <a className="text-link" href={profile.sources[0].href} rel="noopener">fuente<span className="sr-only"> oficial de {tool?.name}</span></a></span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-secondary">Los precios en dólares no incluyen impuestos ni conversión. Para sumar suscripciones usa la <Link className="text-link" href="/recursos/calculadora-suscripciones-ia">calculadora</Link>; para otras combinaciones, el <Link className="text-link" href="/recursos/comparador-herramientas-ia">comparador</Link>.</p>
    </section>
  );
}

export function TaskPracticeSection({ guide }: { guide: TaskGuide }) {
  return (
    <section aria-labelledby="prueba-propia" className="mt-10 rounded-2xl border border-rule bg-surface p-5 sm:p-7">
      <h2 id="prueba-propia" className="text-2xl font-semibold">{guide.practice.title}</h2>
      <p className="mt-2 text-secondary">Un método para comparar con tu propio material. AIAtlas no publica resultados porque no ha hecho esta prueba con cuentas propias.</p>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-secondary">{guide.practice.steps.map((step) => <li key={step}>{step}</li>)}</ol>
      <p className="mt-4 text-ink">{guide.practice.observe}</p>
      <h3 className="mt-5 font-semibold">Antes de pagar</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-secondary">{guide.beforePaying.map((item) => <li key={item}>{item}</li>)}</ul>
      <p className="mt-4 text-sm text-secondary">Tabla y prueba añadidas el <time dateTime={taskGuidesUpdated}>{formatEditorialDate(taskGuidesUpdated)}</time>.</p>
    </section>
  );
}
