import Link from "next/link";
import { editorialTopics, newsTopics, type EditorialPost, type NewsTopic } from "@/data/editorial";
import { newsPageCount, newsPagePath } from "@/lib/news";
import { EditorialCard } from "./editorial-card";

export function NewsTopics({ current }: { current?: NewsTopic }) {
  return (
    <nav aria-label="Temas de noticias" className="my-7 border-y border-rule py-3">
      <ul className="flex flex-wrap gap-2">
        <li><Link href="/noticias" aria-current={!current ? "page" : undefined} className="inline-flex min-h-9 items-center border border-rule bg-surface px-3 text-sm aria-[current=page]:bg-night aria-[current=page]:text-white hover:underline">Todos los temas</Link></li>
        {newsTopics.map((topic) => (
          <li key={topic}><Link href={`/noticias/temas/${topic}`} aria-current={current === topic ? "page" : undefined} className="inline-flex min-h-9 items-center border border-rule bg-surface px-3 text-sm aria-[current=page]:bg-night aria-[current=page]:text-white hover:underline">{editorialTopics[topic]}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

export function NewsCards({ posts }: { posts: EditorialPost[] }) {
  return (
    <section aria-labelledby="news-list">
      <h2 id="news-list" className="sr-only">Publicaciones</h2>
      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => <EditorialCard key={post.slug} post={post} />)}
      </div>
    </section>
  );
}

export function NewsPagination({ page }: { page: number }) {
  if (newsPageCount < 2) return null;
  return (
    <nav aria-label="Páginas de noticias" className="mt-8 flex flex-wrap items-center gap-5 border-t border-rule pt-5">
      {page > 1 && <Link href={newsPagePath(page - 1)} className="text-link">Página anterior</Link>}
      <span className="text-sm text-secondary">Página {page} de {newsPageCount}</span>
      {page < newsPageCount && <Link href={newsPagePath(page + 1)} className="text-link">Página siguiente</Link>}
    </nav>
  );
}
