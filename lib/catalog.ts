import { tools } from "@/data/tools";

function categorySlug(category: string) {
  return category.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-");
}

export const categories = [...new Set(tools.map((tool) => tool.category))]
  .sort((a, b) => a.localeCompare(b, "es"))
  .map((name) => ({ name, slug: categorySlug(name) }));

export const rankings = [
  { slug: "estudiar", title: "IA para estudiar", description: "Herramientas para preparar exámenes, consultar apuntes y practicar explicaciones, y cómo documentar el uso de IA en un trabajo académico." },
  { slug: "programar", title: "IA para programar", description: "Asistentes para escribir código, revisar cambios y preparar pruebas." },
  { slug: "escribir", title: "IA para escribir", description: "Herramientas para organizar ideas, redactar borradores y revisar textos." },
  { slug: "trabajo", title: "Herramientas de IA para el trabajo", description: "Elige IA para redactar, revisar documentos, preparar presentaciones o automatizar tareas. Prueba cada opción con un caso que puedas comprobar." },
];
