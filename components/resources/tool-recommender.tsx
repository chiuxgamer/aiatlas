"use client";

import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/track";
import { profiles, recommend, type Budget, type ToolLite } from "@/lib/recommend";

export function ToolRecommender({ tools }: { tools: ToolLite[] }) {
  const [profile, setProfile] = useState(profiles[0].id);
  const [task, setTask] = useState("");
  const [budget, setBudget] = useState<Budget>("free-or-freemium");
  const results = recommend(tools, profile, task, budget);

  return (
    <div className="grid gap-6">
      <form className="grid gap-4 border border-rule bg-surface p-4 sm:grid-cols-3" onSubmit={(event) => event.preventDefault()}>
        <label className="grid gap-2 text-sm font-semibold">Tu perfil
          <select className="field font-normal" value={profile} onChange={(event) => { trackEvent("recommend_filter", { profile: event.target.value }); setProfile(event.target.value); }}>
            {profiles.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold">Qué necesitas hacer (opcional)
          <input className="field font-normal" value={task} onChange={(event) => setTask(event.target.value)} placeholder="Ej.: resumir PDF, subtitular vídeo" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">Presupuesto
          <select className="field font-normal" value={budget} onChange={(event) => { trackEvent("recommend_filter", { budget: event.target.value }); setBudget(event.target.value as Budget); }}>
            <option value="verified-free">Solo plan gratuito verificado</option>
            <option value="free-or-freemium">Gratis o freemium según el catálogo</option>
            <option value="up-to-10">Hasta 10 € al mes (plan gratuito o de pago publicado)</option>
            <option value="up-to-25">Hasta 25 € al mes (plan gratuito o de pago publicado)</option>
            <option value="any">Cualquiera, incluidas herramientas de pago</option>
          </select>
        </label>
      </form>
      <div role="status" aria-live="polite" className="text-sm text-secondary">
        {results.length ? `${results.length} herramientas coinciden con tus criterios` : "Ninguna ficha coincide. Amplía el presupuesto o simplifica la tarea."}
      </div>
      <ol className="grid gap-4">
        {results.map(({ tool, reasons }) => (
          <li key={tool.slug} className="border border-rule bg-surface p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold"><Link className="hover:text-accent" href={`/herramienta/${tool.slug}`}>{tool.name}</Link></h2>
              <span className="text-sm text-secondary">{tool.category} · {tool.pricing}</span>
            </div>
            <p className="mt-2 text-secondary">{tool.tagline}</p>
            <p className="mt-3 text-sm"><strong>Por qué aparece:</strong> {reasons.join("; ")}.</p>
            {tool.priceLine && <p className="mt-2 text-sm text-secondary">Precios oficiales: {tool.priceLine}. Los importes en dólares se convierten solo de forma orientativa para filtrar.</p>}
            {tool.verifiedFree && tool.freeSource && (
              <p className="mt-2 text-sm text-secondary">Plan gratuito verificado: {tool.freeNote} <a className="text-link" href={tool.freeSource} rel="noopener">Fuente oficial</a></p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
