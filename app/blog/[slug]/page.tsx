import { notFound } from "next/navigation";
import { EditorialPage, articleMetadata } from "@/components/blog/editorial-page";
import { blogPosts } from "@/data/blog";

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
  return articleMetadata(getPost((await params).slug));
}

export default async function BlogPostPage({ params }: Props) {
  return <EditorialPage post={getPost((await params).slug)} section={{ label: "Guías", href: "/blog" }} />;
}
