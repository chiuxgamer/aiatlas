"use client";

import Link from "next/link";
import { useState } from "react";
import { formatEditorialDate } from "@/data/editorial";
import type { MatrixRow } from "@/lib/rights-matrix";

const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const options = (rows: MatrixRow[], key: "category" | "trainingLabel" | "outputLabel") => [...new Set(rows.map((row) => row[key]))].sort((a, b) => a.localeCompare(b, "es"));

// La tabla completa sale en el HTML del servidor; los filtros solo ocultan filas en el navegador.
export function RightsMatrix({ rows }: { rows: MatrixRow[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [training, setTraining] = useState("");
  const [output, setOutput] = useState("");
  const [pending, setPending] = useState(false);
  const shown = rows.filter((row) =>
    (!query || normalize(row.name).includes(normalize(query.trim()))) && (!category || row.category === category) &&
    (!training || row.trainingLabel === training) && (!output || row.outputLabel === output) && (!pending || row.unconfirmed.length > 0));
  const active = query || category || training || output || pending;
  const select = (label: string, value: string, set: (value: string) => void, values: string[]) => (
    <label className="block text-sm font-semibold">{label}
      <select className="field mt-1 font-normal" value={value} onChange={(event) => set(event.target.value)}>
        <option value="">Todo</option>
        {values.map((item) => <option key={item}>{item}</option>)}
      </select>
    </label>
  );
  return (
    <div>
      <div role="search" aria-label="Filtrar la tabla" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block text-sm font-semibold">Herramienta
          <input type="search" className="field mt-1 font-normal" placeholder="Nombre" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        {select("Categoría", category, setCategory, options(rows, "category"))}
        {select("Entrenamiento con tus datos", training, setTraining, options(rows, "trainingLabel"))}
        {select("Titularidad del resultado", output, setOutput, options(rows, "outputLabel"))}
      </div>
      <p className="mt-3 flex flex-wrap items-center gap-x-4 text-sm text-secondary">
        <span role="status">{shown.length} de {rows.length} herramientas</span>
        <label className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={pending} onChange={(event) => setPending(event.target.checked)} /> Solo con algo sin confirmar</label>
        {active && <button type="button" className="text-link min-h-9" onClick={() => { setQuery(""); setCategory(""); setTraining(""); setOutput(""); setPending(false); }}>Quitar filtros</button>}
      </p>
      <table role="table" className="ledger mt-2">
        <caption className="sr-only">Entrenamiento con datos y titularidad del resultado por herramienta</caption>
        <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Herramienta</th><th role="columnheader" scope="col">Entrenamiento con tus datos</th><th role="columnheader" scope="col">Titularidad del resultado</th></tr></thead>
        <tbody role="rowgroup">
          {shown.map((row) => (
            <tr role="row" key={row.slug}>
              <th role="rowheader" scope="row">
                <Link className="text-link" href={`/herramienta/${row.slug}`}>{row.name}</Link>
                <span className="ledger-meta">{row.category}. {row.supplied ? "Datos aportados, sin comprobar" : <>{row.sheet ? "Hoja" : "Ficha"} del <time dateTime={row.date}>{formatEditorialDate(row.date)}</time></>}{row.unconfirmed.length > 0 && <span className="block">Sin confirmar: {row.unconfirmed.join("; ")}.</span>}</span>
              </th>
              <td role="cell" data-label="Entrenamiento"><strong>{row.trainingLabel}</strong><span className="ledger-meta">{row.trainingEvidence}</span></td>
              <td role="cell" data-label="Titularidad"><strong>{row.outputLabel}</strong><span className="ledger-meta">{row.outputNote}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      {!shown.length && <p className="mt-4 text-secondary">Ninguna herramienta cumple esos filtros. Que falte una no significa que lo permita o lo prohíba: puede no tener ficha verificada.</p>}
    </div>
  );
}
