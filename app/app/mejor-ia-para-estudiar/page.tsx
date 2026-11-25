import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/app/mejor-ia-para-estudiar",
  title: "Qué IA usar para estudiar según la tarea",
  description: "Elige una herramienta para resolver dudas, trabajar con apuntes o convertir un tema en ejercicios de repaso.",
});

export default function MejorIAParaEstudiarPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <h1 className="text-3xl font-bold sm:text-5xl">Qué IA usar para estudiar según la tarea</h1>
      <p className="mt-5 text-lg text-zinc-300">Empieza con lo que necesitas practicar y un ejemplo que puedas corregir por tu cuenta.</p>
      <div className="mt-8 space-y-5">
        <section className="rounded-xl border border-white/10 p-5">
          <h2 className="text-xl font-semibold">Resolver una duda con ChatGPT</h2>
          <p className="mt-3 text-zinc-300">Pega el enunciado y tu intento. Pide una pista sobre el primer paso que falla y vuelve a intentarlo antes de pedir la resolución completa.</p>
          <Link className="mt-3 inline-block text-violet-300 underline" href="/herramienta/chatgpt">Ficha de ChatGPT</Link>
        </section>
        <section className="rounded-xl border border-white/10 p-5">
          <h2 className="text-xl font-semibold">Revisar un texto con Claude</h2>
          <p className="mt-3 text-zinc-300">Dale un extracto y pide un esquema con una cita por concepto. Comprueba que cada cita aparece en el texto y que mantiene su significado.</p>
          <Link className="mt-3 inline-block text-violet-300 underline" href="/herramienta/claude">Ficha de Claude</Link>
        </section>
      </div>
      <Link className="mt-6 inline-block text-violet-300 underline" href="/blog/mejor-ia-para-estudiar">Sigue el tutorial para crear preguntas a partir de tus apuntes</Link>
    </article>
  );
}
