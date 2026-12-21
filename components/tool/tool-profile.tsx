import Link from "next/link";
import { formatEditorialDate } from "@/data/editorial";
import { usdToEur, fx } from "@/data/fx";
import type { ToolProfile } from "@/data/tool-profiles";
import { getToolBySlug } from "@/lib/tools";

const usd = new Intl.NumberFormat("es-ES", { style: "currency", currency: "USD" });
const eur = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

function List({ items }: { items: string[] }) {
  return <ul className="mt-2 list-disc space-y-1.5 pl-5 text-secondary">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function ToolProfileSection({ profile, name }: { profile: ToolProfile; name: string }) {
  const hasUsd = profile.plans.some((plan) => plan.usd !== undefined && plan.usd > 0);
  return (
    <div className="space-y-9">
      <section aria-labelledby="que-hace">
        <h2 id="que-hace" className="text-2xl font-semibold">Qué hace {name}</h2>
        <p className="mt-3 leading-7 text-secondary">{profile.does}</p>
        <p className="mt-4 rounded-lg border border-rule bg-surface p-3 text-sm text-secondary">
          <strong className="text-ink">Tipo de análisis: documental.</strong> {profile.supplied?.all ? "Ninguna página oficial se ha podido leer." : <>Información leída en páginas oficiales el {formatEditorialDate(profile.checked)}{profile.supplied ? ", salvo lo marcado como aportado" : ""}.</>}{profile.supplied && <> <strong className="text-ink">Datos aportados el <time dateTime={profile.supplied.date}>{formatEditorialDate(profile.supplied.date)}</time> y no comprobados:</strong> {profile.supplied.note}</>}{" "}
          AIAtlas no ha probado {name} con una cuenta propia. «No consta» significa que la página leída no lo indica, no que no exista.
          {profile.corrected && <> <strong className="text-ink">Corregido el <time dateTime={profile.corrected.date}>{formatEditorialDate(profile.corrected.date)}</time>:</strong> {profile.corrected.scope}.</>}
          {profile.notRechecked && <> <strong className="text-ink">Precios sin revalidar:</strong> se intentó comprobarlos el <time dateTime={profile.notRechecked.date}>{formatEditorialDate(profile.notRechecked.date)}</time>, pero {profile.notRechecked.reason}. Confirma el importe en la web oficial antes de pagar.</>}
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2" aria-label="Para quién es y para quién no">
        <div className="rounded-xl border border-rule p-5">
          <h2 className="text-xl font-semibold">Para quién está indicada</h2>
          <List items={profile.forWho} />
        </div>
        <div className="rounded-xl border border-rule p-5">
          <h2 className="text-xl font-semibold">Para quién no</h2>
          <List items={profile.notFor} />
        </div>
      </section>

      <section aria-labelledby="casos">
        <h2 id="casos" className="text-2xl font-semibold">Casos de uso concretos</h2>
        <List items={profile.useCases} />
      </section>

      {profile.specifics && profile.specifics.length > 0 && (
        <section aria-labelledby="criterios">
          <h2 id="criterios" className="text-2xl font-semibold">Criterios propios de {profile.kind ? profile.kind.toLowerCase() : "esta categoría"}</h2>
          <p className="mt-2 text-sm text-secondary">Los puntos que más pesan al elegir una herramienta de este tipo, {profile.supplied ? "con lo que dicen las fuentes indicadas; las marcadas como aportadas no se han comprobado." : "con lo que dicen sus páginas oficiales."}</p>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            {profile.specifics.map((item) => (
              <div key={item.label} className="rounded-xl border border-rule p-4">
                <dt className="text-sm font-semibold text-ink">{item.label}</dt>
                <dd className="mt-1 text-sm leading-6 text-secondary">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {profile.plans.length > 0 && (
        <section aria-labelledby="precios">
          <h2 id="precios" className="text-2xl font-semibold">{profile.supplied ? "Precios (fuente aportada, sin comprobar)" : "Precios oficiales"}</h2>
          <div className="mt-3 overflow-x-auto" role="region" aria-label={`Precios de ${name}`} tabIndex={0}>
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead><tr className="border-b border-rule"><th scope="col" className="py-2 pr-3">Plan</th><th scope="col" className="py-2 pr-3">{profile.supplied ? "Precio aportado" : "Precio oficial"}</th>{hasUsd && <th scope="col" className="py-2">Equivalente orientativo en euros</th>}</tr></thead>
              <tbody>
                {profile.plans.map((plan) => (
                  <tr key={plan.name} className="border-b border-rule align-top">
                    <th scope="row" className="py-2 pr-3 font-semibold">{plan.name}</th>
                    <td className="py-2 pr-3 text-secondary">
                      {plan.usd !== undefined ? (plan.usd === 0 ? "Gratis" : `${usd.format(plan.usd)}`) : plan.eur !== undefined ? eur.format(plan.eur) : "No consta"}
                      {plan.period && plan.usd !== 0 ? ` ${plan.period}` : ""}
                      {plan.note ? `. ${plan.note}` : ""}
                    </td>
                    {hasUsd && <td className="py-2 text-secondary">{plan.usd && plan.usd > 0 ? `≈ ${eur.format(usdToEur(plan.usd))}, sin impuestos` : "—"}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-secondary">{profile.priceNote}</p>
          {hasUsd && <p className="mt-2 text-sm text-secondary">
            Conversión orientativa con el tipo de referencia del Banco Central Europeo del {formatEditorialDate(fx.date)} ({fx.usdPerEur} USD por euro), <a className="text-link" href={fx.source} rel="noopener">fuente</a>.
            No incluye IVA ni comisiones del banco o del proveedor: el importe que pagues lo fija el proveedor.
          </p>}
          <p className="mt-2 text-sm"><Link className="text-link" href="/recursos/calculadora-suscripciones-ia">Calcular el coste anual junto a otras herramientas</Link></p>
        </section>
      )}

      <section className="grid gap-5 md:grid-cols-2" aria-label="Límites por plan">
        <div className="rounded-xl border border-rule p-5">
          <h2 className="text-xl font-semibold">Límites del plan gratuito</h2>
          <List items={profile.free} />
        </div>
        <div className="rounded-xl border border-rule p-5">
          <h2 className="text-xl font-semibold">Límites de los planes de pago</h2>
          <List items={profile.paid} />
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2" aria-label="Español y plataformas">
        <div>
          <h2 className="text-xl font-semibold">Disponibilidad en español</h2>
          <p className="mt-2 text-secondary">{profile.spanish}</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold">Plataformas compatibles</h2>
          <p className="mt-2 text-secondary">{profile.platforms}</p>
        </div>
      </section>

      <section aria-labelledby="privacidad">
        <h2 id="privacidad" className="text-2xl font-semibold">Privacidad y tratamiento de datos</h2>
        <List items={profile.privacy} />
      </section>

      <section aria-labelledby="comercial">
        <h2 id="comercial" className="text-2xl font-semibold">Condiciones de uso comercial</h2>
        <List items={profile.commercial} />
      </section>

      <section className="grid gap-5 md:grid-cols-2" aria-label="Ventajas y limitaciones documentadas">
        <div className="rounded-xl border border-rule p-5">
          <h2 className="text-xl font-semibold">{profile.supplied?.all ? "Ventajas según lo aportado" : "Ventajas documentadas"}</h2>
          <List items={profile.strengths} />
        </div>
        <div className="rounded-xl border border-rule p-5">
          <h2 className="text-xl font-semibold">{profile.supplied?.all ? "Limitaciones según lo aportado" : "Limitaciones documentadas"}</h2>
          <List items={profile.limits} />
        </div>
      </section>

      <section aria-labelledby="alternativas">
        <h2 id="alternativas" className="text-2xl font-semibold">Alternativas relevantes</h2>
        <ul className="mt-3 space-y-2 text-secondary">
          {profile.alternatives.map(({ slug, why }) => {
            const tool = getToolBySlug(slug);
            return <li key={slug}>{tool ? <Link className="text-link font-semibold" href={`/herramienta/${slug}`}>{tool.name}</Link> : slug}: {why.replace(/\.$/, "")}.</li>;
          })}
        </ul>
      </section>

      <section aria-labelledby="conclusion" className="rounded-2xl border border-rule bg-surface p-5 sm:p-7">
        <h2 id="conclusion" className="text-2xl font-semibold">Conclusión útil para decidir</h2>
        <p className="mt-3 leading-7 text-ink">{profile.verdict}</p>
        {profile.pending.length > 0 && (
          <>
            <h3 className="mt-5 font-semibold">Qué no hemos podido verificar</h3>
            <List items={profile.pending} />
          </>
        )}
      </section>

      <section aria-labelledby="fuentes" className="text-sm text-secondary">
        <h2 id="fuentes" className="text-lg font-semibold text-ink">{profile.supplied ? "Fuentes oficiales y su estado de lectura" : "Fuentes oficiales y fecha de verificación"}</h2>
        <p className="mt-2">{profile.supplied?.all ? <>Revisado el <time dateTime={profile.checked}>{formatEditorialDate(profile.checked)}</time> sin poder leer las fuentes</> : <>Verificado el <time dateTime={profile.checked}>{formatEditorialDate(profile.checked)}</time>{profile.supplied ? " (solo las fuentes sin marca de aportada)" : ""}</>}. Los precios y las condiciones cambian: comprueba el importe final en la web del proveedor antes de contratar.</p>
        <ul className="mt-2 space-y-1">
          {profile.sources.map((source) => <li key={source.href}><a className="text-link" href={source.href} rel="noopener">{source.title}</a>{source.supplied && " — aportada; AIAtlas no la ha podido leer"}</li>)}
        </ul>
        <p className="mt-2">Si detectas un dato desactualizado, consulta cómo <Link className="text-link" href="/politica-editorial#correcciones">corregimos errores</Link>.</p>
      </section>
    </div>
  );
}
