"use client";

import { useState } from "react";
import type { BatchRow } from "@/data/batch-rates";
import { formatEditorialDate } from "@/data/editorial";
import { estimate, limits, parseField, type BatchInput, type Kind } from "@/lib/batch-cost";
import { useHydrated } from "./use-hydrated";

type Key = keyof Omit<BatchInput, "batch">;
type Scenario = { id: string; label: string; kind: Kind; input: BatchInput };
const kinds: Record<Kind, string> = { audio: "Transcribir audio grabado", text: "Procesar textos con un modelo", image: "Generar imágenes" };
const fields: Record<Kind, [Key, string][]> = {
  audio: [["hours", "Horas de grabación por lote"], ["channels", "Canales por archivo (estéreo = 2)"]],
  text: [["items", "Documentos por lote"], ["inputTokens", "Tokens de entrada por documento"], ["outputTokens", "Tokens de salida por documento"]],
  image: [["images", "Imágenes por lote"], ["width", "Ancho en píxeles"], ["height", "Alto en píxeles"]],
};
const shared: [Key, string][] = [["retryPct", "Repeticiones por fallo o descarte (%)"], ["runs", "Lotes al mes"], ["taxPct", "Impuesto que quieres sumar (%)"]];

export function BatchSimulator({ rows, scenarios, usdPerEur }: { rows: BatchRow[]; scenarios: Scenario[]; usdPerEur: number }) {
  const hydrated = useHydrated();
  const [kind, setKind] = useState<Kind>("audio");
  const [currency, setCurrency] = useState<"EUR" | "USD">("EUR");
  const [batch, setBatch] = useState(false);
  const [typed, setTyped] = useState<Partial<Record<Key, string>>>({});
  const all = [...fields[kind], ...shared];
  const parsed = Object.fromEntries(([...fields.audio, ...fields.text, ...fields.image, ...shared]).map(([key]) => [key, parseField(key, typed[key])])) as Record<Key, ReturnType<typeof parseField>>;
  const input = { ...Object.fromEntries(Object.entries(parsed).map(([key, result]) => [key, result.value ?? limits[key as Key][2]])), batch } as BatchInput;
  // Solo cuentan los campos visibles: con un error en cualquiera no hay resultados.
  const invalid = all.filter(([key]) => parsed[key].error !== undefined);

  const money = (usd: number) => {
    const value = currency === "EUR" ? usd / usdPerEur : usd;
    const format = new Intl.NumberFormat("es-ES", { style: "currency", currency });
    return value > 0 && value < 0.005 ? `menos de ${format.format(0.01)}` : format.format(value);
  };
  const range = (low: number, high: number) => (low === high ? money(low) : `${money(low)} a ${money(high)}`);
  const results = (invalid.length ? [] : rows.filter((row) => row.kind === kind)).map((row) => ({ row, result: estimate(row.pricing, input) }))
    .sort((a, b) => ("excluded" in a.result ? Infinity : a.result.low) - ("excluded" in b.result ? Infinity : b.result.low));
  const best = results.find(({ result }) => !("excluded" in result));
  const summary = invalid.length ? `Corrige ${invalid.length === 1 ? "el campo marcado" : "los campos marcados"} para ver el cálculo: ${invalid.map(([, label]) => label).join(", ")}.` : best && !("excluded" in best.result) ? `La opción más barata es ${best.row.label}: ${range(best.result.low, best.result.high)} por lote, sin impuestos.` : "Ninguna tarifa cubre estos datos.";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Cargar un escenario">
        <span className="text-sm font-semibold">Escenarios:</span>
        {scenarios.map((scenario) => (
          <button key={scenario.id} type="button" disabled={!hydrated} className="min-h-11 rounded-lg border border-rule bg-surface px-3 text-sm font-semibold text-accent"
            onClick={() => { setKind(scenario.kind); setBatch(scenario.input.batch); setTyped({}); }}>{scenario.label}</button>
        ))}
      </div>
      <fieldset disabled={!hydrated} className="mt-4 min-w-0">
        <legend className="sr-only">Trabajo que quieres calcular</legend>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <label className="grid content-start gap-2 text-sm font-semibold">Tipo de trabajo
            <select className="field font-normal" value={kind} onChange={(event) => setKind(event.target.value as Kind)}>{Object.entries(kinds).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select>
          </label>
          {all.map(([key, label]) => (
            <label key={key} className="grid content-start gap-2 text-sm font-semibold">{label}
              <input type="text" inputMode="decimal" autoComplete="off" className="field font-normal" aria-invalid={parsed[key].error ? true : undefined} aria-describedby={parsed[key].error ? `error-${key}` : undefined}
                value={typed[key] ?? String(parsed[key].value)} onChange={(event) => setTyped({ ...typed, [key]: event.target.value })} />
              {parsed[key].error && <span id={`error-${key}`} className="text-xs font-normal text-ink">Error: {parsed[key].error}</span>}
            </label>
          ))}
          <label className="grid content-start gap-2 text-sm font-semibold">Moneda
            <select className="field font-normal" value={currency} onChange={(event) => setCurrency(event.target.value as "EUR" | "USD")}><option value="EUR">Euros (conversión orientativa)</option><option value="USD">Dólares (como se publica)</option></select>
          </label>
        </div>
        {kind === "text" && <label className="mt-3 flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={batch} onChange={(event) => setBatch(event.target.checked)} /> Usar el modo por lotes donde hay descuento comprobado (respuesta diferida)</label>}
      </fieldset>
      <p role="status" aria-live="polite" className="mt-5 border-l-2 border-accent pl-3 text-ink">{summary}</p>
      {invalid.length === 0 && <table role="table" className="ledger mt-4">
        <caption className="sr-only">Coste del lote y del mes por proveedor, con su fórmula</caption>
        <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Opción y unidad</th><th role="columnheader" scope="col">Por lote</th><th role="columnheader" scope="col">Al mes</th><th role="columnheader" scope="col">Cómo se calcula</th></tr></thead>
        <tbody role="rowgroup">
          {results.map(({ row, result }) => (
            <tr role="row" key={row.id}>
              <th role="rowheader" scope="row">{row.label}<span className="ledger-meta">Se cobra por {row.unit}</span></th>
              {"excluded" in result ? (
                <><td role="cell" data-label="Por lote">No entra en la estimación<span className="ledger-meta">{result.excluded}.</span></td><td role="cell" data-label="Al mes">—</td></>
              ) : (
                <><td role="cell" data-label="Por lote"><strong>{range(result.low, result.high)}</strong>{input.taxPct > 0 && <span className="ledger-meta">Con tu {input.taxPct} %: {range(result.low * (1 + input.taxPct / 100), result.high * (1 + input.taxPct / 100))}</span>}</td><td role="cell" data-label="Al mes">{range(result.low * input.runs, result.high * input.runs)}<span className="ledger-meta">sin impuestos</span></td></>
              )}
              <td role="cell" data-label="Cálculo">{!("excluded" in result) && <span className="block">{result.formula}</span>}<span className="ledger-meta">{row.rule} <a className="text-link" href={row.source} rel="noopener">Fuente oficial</a>, <time dateTime={row.date}>{formatEditorialDate(row.date)}</time>.</span></td>
            </tr>
          ))}
        </tbody>
      </table>}
    </div>
  );
}
