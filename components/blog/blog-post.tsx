import Link from "next/link";
import type { EditorialPost } from "@/data/editorial";
import TableOfContents from "./table-of-contents";
import { ReadingProgress } from "./reading-progress";

export default function BlogPost({ post }: { post: EditorialPost }) {
  return (
    <div className="mt-9 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-5 lg:self-start"><TableOfContents sections={post.content} /></aside>
      <div className="min-w-0">
        <div className="article-content space-y-9">
          <ReadingProgress />
          {post.content.map((section) => (
            <section id={section.id} key={section.id}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.details?.map(({ heading, text }) => <div key={heading}><h3>{heading}</h3><p>{text}</p></div>)}
              {section.prompt && (
                <pre className="mt-4 border-l-4 border-accent bg-surface p-4 font-mono text-sm leading-7">{section.prompt}</pre>
              )}
              {section.table && (
                <div className="mt-4 overflow-x-auto" role="region" aria-label={`Tabla · ${section.heading}`} tabIndex={0}>
                  <table className="w-full min-w-[22rem] text-sm">
                    <thead><tr>{section.table.headers.map((head) => <th scope="col" key={head}>{head}</th>)}</tr></thead>
                    <tbody>
                      {section.table.rows.map(([label, ...cells]) => (
                        <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.links && <ul className="mt-4 list-disc space-y-1 pl-5">{section.links.map(({ title, href }) => <li key={href}><Link href={href}>{title}</Link></li>)}</ul>}
            </section>
          ))}
        </div>
        <section className="mt-10 border-t border-rule pt-6">
          <h2 className="font-display text-2xl font-semibold">Fuentes</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {post.sources.map(({ title, href }) => <li key={href}><a href={href} className="text-link">{title}</a></li>)}
          </ul>
        </section>
        <nav aria-label="Lee también" className="section-rule mt-10">
          <h2 className="font-display text-2xl font-semibold">Lee también</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {post.related.map(({ title, href }) => <li key={href}><Link className="block h-full border border-rule bg-surface p-4 font-semibold hover:border-accent hover:text-accent" href={href}>{title}</Link></li>)}
          </ul>
        </nav>
      </div>
    </div>
  );
}
