"use client";

import { useState } from "react";
import { ToolCard, type ToolCardData } from "@/components/tool/tool-card";
import { SearchBar } from "@/components/tool/search-bar";
import { matchesSearch } from "@/lib/search";

export function ToolsSection({ tools, categories }: {
  tools: (ToolCardData & { keywords: string })[];
  categories: string[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [freeOnly, setFreeOnly] = useState(false);
  const [pricing, setPricing] = useState("");
  const results = tools.filter((tool) =>
    (!category || tool.category === category) &&
    (!freeOnly || tool.verifiedFree) &&
    (!pricing || tool.pricing === pricing) &&
    matchesSearch(`${tool.name} ${tool.tagline} ${tool.category} ${tool.keywords}`, search),
  );
  const canReset = Boolean(search || category || freeOnly || pricing);

  function clearFilters() {
    setSearch("");
    setCategory("");
    setFreeOnly(false);
    setPricing("");
  }

  return (
    <>
      <div className="my-6 grid gap-4 border border-rule bg-surface p-4 sm:grid-cols-2 sm:p-5">
        <SearchBar value={search} onChange={setSearch} />
        <div className="grid gap-2 text-sm font-semibold">
          <label htmlFor="categoria-herramientas">Categoría</label>
          <select id="categoria-herramientas" className="field font-normal" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">Todas las categorías</option>
            {categories.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
        <div className="grid gap-2 text-sm font-semibold">
          <label htmlFor="precio-herramientas">Modelo de precio (según el catálogo)</label>
          <select id="precio-herramientas" className="field font-normal" value={pricing} onChange={(event) => setPricing(event.target.value)}>
            <option value="">Todos</option>
            {["Gratis", "Freemium", "De pago", "Pago por uso"].map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
        <label className="flex min-h-10 items-center gap-2 text-sm font-semibold">
          <input type="checkbox" className="size-4 accent-accent" checked={freeOnly} onChange={(event) => setFreeOnly(event.target.checked)} />
          Solo planes gratuitos verificados
        </label>
        {canReset && <button type="button" className="text-link min-h-10 justify-self-start font-semibold sm:justify-self-end" onClick={clearFilters}>Limpiar filtros</button>}
      </div>
      <p className="mb-4 text-sm text-secondary" role="status">
        {results.length === 1 ? "1 herramienta encontrada" : `${results.length} herramientas encontradas`}
      </p>
      {results.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((tool) => <li key={tool.slug}><ToolCard tool={tool} /></li>)}
        </ul>
      ) : (
        <p className="border border-rule bg-surface p-5 text-secondary">Prueba con términos más cortos o quita un filtro.</p>
      )}
    </>
  );
}
