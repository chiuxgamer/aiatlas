import Link from "next/link";
import { blogPosts, editorialTopics, formatEditorialDate, formatLabels } from "@/data/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Guías y artículos de inteligencia artificial",
  description: "Lee tutoriales, guías y análisis de inteligencia artificial en español con ejemplos que puedes repetir.",
});

export default function BlogPage() {
  const posts = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return (
    <section className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-3xl font-bold sm:text-5xl">Guías y artículos de IA</h1>
      <p className="mt-4 text-zinc-300">Ejemplos prácticos para estudiar, trabajar y elegir herramientas.</p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link className="block h-full rounded-xl border border-white/10 p-5 hover:border-violet-400" href={`/blog/${post.slug}`}>
              <p className="text-sm text-violet-300">{formatLabels[post.format]} · <time dateTime={post.publishedAt}>{formatEditorialDate(post.publishedAt)}</time></p>
              <h2 className="mt-2 text-xl font-semibold">{post.title}</h2>
              <p className="mt-2 text-zinc-300">{post.excerpt}</p>
              <p className="mt-3 text-sm text-zinc-300">{post.topics.map((topic) => editorialTopics[topic]).join(" · ")}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
