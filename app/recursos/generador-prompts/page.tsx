import Link from "next/link";
import { PromptBuilder } from "@/components/resources/prompt-builder";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildPrompt } from "@/lib/prompt";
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
      <section aria-labelledby="ejemplo" className="mt-10 border-t-2 border-ink pt-4">
        <h2 id="ejemplo" className="text-2xl font-semibold">Un encargo resuelto, para copiar el método</h2>
        <p className="mt-2 text-secondary">El texto sale del mismo generador de arriba. <strong className="text-ink">No lo hemos ejecutado en ningún asistente</strong>: lo útil es poder comprobar la respuesta.</p>
        <pre className="mt-3 whitespace-pre-wrap break-words rounded-lg border border-rule bg-surface p-4 font-sans text-sm leading-6">{buildPrompt("negocio", "Redacta un aviso para clientes sobre un cambio de horario.", "La tienda cerrará a las 18:00 en lugar de las 20:00 del 2 al 6 de febrero por inventario. Los pedidos en línea no cambian.", "Máximo 60 palabras, sin promesas ni descuentos.")}</pre>
        <h3 className="mt-4 font-semibold">Qué comprobar en la respuesta</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-secondary">
          <li>Aparecen las 18:00, las fechas del 2 al 6 de febrero y que los pedidos en línea no cambian.</li>
          <li>No pasa de 60 palabras.</li>
          <li>No inventa descuentos, teléfonos ni motivos distintos del inventario.</li>
        </ul>
        <p className="mt-3 text-secondary">Si falla una comprobación, pide la corrección de ese punto concreto en lugar de volver a generar todo.</p>
      </section>
      <section className="article-content mt-8 border-t border-rule pt-6">
        <h2>Cómo usar la plantilla</h2>
        <p>Elige una tarea, completa el contexto que puedas compartir y revisa el resultado antes de copiarlo a tu asistente. El texto se construye en tu navegador a partir de campos y plantillas.</p>
        <p>Para practicar, empieza con un párrafo de tus propios apuntes y pide preguntas sin soluciones hasta que respondas.</p>
        <p><Link href="/blog/mejor-ia-para-estudiar">Consulta el tutorial de estudio con ejemplos de prompts</Link>.</p>
      </section>
    </div>
  );
}
