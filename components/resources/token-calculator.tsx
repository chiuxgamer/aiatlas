"use client";

import { useState, type FormEvent } from "react";
import { tokenRates } from "@/data/token-rates";
import { tokenCost, type TokenRates, type Workload } from "@/lib/token-cost";
import { useHydrated } from "./use-hydrated";

const money = new Intl.NumberFormat("es-ES", { style: "currency", currency: "USD", maximumFractionDigits: 8 });

function costLabel(value: number) {
  return value > 0 && value < 0.00000001 ? "< 0,00000001 US$" : money.format(value);
}

function NumberField({ name, label, value, max, decimal }: {
  name: string; label: string; value: number; max: number; decimal?: boolean;
}) {
  return (
    <label className="grid content-start gap-2 text-sm font-semibold">
      {label}
      <input name={name} defaultValue={value} type="number" min={0} max={max} step={decimal ? "any" : "1"} required className="field font-normal" />
    </label>
  );
}

function RatesField({ id, label, defaultModel }: { id: string; label: string; defaultModel: string }) {
  const [model, setModel] = useState(defaultModel);
  return (
    <fieldset className="min-w-0 border border-rule bg-surface p-4">
      <legend className="px-2 font-semibold">{label}</legend>
      <label className="grid gap-2 text-sm font-semibold">
        Modelo o tarifa
        <select name={id} className="field font-normal" value={model} onChange={(event) => setModel(event.target.value)}>
          {tokenRates.map((rate) => <option key={rate.id} value={rate.id}>{rate.title}</option>)}
          <option value="custom">Tarifa personalizada (USD)</option>
        </select>
      </label>
      {model === "custom" && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <NumberField name={id + "-input"} label={`Entrada ${label} · USD / millón`} value={1} max={100_000} decimal />
          <NumberField name={id + "-output"} label={`Salida ${label} · USD / millón`} value={5} max={100_000} decimal />
        </div>
      )}
    </fieldset>
  );
}

function readRates(form: FormData, id: string): { name: string; rates: TokenRates } {
  const preset = tokenRates.find((entry) => entry.id === form.get(id));
  if (preset) return { name: preset.title, rates: preset.rates };
  return { name: `Tarifa personalizada ${id.toUpperCase()}`, rates: { input: Number(form.get(id + "-input")), output: Number(form.get(id + "-output")) } };
}

export function TokenCalculator() {
  const [result, setResult] = useState<{ workload: Workload; models: { name: string; rates: TokenRates }[] } | null>(null);
  const hydrated = useHydrated();

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const workload = {
      inputTokens: Number(form.get("input")),
      outputTokens: Number(form.get("output")),
      requests: Number(form.get("requests")),
    };
    setResult({ workload, models: [readRates(form, "a"), readRates(form, "b")] });
  }

  return (
    <>
      <noscript><p className="mb-4 text-secondary">Activa JavaScript para calcular el coste en este navegador.</p></noscript>
      <form onSubmit={calculate} onChange={() => setResult(null)}>
        <fieldset disabled={!hydrated} className="grid min-w-0 gap-5">
          <legend className="sr-only">Carga de trabajo y tarifas</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            <NumberField name="input" label="Tokens de entrada por solicitud" value={2000} max={100_000_000} />
            <NumberField name="output" label="Tokens de salida por solicitud" value={300} max={100_000_000} />
            <NumberField name="requests" label="Solicitudes al mes" value={10000} max={100_000_000} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <RatesField id="a" label="Tarifa A" defaultModel="terra" />
            <RatesField id="b" label="Tarifa B" defaultModel="sonnet" />
          </div>
          <div><button className="primary-button" type="submit">Calcular costes</button></div>
        </fieldset>
      </form>
      <div role="status" className={result ? "mt-6" : "sr-only"}>
        {result && (
          <>
            <h2 className="font-display text-2xl font-semibold">Coste estimado en USD</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {result.models.map(({ name, rates }, index) => {
                const cost = tokenCost(result.workload, rates);
                return (
                  <section key={index} className="border border-rule bg-surface p-4">
                    <h3 className="font-semibold">{name}</h3>
                    <dl className="mt-3 space-y-2 text-sm">
                      <div><dt>Por solicitud</dt><dd className="font-semibold">{costLabel(cost.perRequest)}</dd></div>
                      <div><dt>Por mes</dt><dd className="font-display text-2xl font-semibold">{costLabel(cost.perMonth)}</dd></div>
                    </dl>
                  </section>
                );
              })}
            </div>
          </>
        )}
      </div>
    </>
  );
}
