"use client";

import { useState } from "react";
import { planPresets, pricesRechecked, type Currency } from "@/data/subscription-plans";
import { formatEditorialDate } from "@/data/editorial";
import { totalsByCurrency } from "@/lib/subscriptions";
import { trackEvent } from "@/lib/track";
import { fx, usdToEur } from "@/data/fx";
import { priceBaselineDate, priceChanges } from "@/data/price-history";
import { PlanFlags } from "@/components/resources/plan-flags";

type Row = { key: number; name: string; monthly: string; currency: Currency };
const fmt = (value: number, currency: Currency) => new Intl.NumberFormat("es-ES", { style: "currency", currency }).format(value);
let counter = 0;

export function SubscriptionCalculator({ serverDay }: { serverDay: string }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [preset, setPreset] = useState(planPresets[0].id);
  const subs = rows.map(({ name, monthly, currency }) => ({ name, monthly: Number(monthly), currency }));
  const totals = totalsByCurrency(subs);
  const used = rows.map((row) => planPresets.find(({ id }) => id === row.name)).filter(Boolean);

  function addPreset() {
    const plan = planPresets.find(({ id }) => id === preset);
    if (plan) trackEvent("add_plan", { tool: plan.slug });
    if (plan) setRows((current) => [...current, { key: ++counter, name: `${plan.tool} · ${plan.plan}`, monthly: String(plan.monthly), currency: plan.currency }]);
  }
  const update = (key: number, patch: Partial<Row>) => setRows((current) => current.map((row) => (row.key === key ? { ...row, ...patch } : row)));

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="grid gap-3 border border-rule bg-surface p-4 grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <label className="grid min-w-0 gap-2 text-sm font-semibold">
          Añadir un plan con precio publicado
          <select className="field font-normal" value={preset} onChange={(event) => setPreset(event.target.value)}>
            {planPresets.map((plan) => <option key={plan.id} value={plan.id}>{plan.tool} · {plan.plan} · {fmt(plan.monthly, plan.currency)}/mes</option>)}
          </select>
        </label>
        <button type="button" className="primary-button" onClick={addPreset}>Añadir plan</button>
        <button type="button" className="text-link min-h-10 justify-self-start font-semibold sm:col-span-2" onClick={() => setRows((current) => [...current, { key: ++counter, name: "", monthly: "", currency: "EUR" }])}>
          Añadir otra suscripción con mi precio
        </button>
      </div>

      {rows.length === 0 ? (
        <p className="border border-rule bg-surface p-5 text-secondary">Añade tus suscripciones para calcular el coste mensual y anual.</p>
      ) : (
        <ul className="grid gap-3">
          {rows.map((row, index) => (
            <li key={row.key} className="grid gap-3 border border-rule bg-surface p-4 sm:grid-cols-[1fr_9rem_6rem_auto] sm:items-end">
              <label className="grid gap-1 text-sm font-semibold">Servicio {index + 1}
                <input className="field font-normal" value={row.name} onChange={(event) => update(row.key, { name: event.target.value })} placeholder="Nombre del servicio" />
              </label>
              <label className="grid gap-1 text-sm font-semibold">Precio al mes
                <input className="field font-normal" type="number" min={0} step="0.01" inputMode="decimal" value={row.monthly} onChange={(event) => update(row.key, { monthly: event.target.value })} />
              </label>
              <label className="grid gap-1 text-sm font-semibold">Moneda
                <select className="field font-normal" value={row.currency} onChange={(event) => update(row.key, { currency: event.target.value as Currency })}>
                  <option value="EUR">EUR</option><option value="USD">USD</option>
                </select>
              </label>
              <button type="button" className="text-link min-h-11 font-semibold" onClick={() => setRows((current) => current.filter(({ key }) => key !== row.key))}>Quitar</button>
            </li>
          ))}
        </ul>
      )}

      <div role="status" aria-live="polite">
        {totals.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {totals.map(({ currency, monthly, yearly }) => (
              <section key={currency} className="border border-rule bg-surface p-4">
                <h2 className="font-semibold">Total en {currency}</h2>
                <dl className="mt-3 space-y-2 text-sm">
                  <div><dt>Al mes</dt><dd className="font-display text-2xl font-semibold">{fmt(monthly, currency)}</dd></div>
                  <div><dt>Al año (12 meses)</dt><dd className="font-display text-2xl font-semibold">{fmt(yearly, currency)}</dd></div>
                  {currency === "USD" && (
                    <div className="border-t border-rule pt-2 text-secondary">
                      <dt>Orientativo en euros, sin impuestos</dt>
                      <dd>≈ {fmt(usdToEur(monthly), "EUR")} al mes · ≈ {fmt(usdToEur(yearly), "EUR")} al año</dd>
                    </div>
                  )}
                </dl>
              </section>
            ))}
          </div>
        )}
      </div>

      {used.length > 0 && (
        <p className="text-sm text-secondary">Los importes precargados proceden de las fuentes de la tabla inferior. Compáralos con el precio final de tu cuenta, que depende del país, los impuestos y las promociones.</p>
      )}
      <section>
        <h2 className="font-display text-2xl font-semibold">Precios publicados y fuentes</h2>
        <p className="mt-2 text-sm text-secondary">
          El importe oficial se muestra siempre en su moneda. El equivalente en euros de los importes en dólares es solo una referencia: usa el tipo del Banco Central Europeo del {formatEditorialDate(fx.date)} ({fx.usdPerEur} USD por euro) y no incluye IVA ni comisiones.
          Los precios con facturación anual o promociones se indican en la columna de condiciones; las promociones temporales y las tarifas que no se pudieron revalidar el {formatEditorialDate(pricesRechecked)} llevan un aviso propio.
        </p>
        <p className="mt-2 text-sm text-secondary">
          Seguimiento de precios: AIAtlas registra los cambios desde el {formatEditorialDate(priceBaselineDate)}, sin histórico anterior. {priceChanges.length === 0 ? "Hasta ahora no se ha registrado ningún cambio." : `${priceChanges.length} cambios registrados.`}
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead><tr className="border-b border-rule"><th className="py-2 pr-3">Plan</th><th className="py-2 pr-3">Precio</th><th className="py-2 pr-3">Condición</th><th className="py-2">Fuente</th></tr></thead>
            <tbody>
              {planPresets.map((plan) => (
                <tr key={plan.id} className="border-b border-rule align-top">
                  <td className="py-2 pr-3">{plan.tool} · {plan.plan}</td>
                  <td className="py-2 pr-3">{fmt(plan.monthly, plan.currency)}/mes{plan.currency === "USD" && <span className="block text-secondary">≈ {fmt(usdToEur(plan.monthly), "EUR")} sin impuestos</span>}</td>
                  <td className="py-2 pr-3 text-secondary">{plan.note}<PlanFlags plan={plan} serverDay={serverDay} /></td>
                  <td className="py-2"><a className="text-link" href={plan.source} rel="noopener">Oficial</a> · <time dateTime={plan.checked}>{formatEditorialDate(plan.checked)}</time></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
