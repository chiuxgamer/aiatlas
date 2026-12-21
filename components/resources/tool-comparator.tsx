"use client";

import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/track";
import type { ToolLite } from "@/lib/recommend";

export type CompareTool = ToolLite & { company?: string; platforms?: string; api?: string };

const rows: { label: string; render: (tool: CompareTool) => React.ReactNode }[] = [
  { label: "Categoría", render: (tool) => tool.category },
  { label: "Empresa", render: (tool) => tool.company ?? "No consta en la ficha" },
  { label: "Modelo de precio (catálogo)", render: (tool) => tool.pricing },
  { label: "Plan gratuito verificado", render: (tool) => tool.verifiedFree && tool.freeSource ? <>{tool.freeNote} <a className="text-link" href={tool.freeSource} rel="noopener">Fuente oficial</a></> : "Sin verificar todavía" },
  { label: "Precios oficiales publicados", render: (tool) => tool.priceLine ?? "Sin verificar todavía" },
  { label: "Español", render: (tool) => tool.spanish ?? "Sin verificar todavía" },
  { label: "Uso comercial", render: (tool) => tool.commercial ?? "Sin verificar todavía" },
  { label: "Privacidad", render: (tool) => tool.privacy ?? "Sin verificar todavía" },
  { label: "Plataformas", render: (tool) => tool.platforms ?? "No consta en la ficha" },
  { label: "API", render: (tool) => tool.api ?? "No consta en la ficha" },
  { label: "Indicada para", render: (tool) => tool.bestFor.join(", ") || "No consta en la ficha" },
  { label: "Casos de uso", render: (tool) => <ul className="list-disc pl-4">{tool.useCases.slice(0, 4).map((item) => <li key={item}>{item}</li>)}</ul> },
];

export function ToolComparator({ tools, initial }: { tools: CompareTool[]; initial: string[] }) {
  const [picked, setPicked] = useState(initial);
  const selected = picked.map((slug) => tools.find((tool) => tool.slug === slug)).filter((tool): tool is CompareTool => Boolean(tool));
  const set = (index: number, slug: string) => { trackEvent("compare_tools", { tool: slug || "none" }); setPicked((current) => current.map((value, i) => (i === index ? slug : value))); };

  return (
    <div className="grid gap-6">
      <div className="grid gap-3 border border-rule bg-surface p-4 sm:grid-cols-3">
        {picked.map((slug, index) => (
          <label key={index} className="grid gap-2 text-sm font-semibold">Herramienta {index + 1}
            <select className="field font-normal" value={slug} onChange={(event) => set(index, event.target.value)}>
              {index === 2 && <option value="">Ninguna</option>}
              {tools.filter((tool) => tool.slug === slug || !picked.includes(tool.slug)).map((tool) => <option key={tool.slug} value={tool.slug}>{tool.name}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="overflow-x-auto" role="region" aria-label="Tabla comparativa" tabIndex={0}>
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <caption className="sr-only">Comparación de {selected.map((tool) => tool.name).join(", ")}</caption>
          <thead>
            <tr className="border-b border-rule">
              <th scope="col" className="w-40 py-3 pr-3">Criterio</th>
              {selected.map((tool) => <th scope="col" key={tool.slug} className="py-3 pr-3 font-display text-xl"><Link className="hover:text-accent" href={`/herramienta/${tool.slug}`}>{tool.name}</Link></th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ label, render }) => (
              <tr key={label} className="border-b border-rule align-top">
                <th scope="row" className="py-3 pr-3 font-semibold">{label}</th>
                {selected.map((tool) => <td key={tool.slug} className="py-3 pr-3 text-secondary">{render(tool)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
