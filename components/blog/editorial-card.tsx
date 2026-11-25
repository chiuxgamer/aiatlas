import Image from "next/image";
import Link from "next/link";
import { editorialTopics, formatEditorialDate, formatLabels, postPath, type EditorialPost } from "@/data/editorial";

export function EditorialCard({ post }: { post: EditorialPost }) {
  return (
    <article className="group min-w-0 rounded-xl border border-rule bg-surface p-3">
      <Link className="block" href={postPath(post)} prefetch={false}>
        <Image
          src={post.image.src}
          width={post.image.width}
          height={post.image.height}
          alt=""
          sizes="(min-width: 1000px) 410px, (min-width: 640px) 48vw, calc(100vw - 40px)"
          className="aspect-video h-auto w-full rounded-lg bg-rule object-cover"
        />
        <p className="kicker mt-4">{post.topics[0] ? editorialTopics[post.topics[0]] : formatLabels[post.format]}</p>
        <h3 className="mt-2 font-display text-xl leading-tight font-bold tracking-tight group-hover:text-accent group-hover:underline">{post.title}</h3>
      </Link>
      <p className="mt-2 text-sm leading-relaxed text-secondary">{post.excerpt}</p>
      <time dateTime={post.publishedAt} className="mt-3 block text-xs text-muted">{formatEditorialDate(post.publishedAt)}</time>
    </article>
  );
}
