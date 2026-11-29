import Link from "next/link";
import { NewsCards, NewsTopics, NewsPagination } from "@/components/blog/news-index";
import { latestNews, newsPageSize } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/noticias",
  title: "Noticias de inteligencia artificial en español",
  description: "Actualidad sobre modelos de IA, empresas y automatización, con fuentes originales y contexto para entender lo que cambia.",
  image: latestNews[0]?.image,
});

export default function NewsPage() {
  return (
    <div className="site-wrap py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker">Actualidad</p>
          <h1 className="display-title mt-3 text-6xl sm:text-7xl">Noticias de IA</h1>
          <p className="mt-4 max-w-2xl text-lg text-secondary">Qué ha cambiado en inteligencia artificial y cómo puede afectar a tus decisiones.</p>
        </div>
        <Link href="/noticias/rss.xml" className="text-link text-sm">Canal RSS</Link>
      </header>
      <NewsTopics />
      <NewsCards posts={latestNews.slice(0, newsPageSize)} />
      <NewsPagination page={1} />
    </div>
  );
}
