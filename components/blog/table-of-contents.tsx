import type { Section } from "@/data/editorial";

export default function TableOfContents({ sections }: { sections: Section[] }) {
  return (
    <nav aria-label="En este artículo" className="border-y border-rule py-4">
      <h2 className="font-semibold">En este artículo</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
        {sections.map(({ id, heading }) => <li key={id}><a className="text-link" href={`#${id}`}>{heading}</a></li>)}
      </ol>
    </nav>
  );
}
