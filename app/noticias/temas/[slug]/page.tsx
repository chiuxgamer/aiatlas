import { Breadcrumb } from "@/components/ui/Breadcrumb";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsCards, NewsTopics } from "@/components/blog/news-index";
import { editorialTopics, newsTopics } from "@/data/editorial";
import { getTopic, isIndexableTopic, postsForTopic } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return newsTopics.map((slug) => ({ slug }));
}

function topicForSlug(slug: string) {
  const topic = getTopic(slug);
  if (!topic) notFound();
  return { topic, name: editorialTopics[topic], posts: postsForTopic(topic) };
}

export async function generateMetadata({ params }: Props) {
  const { topic, name } = topicForSlug((await params).slug);
  return pageMetadata({
    path: `/noticias/temas/${topic}`, title: `Noticias de IA sobre ${name}`,
    description: `Cobertura de AIAtlas sobre ${name}, con fuentes oficiales y contexto para entender cada anuncio.`,
    index: isIndexableTopic(topic),
  });
}

export default async function TopicPage({ params }: Props) {
  const { topic, name, posts } = topicForSlug((await params).slug);
  return (
    <div className="site-wrap py-11">
      <Breadcrumb schema items={[{ label: "Inicio", href: "/" }, { label: "Noticias", href: "/noticias" }, { label: name }]} />
      <p className="kicker">Temas de actualidad</p>
      <h1 className="display-title mt-3 text-5xl sm:text-7xl">{name}</h1>
      <NewsTopics current={topic} />
      {posts.length ? <NewsCards posts={posts} /> : (
        <section className="border border-rule bg-surface p-6">
          <h2 className="font-display text-2xl font-semibold">Aún no hay noticias en este tema</h2>
          <p className="mt-2 text-secondary">Puedes consultar las noticias recientes o explorar nuestras guías prácticas.</p>
          <div className="mt-4 flex flex-wrap gap-5"><Link className="text-link" href="/noticias">Últimas noticias</Link><Link className="text-link" href="/blog">Guías de IA</Link></div>
        </section>
      )}
    </div>
  );
}
