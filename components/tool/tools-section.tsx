"use client";

import { useState } from "react";
import { ToolCard, type ToolCardData } from "@/components/tool/tool-card";
import { SearchBar } from "@/components/tool/search-bar";

function searchText(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
}

export function ToolsSection({ tools, categories }: {
  tools: ToolCardData[];
  categories: string[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const query = searchText(search.trim());
  const results = tools.filter((tool) =>
    (!category || tool.category === category) &&
    searchText(`${tool.name} ${tool.tagline} ${tool.category}`).includes(query),
  );

  return (
    <>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        <SearchBar value={search} onChange={setSearch} />
        <div className="grid gap-2 text-sm font-medium">
          <label htmlFor="categoria-herramientas">Categoría</label>
          <select id="categoria-herramientas" className="min-h-11 rounded-lg border border-zinc-600 bg-zinc-900 px-3" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">Todas las categorías</option>
            {categories.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
      </div>
      <p className="mb-4 text-sm text-zinc-300" role="status">
        {results.length === 1 ? "1 herramienta encontrada" : `${results.length} herramientas encontradas`}
      </p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((tool) => <li key={tool.slug}><ToolCard tool={tool} /></li>)}
      </ul>
    </>
  );
}
