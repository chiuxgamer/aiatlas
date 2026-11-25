import { EditorialCard } from "@/components/blog/editorial-card";
import { blogPosts } from "@/data/blog";
import { newestPosts } from "@/data/editorial";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Guías y tutoriales de inteligencia artificial",
  description: "Aprende a usar la inteligencia artificial con ejercicios, prompts y criterios que puedes comprobar.",
});

export default function BlogPage() {
  return (
    <div className="site-wrap py-10">
      <p className="kicker">Aprender</p>
      <h1 className="display-title mt-3 text-6xl sm:text-7xl">Guías de IA</h1>
      <p className="mt-4 max-w-2xl text-lg text-secondary">Métodos paso a paso para estudiar, trabajar y elegir herramientas.</p>
      <section aria-labelledby="guias-recientes" className="section-rule mt-9">
        <h2 id="guias-recientes" className="mb-5 font-display text-3xl font-semibold">Guías recientes</h2>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {newestPosts(blogPosts).map((post) => <EditorialCard key={post.slug} post={post} />)}
        </div>
      </section>
    </div>
  );
}
