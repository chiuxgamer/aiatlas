import { formatEditorialDate, formatLabels, type BlogPost } from "@/data/blog";

export default function ArticleHero({ post }: { post: BlogPost }) {
  return (
    <header className="mb-8 border-b border-white/10 pb-8">
      <p className="text-sm font-semibold text-violet-300">{formatLabels[post.format]}</p>
      <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-zinc-300">{post.excerpt}</p>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-300">
        <span>{post.author}</span>
        <span>Publicado el <time dateTime={post.publishedAt}>{formatEditorialDate(post.publishedAt)}</time></span>
        {post.updatedAt && <span>Actualizado el <time dateTime={post.updatedAt}>{formatEditorialDate(post.updatedAt)}</time></span>}
      </p>
    </header>
  );
}
