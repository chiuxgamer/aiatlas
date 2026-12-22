// Construcción del encargo. La usan el generador (en el navegador) y el ejemplo resuelto (en el servidor).
export const templates = {
  estudio: { name: "Estudio", criteria: "Cita el fragmento que respalda cada respuesta. Guarda las soluciones hasta que haya respondido." },
  programacion: { name: "Programación", criteria: "Explica cómo verificar el resultado, incluye un caso límite y señala cualquier supuesto." },
  negocio: { name: "Negocios", criteria: "Distingue hechos, supuestos y pasos pendientes. Haz explícita cualquier cifra que no figure en el material." },
};
export type Template = keyof typeof templates;

export function buildPrompt(template: Template, task: string, context: string, format: string) {
  return [
    `Objetivo\n${task}`,
    `Contexto y material disponible\n${context || "[Añade los datos o materiales que puedes compartir.]"}`,
    `Formato de entrega\n${format || "Usa títulos breves y una lista de pasos."}`,
    `Comprobación\n${templates[template].criteria} Si falta información para cumplir el encargo, indica qué dato necesitas.`,
  ].join("\n\n");
}
