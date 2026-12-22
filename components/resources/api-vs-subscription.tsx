"use client";

import { useState } from "react";
import { planPresets } from "@/data/subscription-plans";
import { tokenRates } from "@/data/token-rates";
import { fx, usdToEur } from "@/data/fx";
import { apiVsSubscription, readChatUse, type ChatUse } from "@/lib/api-vs-subscription";
import { useHydrated } from "./use-hydrated";

const usd = new Intl.NumberFormat("es-ES", { style: "currency", currency: "USD" });
const eur = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });
const count = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0 });

// Cada tarifa de API se compara con la suscripción de chat del mismo proveedor.
const pairs = [
  { rate: "terra", plan: "chatgpt-plus" },
  { rate: "sonnet", plan: "claude-pro" },
  { rate: "hydrogen", plan: "gemini-pro" },
].map(({ rate, plan }) => ({ rate: tokenRates.find((item) => item.id === rate)!, plan: planPresets.find((item) => item.id === plan)! }));

export function ApiVsSubscription() {
  const hydrated = useHydrated();
  const [pair, setPair] = useState(0);
  const [raw, setRaw] = useState<Record<keyof ChatUse, string>>({ messagesPerDay: "30", daysPerMonth: "22", inputTokens: "2000", outputTokens: "500" });
  const { rate, plan } = pairs[pair];
  const planUsd = plan.currency === "USD" ? plan.monthly : plan.monthly * fx.usdPerEur;
  const { use, errors } = readChatUse(raw);
  const result = use && apiVsSubscription(use, rate.rates, planUsd);
  const field = (key: keyof ChatUse, label: string) => (
    <label className="grid content-start gap-2 text-sm font-semibold">{label}
      <input type="text" inputMode="decimal" autoComplete="off" className="field font-normal" value={raw[key]} disabled={!hydrated}
        aria-invalid={errors[key] ? true : undefined} aria-describedby={errors[key] ? `error-${key}` : undefined}
        onChange={(event) => setRaw({ ...raw, [key]: event.target.value })} />
      {errors[key] && <span id={`error-${key}`} className="text-xs font-normal text-ink">Error: {errors[key]}</span>}
    </label>
  );
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="grid content-start gap-2 text-sm font-semibold">Comparar
          <select className="field font-normal" value={pair} disabled={!hydrated} onChange={(event) => setPair(Number(event.target.value))}>
            {pairs.map((item, index) => <option key={item.rate.id} value={index}>{item.rate.title} frente a {item.plan.plan}</option>)}
          </select>
        </label>
        {field("messagesPerDay", "Mensajes al día")}
        {field("daysPerMonth", "Días de uso al mes")}
        {field("inputTokens", "Tokens de entrada por mensaje, con el historial")}
        {field("outputTokens", "Tokens de respuesta por mensaje")}
      </div>
      {!result && <p role="alert" className="mt-5 border-l-2 border-accent pl-3 text-ink">Corrige los campos marcados para ver el cálculo. No mostramos resultados a medias.</p>}
      {result && <>
      <table role="table" className="ledger mt-5">
        <caption className="sr-only">Coste mensual por API y por suscripción</caption>
        <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Forma de pago</th><th role="columnheader" scope="col">Al mes</th><th role="columnheader" scope="col">Qué incluye la cifra</th></tr></thead>
        <tbody role="rowgroup">
          <tr role="row"><th role="rowheader" scope="row">API: {rate.title}</th><td role="cell" data-label="Al mes"><strong>{usd.format(result.apiPerMonth)}</strong><span className="ledger-meta">≈ {eur.format(usdToEur(result.apiPerMonth))}</span></td><td role="cell" data-label="Incluye">{count.format(result.requests)} mensajes a la tarifa base, sin caché, herramientas ni impuestos.</td></tr>
          <tr role="row"><th role="rowheader" scope="row">Suscripción: {plan.tool} {plan.plan}</th><td role="cell" data-label="Al mes"><strong>{plan.currency === "USD" ? usd.format(plan.monthly) : eur.format(plan.monthly)}</strong>{plan.currency === "USD" && <span className="ledger-meta">≈ {eur.format(usdToEur(plan.monthly))}</span>}</td><td role="cell" data-label="Incluye">La aplicación de chat con sus límites de uso, que no se miden en tokens.</td></tr>
        </tbody>
      </table>
      <p role="status" className="mt-4 text-ink">
        {result.breakEvenPerDay === null || result.requests === 0 ? "Con estos datos no hay consumo que comparar: indica mensajes, tokens y días de uso." : <>Con este uso, {result.cheaper === "api" ? "la API cuesta menos" : result.cheaper === "suscripcion" ? "la suscripción cuesta menos" : "cuestan lo mismo"}. Se igualan en unos <strong>{count.format(result.breakEvenPerDay)} mensajes al día</strong>.</>}
      </p>
      </>}
    </div>
  );
}
