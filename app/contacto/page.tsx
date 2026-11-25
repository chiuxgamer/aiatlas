import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/contacto",
  title: "Contacto",
  description: "Escribe a AIAtlas para señalar un error, sugerir un tema o proponer una colaboración.",
});

export default function ContactoPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20 text-ink">
      <h1 className="text-4xl font-bold">Contacto</h1>

      <p className="mt-8 leading-8 text-muted">
        ¿Tienes alguna sugerencia, has encontrado un error o quieres colaborar
        con AIAtlas? Estaremos encantados de escucharte.
      </p>

      <div className="mt-12 rounded-2xl border border-rule bg-surface p-8">
        <h2 className="text-2xl font-semibold">Información de contacto</h2>

        <div className="mt-8 space-y-4 text-secondary">
          <p>
            <a className="break-all text-accent underline" href="mailto:aiatlasapp@gmail.com">aiatlasapp@gmail.com</a>
          </p>

          <p>
            <strong>Proyecto:</strong> AIAtlas
          </p>

        </div>
      </div>

      <p className="mt-10 text-sm text-muted">
        Para pedir una corrección, incluye la URL, el dato que quieres que revisemos y, si la tienes,
        una fuente que podamos consultar. Para sugerir una guía, cuéntanos qué tarea quieres resolver.
      </p>
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <Link className="text-link" href="/politica-editorial#correcciones">Política de correcciones</Link>
        <Link className="text-link" href="/politica-editorial#publicidad">Colaboraciones y transparencia comercial</Link>
        <Link className="text-link" href="/privacidad">Privacidad del contacto</Link>
      </div>
    </section>
  );
}
