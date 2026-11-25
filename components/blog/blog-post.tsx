import Link from "next/link";
import type { BlogPost as Post } from "@/data/blog";

export default function BlogPost({ post }: { post: Post }) {
  return (
    <>
      <div className="space-y-8">
        {post.content.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-semibold">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-7 text-zinc-300">{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
      {post.sources && post.sources.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Fuentes</h2>
          <ul className="mt-3 space-y-2">
            {post.sources.map(({ title, url }) => <li key={url}><a href={url} className="text-violet-300 underline">{title}</a></li>)}
          </ul>
        </section>
      )}
      <nav aria-label="Seguir leyendo" className="mt-10 border-t border-white/10 pt-6">
        <h2 className="text-xl font-semibold">Seguir leyendo</h2>
        <ul className="mt-3 space-y-2">
          {post.related.map(({ title, href }) => <li key={href}><Link href={href} className="text-violet-300 underline">{title}</Link></li>)}
        </ul>
      </nav>
    </>
  );
}
