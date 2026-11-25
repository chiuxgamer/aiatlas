import Link from "next/link";
import { EditorialCard } from "@/components/blog/editorial-card";
import { compareDocuments } from "@/data/guides/compare-documents";
import { publishedComparisons } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/comparativas",
  title: "Comparativas de herramientas de IA",
  description: "Compara asistentes, editores de código y generadores de imagen o música con tareas que puedes repetir.",
  image: compareDocuments.image,
});

export default function ComparativasPage() {
  return (
    <section className="site-wrap py-10">
      <p className="kicker">Comparar</p>
      <h1 className="display-title mt-3 text-6xl sm:text-7xl">Comparativas de IA</h1>
      <p className="mt-4 max-w-2xl text-lg text-secondary">Repite el mismo encargo en dos herramientas y comprueba qué diferencias importan para tu trabajo.</p>
      <div className="mt-9 grid gap-8 lg:grid-cols-[1.15fr_1fr]">
        <section className="section-rule" aria-labelledby="comparativa-destacada">
          <h2 id="comparativa-destacada" className="mb-5 font-display text-3xl font-semibold">Comparativa destacada</h2>
          <EditorialCard post={compareDocuments} />
        </section>
        <section className="section-rule" aria-labelledby="fichas">
          <h2 id="fichas" className="mb-5 font-display text-3xl font-semibold">Fichas comparativas</h2>
          <ul className="divide-y divide-rule border-y border-rule">
            {publishedComparisons.filter(({ slug }) => slug !== compareDocuments.slug).map(({ slug, title, description }) => (
              <li key={slug}>
                <Link href={`/comparativas/${slug}`} className="block py-4 hover:text-accent">
                  <h3 className="font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-secondary">{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
