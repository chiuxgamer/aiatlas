import Image from "next/image";
import Link from "next/link";
import { formatEditorialDate, formatLabels, newsroom, type EditorialPost } from "@/data/editorial";

export default function ArticleHero({ post }: { post: EditorialPost }) {
  return (
    <header>
      <p className="kicker">{formatLabels[post.format]}</p>
      <h1 className="display-title mt-3 max-w-5xl text-[clamp(2rem,4.2vw,3.45rem)]">{post.title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-secondary">{post.excerpt}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-rule py-3 text-sm text-secondary">
        <Link href={newsroom.href} className="font-semibold text-ink underline underline-offset-4">{post.author}</Link>
        <Link href="/politica-editorial#metodologia" className="text-link">Metodología editorial</Link>
        <span>Edición del <time dateTime={post.publishedAt}>{formatEditorialDate(post.publishedAt)}</time></span>
        {post.announcedAt && <span>Anuncio del <time dateTime={post.announcedAt}>{formatEditorialDate(post.announcedAt)}</time></span>}
        {post.updatedAt && <span>Actualizado el <time dateTime={post.updatedAt}>{formatEditorialDate(post.updatedAt)}</time></span>}
      </div>
      <figure className="mt-6">
        <Image
          src={post.image.src}
          width={post.image.width}
          height={post.image.height}
          alt={post.image.alt}
          sizes="(min-width: 1050px) 960px, calc(100vw - 40px)"
          loading="eager"
          fetchPriority="high"
          className="block h-auto w-full rounded-xl bg-rule"
        />
        <figcaption className="mt-2 text-xs text-muted">
          Fotografía ilustrativa · <a href={post.image.source.href} className="underline underline-offset-3">{post.image.source.title}</a>
        </figcaption>
      </figure>
    </header>
  );
}
