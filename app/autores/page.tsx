import Link from "next/link";
import { founder, newsroom } from "@/data/editorial";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/autores",
  title: "Autores y responsabilidad editorial",
  description: "Conoce quién está detrás de AIAtlas, quién firma sus piezas y cómo se acredita el trabajo editorial.",
});

export default function AuthorsPage() {
  return (
    <section className="mx-auto max-w-3xl space-y-6 px-5 py-12 leading-7 text-secondary">
      <h1 className="display-title text-4xl text-ink">Autores y responsabilidad editorial</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-xl border border-rule bg-surface p-5">
          <h2 className="text-xl font-semibold"><Link className="text-link" href={founder.href}>{founder.name}</Link></h2>
          <p className="mt-2">Fundador y responsable editorial.</p>
        </section>
        <section className="rounded-xl border border-rule bg-surface p-5">
          <h2 className="text-xl font-semibold"><Link className="text-link" href={newsroom.href}>{newsroom.name}</Link></h2>
          <p className="mt-2">Firma colectiva de noticias, guías y fichas.</p>
        </section>
      </div>
      <p>Las piezas indican su firma y su fecha de edición o revisión. Cada prueba práctica indica el alcance de lo que se comprobó.</p>
      <Link className="text-link" href="/politica-editorial">Consultar la política editorial</Link>
    </section>
  );
}
