import { notFound } from "next/navigation";
import ArticleHero from "@/components/blog/article-hero";
import BlogPost from "@/components/blog/blog-post";
import { JsonLd } from "@/components/ui/json-ld";
import { blogPosts, editorialTopics } from "@/data/blog";
import { pageMetadata, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

function getPost(slug: string) {
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  return pageMetadata({
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.excerpt,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <JsonLd data={{
        "@type": post.format === "noticia" ? "NewsArticle" : "Article",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
        author: { "@type": "Organization", name: post.author, url: `${siteUrl}/politica-editorial` },
        keywords: post.topics.map((topic) => editorialTopics[topic]),
        inLanguage: "es",
      }} />
      <ArticleHero post={post} />
      <BlogPost post={post} />
    </article>
  );
}
