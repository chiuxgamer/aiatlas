import { notFound } from "next/navigation";
import { EditorialPage, articleMetadata } from "@/components/blog/editorial-page";
import { latestNews } from "@/lib/news";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return latestNews.map(({ slug }) => ({ slug }));
}

function findPost(slug: string) {
  const post = latestNews.find((entry) => entry.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: Props) {
  return articleMetadata(findPost((await params).slug));
}

export default async function NewsArticle({ params }: Props) {
  return <EditorialPage post={findPost((await params).slug)} section={{ label: "Noticias", href: "/noticias" }} />;
}
