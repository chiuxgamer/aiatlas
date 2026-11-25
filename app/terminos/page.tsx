import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/terminos",
  title: "Términos de uso y aviso legal",
  description: "Condiciones de uso, contacto editorial y alcance de las guías y comparativas de AIAtlas.",
});

export default function TerminosPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20 text-ink">
      <h1 className="text-4xl font-bold">Términos de uso y aviso legal</h1>

      <p className="mt-8 leading-8 text-muted">
        AIAtlas es un proyecto editorial sobre inteligencia artificial en español. Usa la
        {" "}<Link className="text-link" href="/contacto">página de contacto</Link>{" "}
        para consultas sobre el sitio, sus contenidos o el uso de materiales.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">
        Uso del sitio
      </h2>

      <p className="mt-4 leading-8 text-muted">
        AIAtlas ofrece información, análisis y comparativas sobre herramientas
        de inteligencia artificial. La información se proporciona con fines
        informativos y puede cambiar con el tiempo.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">
        Responsabilidad
      </h2>

      <p className="mt-4 leading-8 text-muted">
        Aunque procuramos mantener la información actualizada, AIAtlas no
        garantiza la exactitud o disponibilidad permanente de los servicios de
        terceros mencionados en la plataforma.
      </p>

      <h2 className="mt-12 text-2xl font-semibold">
        Propiedad intelectual
      </h2>

      <p className="mt-4 leading-8 text-muted">
        Las piezas atribuyen las fotografías, marcas y materiales de terceros. Para reutilizarlos, consulta la licencia o las condiciones indicadas en la fuente. Para cuestiones sobre contenido original del sitio, escribe a AIAtlas.
      </p>
      <nav aria-label="Información legal y comercial" className="mt-8 flex flex-wrap gap-4">
        <Link href="/privacidad" className="text-link">Privacidad</Link>
        <Link href="/cookies" className="text-link">Cookies</Link>
        <Link href="/politica-editorial#publicidad" className="text-link">Transparencia comercial</Link>
      </nav>
    </section>
  );
}
