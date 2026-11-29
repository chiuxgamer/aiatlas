"use client";

import { useState } from "react";

const labels = ["Saldo disponible", "Créditos por intento", "Intentos previstos"] as const;
const format = new Intl.NumberFormat("es-ES");

export function CreditEstimate({ initial }: { initial: readonly [number, number, number] }) {
  const [values, setValues] = useState(initial.map(String));
  const [balance, cost, attempts] = values.map(Number);
  const valid = values.every((value, index) =>
    /^\d+$/.test(value) && +value <= 1_000_000 && (index === 0 || +value > 0),
  );

  return (
    <fieldset className="mt-5 rounded-xl border border-rule bg-surface p-4">
      <legend className="px-2 font-semibold">Presupuesto de créditos</legend>
      <div className="grid gap-3 sm:grid-cols-3">
        {labels.map((label, index) => (
          <label className="grid gap-1 text-sm font-medium" key={label}>
            {label}
            <input className="field" type="number" inputMode="numeric" min={index === 0 ? 0 : 1} max={1_000_000}
              value={values[index]} onChange={(event) => setValues(values.map((value, i) => i === index ? event.target.value : value))} />
          </label>
        ))}
      </div>
      <output className="mt-3 block text-sm text-secondary" aria-live="polite">
        {valid ? (
          <>Necesitas {format.format(cost * attempts)} créditos. Tu saldo permite {format.format(Math.floor(balance / cost))} intentos. {balance >= cost * attempts
            ? `Te sobran ${format.format(balance - cost * attempts)} créditos.`
            : `Te faltan ${format.format(cost * attempts - balance)} créditos.`}</>
        ) : "Introduce números enteros válidos. El coste y los intentos deben ser al menos uno."}
      </output>
    </fieldset>
  );
}
