import { notFound } from "next/navigation";
import { NewsCards, NewsPagination, NewsTopics } from "@/components/blog/news-index";
import { latestNews, newsPageCount, newsPagePath, newsPageSize } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ page: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: newsPageCount - 1 }, (_, index) => ({ page: String(index + 2) }));
}

function pageNumber(value: string) {
  const page = Number(value);
  if (String(page) !== value || !Number.isInteger(page) || page < 2 || page > newsPageCount) notFound();
  return page;
}

export async function generateMetadata({ params }: Props) {
  const page = pageNumber((await params).page);
  return pageMetadata({ path: newsPagePath(page), title: `Noticias de IA, página ${page}`, description: `Archivo de noticias de inteligencia artificial, página ${page}.` });
}

export default async function NewsArchive({ params }: Props) {
  const page = pageNumber((await params).page);
  return (
    <div className="site-wrap py-11">
      <h1 className="display-title text-5xl">Noticias de IA · Página {page}</h1>
      <NewsTopics />
      <NewsCards posts={latestNews.slice((page - 1) * newsPageSize, page * newsPageSize)} />
      <NewsPagination page={page} />
    </div>
  );
}
