import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { taskGuides } from "@/data/task-guides";
import { TaskPracticeSection, VerifiedToolTable } from "@/components/tool/verified-tool-table";

export const metadata = pageMetadata({
  path: "/app/mejor-ia-para-estudiar",
  title: "Qué IA usar para estudiar según la tarea",
  description: "Qué IA usar para estudiar: casos por tarea, tabla con plan gratuito, precio y uso de tus datos de ChatGPT, Claude, Gemini y Perplexity, y una prueba propia.",
});

export default function MejorIAParaEstudiarPage() {
  return (
    <article className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <h1 className="text-3xl font-bold sm:text-5xl">Qué IA usar para estudiar según la tarea</h1>
      <p className="mt-5 text-lg text-secondary">Empieza con lo que necesitas practicar y un ejemplo que puedas corregir por tu cuenta.</p>
      <div className="mt-8 space-y-5">
        <section className="rounded-xl border border-rule p-5">
          <h2 className="text-xl font-semibold">Resolver una duda con ChatGPT</h2>
          <p className="mt-3 text-secondary">Pega el enunciado y tu intento. Pide una pista sobre el primer paso que falla y vuelve a intentarlo antes de pedir la resolución completa.</p>
          <Link className="mt-3 inline-block text-accent underline" href="/herramienta/chatgpt">Ficha de ChatGPT</Link>
        </section>
        <section className="rounded-xl border border-rule p-5">
          <h2 className="text-xl font-semibold">Revisar un texto con Claude</h2>
          <p className="mt-3 text-secondary">Dale un extracto y pide un esquema con una cita por concepto. Comprueba que cada cita aparece en el texto y que mantiene su significado.</p>
          <Link className="mt-3 inline-block text-accent underline" href="/herramienta/claude">Ficha de Claude</Link>
        </section>
      </div>
      <VerifiedToolTable guide={taskGuides.estudiar} caption="Datos verificados de herramientas de IA para estudiar" />
      <TaskPracticeSection guide={taskGuides.estudiar} />
      <nav aria-label="Más sobre estudiar con IA" className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
        <Link className="text-accent underline" href="/blog/mejor-ia-para-estudiar">Tutorial para crear preguntas a partir de tus apuntes</Link>
        <Link className="text-accent underline" href="/rankings/estudiar#trabajos-academicos">Cómo documentar la IA en un trabajo académico</Link>
        <Link className="text-accent underline" href="/investigaciones/coste-ia-estudiantes-autonomos-empresas">Coste de la IA para estudiantes</Link>
      </nav>
    </article>
  );
}
