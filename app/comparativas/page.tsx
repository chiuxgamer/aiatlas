import Link from "next/link";
import { publishedComparisons } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/comparativas",
  title: "Comparativas de herramientas de IA",
  description: "Compara asistentes, editores de código y generadores de imagen o música con tareas que puedes repetir.",
});

export default function ComparativasPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-3xl font-bold sm:text-5xl">Comparativas de IA</h1>
      <p className="mt-4 text-zinc-300">Usa el mismo encargo en dos herramientas y comprueba cuál encaja con tu trabajo.</p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {publishedComparisons.map(({ slug, title, description }) => (
          <li key={slug}>
            <Link href={`/comparativas/${slug}`} className="block h-full rounded-xl border border-white/10 p-5 hover:border-violet-400">
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-zinc-300">{description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
