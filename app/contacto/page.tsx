import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/contacto",
  title: "Contacto",
  description: "Escribe a AIAtlas para señalar un error, sugerir un tema o proponer una colaboración.",
});

export default function ContactoPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20 text-zinc-100">
      <h1 className="text-4xl font-bold">Contacto</h1>

      <p className="mt-8 leading-8 text-zinc-400">
        ¿Tienes alguna sugerencia, has encontrado un error o quieres colaborar
        con AIAtlas? Estaremos encantados de escucharte.
      </p>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl font-semibold">Información de contacto</h2>

        <div className="mt-8 space-y-4 text-zinc-300">
          <p>
            <a className="break-all text-violet-300 underline" href="mailto:aiatlasapp@gmail.com">aiatlasapp@gmail.com</a>
          </p>

          <p>
            <strong>Proyecto:</strong> AIAtlas
          </p>

        </div>
      </div>

      <p className="mt-10 text-sm text-zinc-500">
        Si detectas información incorrecta sobre alguna herramienta de IA,
        puedes escribirnos y la revisaremos lo antes posible.
      </p>
    </section>
  );
}
