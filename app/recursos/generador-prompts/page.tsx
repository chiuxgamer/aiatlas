import Link from "next/link";
import { PromptBuilder } from "@/components/resources/prompt-builder";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/recursos/generador-prompts",
  title: "Generador de prompts en español",
  description: "Crea un prompt a partir de plantillas gratuitas para estudiar, programar y trabajar. Copia un encargo que puedas comprobar.",
});

export default function PromptsPage() {
  return (
    <div className="site-wrap max-w-4xl py-10">
      <Breadcrumb schema items={[{ label: "Inicio", href: "/" }, { label: "Recursos", href: "/recursos" }, { label: "Generador de prompts" }]} />
      <p className="kicker">Plantillas de IA</p>
      <h1 className="display-title mt-3 text-5xl sm:text-7xl">Generador de prompts</h1>
      <p className="my-5 text-lg text-secondary">Especifica qué necesitas, qué material puede usar el asistente y cómo vas a revisar su respuesta.</p>
      <div className="section-rule mt-8"><PromptBuilder /></div>
      <section className="article-content mt-8 border-t border-rule pt-6">
        <h2>Cómo usar la plantilla</h2>
        <p>Elige una tarea, completa el contexto que puedas compartir y revisa el resultado antes de copiarlo a tu asistente. El texto se construye en tu navegador a partir de campos y plantillas.</p>
        <p>Para practicar, empieza con un párrafo de tus propios apuntes y pide preguntas sin soluciones hasta que respondas.</p>
        <p><Link href="/blog/mejor-ia-para-estudiar">Consulta el tutorial de estudio con ejemplos de prompts</Link>.</p>
      </section>
    </div>
  );
}
