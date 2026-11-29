"use client";

import { useRef, useState, type FormEvent } from "react";
import { useHydrated } from "./use-hydrated";

const templates = {
  estudio: { name: "Estudio", criteria: "Cita el fragmento que respalda cada respuesta. Guarda las soluciones hasta que haya respondido." },
  programacion: { name: "Programación", criteria: "Explica cómo verificar el resultado, incluye un caso límite y señala cualquier supuesto." },
  negocio: { name: "Negocios", criteria: "Distingue hechos, supuestos y pasos pendientes. Haz explícita cualquier cifra que no figure en el material." },
};

type Template = keyof typeof templates;

export function PromptBuilder() {
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState("");
  const output = useRef<HTMLTextAreaElement>(null);
  const hydrated = useHydrated();

  function build(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const task = String(form.get("task") ?? "").trim();
    const context = String(form.get("context") ?? "").trim();
    const format = String(form.get("format") ?? "").trim() || "Usa títulos breves y una lista de pasos.";
    const template = templates[form.get("template") as Template];
    if (!task || !template) {
      setPrompt("");
      setStatus("Escribe un objetivo para generar el prompt.");
      return;
    }
    setPrompt([
      `Objetivo\n${task}`,
      `Contexto y material disponible\n${context || "[Añade los datos o materiales que puedes compartir.]"}`,
      `Formato de entrega\n${format}`,
      `Comprobación\n${template.criteria} Si falta información para cumplir el encargo, indica qué dato necesitas.`,
    ].join("\n\n"));
    setStatus("Prompt preparado.");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("Prompt copiado al portapapeles.");
    } catch {
      output.current?.focus();
      output.current?.select();
      setStatus("Texto seleccionado para copiar manualmente.");
    }
  }

  return (
    <>
      <noscript><p className="mb-4 text-secondary">Activa JavaScript para generar el prompt en este navegador.</p></noscript>
      <form onSubmit={build}>
        <fieldset disabled={!hydrated} className="grid min-w-0 gap-4">
          <legend className="sr-only">Datos para construir el prompt</legend>
          <label className="grid gap-2 font-semibold">Plantilla
            <select name="template" className="field max-w-sm font-normal">
              {Object.entries(templates).map(([value, template]) => <option key={value} value={value}>{template.name}</option>)}
            </select>
          </label>
          <label className="grid gap-2 font-semibold">Qué quieres conseguir
            <textarea name="task" required maxLength={1200} rows={2} className="field font-normal" placeholder="Ejemplo: preparar una prueba a partir de estos apuntes" />
          </label>
          <label className="grid gap-2 font-semibold">Contexto o material disponible
            <textarea name="context" maxLength={1800} rows={3} className="field font-normal" />
          </label>
          <label className="grid gap-2 font-semibold">Formato de salida
            <input name="format" maxLength={300} className="field font-normal" placeholder="Ejemplo: tabla con tres columnas" />
          </label>
          <div><button type="submit" className="primary-button">Generar prompt</button></div>
        </fieldset>
      </form>
      {prompt && (
        <div className="mt-6 border-t border-rule pt-5">
          <label className="grid gap-2 font-semibold">Prompt listo para revisar
            <textarea readOnly ref={output} value={prompt} rows={11} className="field font-mono text-sm font-normal" />
          </label>
          <button type="button" className="primary-button mt-4" onClick={copy}>Copiar prompt</button>
        </div>
      )}
      <p role="status" className="mt-3 text-sm text-secondary">{status}</p>
    </>
  );
}
