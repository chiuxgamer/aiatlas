import Image from "next/image";
import Link from "next/link";
import TableOfContents from "@/components/blog/table-of-contents";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { CreditEstimate } from "@/components/tool/credit-estimate";
import { formatEditorialDate, newsroom, type EditorialImage } from "@/data/editorial";
import type { ToolGuide as Guide } from "@/data/tool-guides";

function Figure({ image, cover = false }: { image: EditorialImage; cover?: boolean }) {
  return (
    <figure className="mt-5">
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
        sizes="(min-width: 1152px) 824px, (min-width: 1024px) calc(100vw - 328px), calc(100vw - 40px)"
        loading={cover ? "eager" : "lazy"} fetchPriority={cover ? "high" : undefined}
        className="block h-auto w-full border border-rule object-cover" />
      <figcaption className="mt-2 text-xs text-muted">
        {cover ? "Fotografía ilustrativa · " : "Captura · "}
        <a href={image.source.href} className="text-link">{image.source.title}</a>
      </figcaption>
    </figure>
  );
}

export function ToolGuide({ guide, related }: { guide: Guide; related?: boolean }) {
  const navigation = [
    ...guide.content,
    { id: "preguntas", heading: "Preguntas frecuentes", paragraphs: [] },
    { id: "comparar", heading: "Comparativas y siguientes pasos", paragraphs: [] },
    ...(related ? [{ id: "relacionadas", heading: "Herramientas relacionadas", paragraphs: [] }] : []),
    { id: "fuentes", heading: "Fuentes oficiales", paragraphs: [] },
  ];

  return (
    <div className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
      <div className="min-w-0">
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-secondary">
          <Link href={newsroom.href} className="text-link">{newsroom.name}</Link>
          <span>Revisado el <time dateTime={guide.checked}>{formatEditorialDate(guide.checked)}</time></span>
        </p>
        <p className="mt-2 text-sm">
          <Link href="/politica-editorial#metodologia" className="text-link">Metodología editorial</Link>
          {guide.evidence && <span className="text-secondary"> · {guide.evidence === "tested" ? "Incluye una prueba de producto ejecutada" : "Revisión documental con ejercicio propuesto"}</span>}
        </p>
        <Figure image={guide.image} cover />
      </div>
      <aside className="lg:sticky lg:top-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
        <TableOfContents sections={navigation} />
      </aside>
      <div className="min-w-0 lg:col-start-1">
        <div className="article-content space-y-9">
          <ReadingProgress />
          {guide.content.map((section) => (
            <section id={section.id} key={section.id}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.table && (
                <div className="mt-4 overflow-x-auto border border-rule bg-surface" role="region" aria-label={section.heading} tabIndex={0}>
                  <table className="w-full min-w-[24rem] text-sm">
                    <thead><tr>{section.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
                    <tbody>{section.table.rows.map(([label, ...cells]) => (
                      <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>
                    ))}</tbody>
                  </table>
                </div>
              )}
              {section.prompt && <pre className="mt-4 border-l-4 border-accent bg-surface p-4 text-sm leading-7">{section.prompt}</pre>}
              {section.creditExample && <CreditEstimate initial={section.creditExample} />}
              {guide.tutorialImages?.filter(({ sectionId }) => sectionId === section.id).map((image) => (
                <Figure image={image} key={image.src} />
              ))}
              {section.links && <ul className="mt-4 list-disc space-y-2 pl-5">{section.links.map(({ title, href, download }) => (
                <li key={href}>{download ? <a href={href} download>{title}</a> : <Link href={href}>{title}</Link>}</li>
              ))}</ul>}
            </section>
          ))}
          <section id="preguntas">
            <h2>Preguntas frecuentes</h2>
            <div className="mt-4 divide-y divide-rule border-y border-rule">
              {guide.faq.map(({ question, answer }) => (
                <details className="py-3" key={question}>
                  <summary className="cursor-pointer font-semibold">{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
          <section id="comparar" className="border border-rule bg-surface p-5">
            <h2>Comparativas y siguientes pasos</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5">{guide.comparisons.map(({ title, href }) => (
              <li key={href}><Link href={href}>{title}</Link></li>
            ))}</ul>
          </section>
          <section id="fuentes">
            <h2>Fuentes oficiales</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">{guide.sources.map(({ title, href }) => (
              <li key={href}><a href={href}>{title}</a></li>
            ))}</ul>
          </section>
        </div>
      </div>
    </div>
  );
}
