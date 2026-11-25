import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/terminos",
  title: "Términos de uso",
  description: "Condiciones de uso y alcance de las guías, fichas y comparativas de AIAtlas.",
});

export default function TerminosPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20 text-zinc-100">
      <h1 className="text-4xl font-bold">Términos y Condiciones</h1>

      <p className="mt-8 leading-8 text-zinc-400">
        Al acceder y utilizar AIAtlas aceptas los presentes términos y
        condiciones de uso.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">
        Uso del sitio
      </h2>

      <p className="mt-4 leading-8 text-zinc-400">
        AIAtlas ofrece información, análisis y comparativas sobre herramientas
        de inteligencia artificial. La información se proporciona con fines
        informativos y puede cambiar con el tiempo.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">
        Responsabilidad
      </h2>

      <p className="mt-4 leading-8 text-zinc-400">
        Aunque procuramos mantener la información actualizada, AIAtlas no
        garantiza la exactitud o disponibilidad permanente de los servicios de
        terceros mencionados en la plataforma.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">
        Propiedad intelectual
      </h2>

      <p className="mt-4 leading-8 text-zinc-400">
        Todo el contenido original de AIAtlas está protegido por la legislación
        aplicable sobre propiedad intelectual.
      </p>
    </section>
  );
}