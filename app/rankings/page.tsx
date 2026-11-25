import Link from "next/link";
import { rankings } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/rankings",
  title: "Selecciones de IA por tarea",
  description: "Encuentra asistentes de inteligencia artificial para estudiar, programar, escribir y trabajar.",
});

export default function RankingsPage() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-3xl font-bold sm:text-5xl">Selecciones de IA por tarea</h1>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {rankings.map(({ slug, title, description }) => (
          <li key={slug}>
            <Link href={`/rankings/${slug}`} className="block h-full rounded-xl border border-white/10 p-5 hover:border-violet-400">
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-zinc-300">{description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/categorias/imagen" className="mt-6 inline-block text-violet-300 underline">IA para crear imágenes</Link>
    </section>
  );
}
