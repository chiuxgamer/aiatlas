"use client";

import { useState } from "react";
import { audioRows, imageRows, textRows } from "@/data/batch-rates";
import { formatEditorialDate } from "@/data/editorial";
import { fx, usdToEur } from "@/data/fx";
import { audioCost, imageCost, textCost } from "@/lib/batch-cost";
import { useHydrated } from "./use-hydrated";

type Kind = "audio" | "text" | "image";
const kinds: Record<Kind, string> = { audio: "Transcribir audio", text: "Procesar textos", image: "Generar imágenes" };
const money = (value: number, currency: "USD" | "EUR") => new Intl.NumberFormat("es-ES", { style: "currency", currency }).format(currency === "EUR" ? usdToEur(value) : value);

const fields: Record<Kind, [string, string, number, number][]> = {
  audio: [["hours", "Horas de audio por lote", 100, 1e6]],
  text: [["items", "Documentos por lote", 1000, 1e7], ["inputTokens", "Tokens de entrada por documento", 10000, 2e6], ["outputTokens", "Tokens de salida por documento", 500, 2e6]],
  image: [["images", "Imágenes por lote", 500, 1e7], ["megapixels", "Megapíxeles por imagen", 1, 100]],
};
const shared: [string, string, number, number][] = [["retryPct", "Repeticiones por fallo (%)", 0, 100], ["runs", "Lotes al mes", 1, 1000]];

export function BatchSimulator() {
  const hydrated = useHydrated();
  const [kind, setKind] = useState<Kind>("audio");
  const [currency, setCurrency] = useState<"USD" | "EUR">("EUR");
  const [batch, setBatch] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const all = [...fields[kind], ...shared];
  const number = (key: string) => {
    const [, , fallback, max] = all.find(([name]) => name === key)!;
    const raw = values[`${kind}.${key}`];
    const value = raw === undefined ? fallback : raw === "" ? 0 : Number(raw);
    return Number.isFinite(value) ? Math.min(Math.max(value, 0), max) : 0;
  };
  const runs = number("runs");
  const rows = (
    kind === "audio" ? audioRows.map((row) => ({ ...row, usd: audioCost({ hours: number("hours"), retryPct: number("retryPct") }, row.rate) as number | null }))
    : kind === "text" ? textRows.map((row) => ({ ...row, usd: textCost({ items: number("items"), inputTokens: number("inputTokens"), outputTokens: number("outputTokens"), retryPct: number("retryPct") }, row.rate, batch ? row.rate.batch : 0) as number | null }))
    : imageRows.map((row) => ({ ...row, usd: imageCost({ images: number("images"), megapixels: number("megapixels"), retryPct: number("retryPct") }, row.rate) }))
  ).sort((a, b) => (a.usd ?? Infinity) - (b.usd ?? Infinity));
  return (
    <div>
      <fieldset disabled={!hydrated} className="min-w-0">
        <legend className="sr-only">Trabajo que quieres calcular</legend>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <label className="grid content-start gap-2 text-sm font-semibold">Tipo de trabajo
            <select className="field font-normal" value={kind} onChange={(event) => setKind(event.target.value as Kind)}>{Object.entries(kinds).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select>
          </label>
          {all.map(([key, label, fallback, max]) => (
            <label key={`${kind}.${key}`} className="grid content-start gap-2 text-sm font-semibold">{label}
              <input type="number" inputMode="decimal" min={0} max={max} step="any" className="field font-normal" value={values[`${kind}.${key}`] ?? fallback} onChange={(event) => setValues({ ...values, [`${kind}.${key}`]: event.target.value })} />
            </label>
          ))}
          <label className="grid content-start gap-2 text-sm font-semibold">Moneda
            <select className="field font-normal" value={currency} onChange={(event) => setCurrency(event.target.value as "USD" | "EUR")}><option value="EUR">Euros (orientativo)</option><option value="USD">Dólares</option></select>
          </label>
        </div>
        {kind === "text" && <label className="mt-3 flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={batch} onChange={(event) => setBatch(event.target.checked)} /> Usar el modo por lotes donde hay descuento comprobado (respuesta diferida)</label>}
      </fieldset>
      <table role="table" className="ledger mt-5">
        <caption className="sr-only">Coste del lote y del mes por proveedor</caption>
        <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Opción</th><th role="columnheader" scope="col">Por lote</th><th role="columnheader" scope="col">Al mes</th><th role="columnheader" scope="col">Tarifa leída</th></tr></thead>
        <tbody role="rowgroup">
          {rows.map((row) => (
            <tr role="row" key={row.id}>
              <th role="rowheader" scope="row">{row.label}{"note" in row && row.note && <span className="ledger-meta">{row.note}</span>}</th>
              <td role="cell" data-label="Por lote">{row.usd === null ? "La tarifa publicada no cubre ese tamaño" : <strong>{money(row.usd, currency)}</strong>}</td>
              <td role="cell" data-label="Al mes">{row.usd === null ? "—" : money(row.usd * runs, currency)}</td>
              <td role="cell" data-label="Tarifa leída"><a className="text-link" href={row.source} rel="noopener">Fuente</a><span className="ledger-meta"><time dateTime={row.date}>{formatEditorialDate(row.date)}</time></span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p role="status" className="sr-only">{rows[0]?.usd !== null && rows[0] ? `La opción más barata es ${rows[0].label}: ${money(rows[0].usd!, currency)} por lote.` : "Sin resultado."}</p>
      <p className="mt-3 text-sm leading-6 text-secondary">Precios en USD sin impuestos ni comisiones. {currency === "EUR" && <>Euros con el tipo del BCE del {formatEditorialDate(fx.date)} ({fx.usdPerEur} USD por euro). </>}Menor coste no significa mejor resultado: no comparamos calidad, velocidad ni límites de cuenta.</p>
    </div>
  );
}
