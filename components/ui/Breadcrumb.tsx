import Link from "next/link";
import { JsonLd } from "@/components/ui/json-ld";
import { siteUrl } from "@/lib/seo";

type BreadcrumbProps = {
  items: {
    label: string;
    href?: string;
  }[];
  /** Emite BreadcrumbList con los mismos elementos visibles. No activarlo si la página ya lo declara. */
  schema?: boolean;
};

export function Breadcrumb({ items, schema = false }: BreadcrumbProps) {
  return (
    <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-muted">
      {schema && <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.label, ...(item.href && { item: siteUrl + item.href }) })),
      }} />}
      <ol className="flex flex-wrap items-center gap-x-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href ? (
              <Link
                href={item.href}
                className="inline-flex min-h-6 items-center transition hover:text-ink"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}

            {index < items.length - 1 && (
              <span aria-hidden="true">/</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
