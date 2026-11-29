import ArticleHero from "@/components/blog/article-hero";
import BlogPost from "@/components/blog/blog-post";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { JsonLd } from "@/components/ui/json-ld";
import { editorialTopics, newsroom, postPath, type EditorialPost } from "@/data/editorial";
import { articleMetadata, siteUrl } from "@/lib/seo";

export { articleMetadata };

export function EditorialPage({ post, section }: { post: EditorialPost; section: { label: string; href: string } }) {
  const url = siteUrl + postPath(post);
  const trail: { label: string; href?: string }[] = [{ label: "Inicio", href: "/" }, section, { label: post.title }];
  return (
    <article className="mx-auto w-[calc(100%-2.5rem)] max-w-[60rem] py-9 sm:py-14">
      <JsonLd data={{
        "@type": post.format === "noticia" ? "NewsArticle" : "Article",
        headline: post.title,
        description: post.excerpt,
        mainEntityOfPage: url,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt ?? post.publishedAt,
        author: { "@type": "Organization", name: post.author, url: siteUrl + newsroom.href },
        publisher: { "@type": "Organization", name: "AIAtlas", url: siteUrl, logo: { "@type": "ImageObject", url: siteUrl + "/marca-aiatlas.png" } },
        image: [siteUrl + post.image.src],
        articleSection: post.topics.map((topic) => editorialTopics[topic]),
        citation: post.sources.map(({ href }) => href),
        inLanguage: "es",
      }} />
      <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: trail.map(({ label, href }, index) => ({
          "@type": "ListItem", position: index + 1, name: label, item: href ? siteUrl + href : url,
        })),
      }} />
      <Breadcrumb items={trail} />
      <ArticleHero post={post} />
      <BlogPost post={post} />
    </article>
  );
}
