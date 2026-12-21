import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { resources } from "@/data/resources";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/recursos",
  title: "Recursos gratuitos de inteligencia artificial",
  description: "Calcula el coste de tokens de modelos de IA y prepara prompts en español con plantillas gratuitas.",
});

export default function ResourcesPage() {
  return (
    <section className="site-wrap py-10">
      <p className="kicker">Utilidades de AIAtlas</p>
      <h1 className="display-title mt-3 text-6xl sm:text-7xl">Recursos de IA</h1>
      <p className="mt-4 text-lg text-secondary">Herramientas gratuitas que funcionan en tu navegador.</p>
      <ul className="section-rule mt-9 grid gap-5 sm:grid-cols-2">
        {resources.map(({ href, title, description }) => (
          <li key={href}>
            <Link href={href} className="flex h-full items-start justify-between gap-4 border border-rule bg-surface p-5 hover:border-accent">
              <div><h2 className="font-display text-2xl font-semibold">{title}</h2><p className="mt-2 text-secondary">{description}</p></div>
              <ArrowUpRight aria-hidden="true" className="shrink-0 text-accent" />
            </Link>
          </li>
        ))}
      </ul>
      <aside aria-labelledby="investigaciones-recursos" className="mt-10 border border-rule bg-surface p-5">
        <h2 id="investigaciones-recursos" className="font-display text-2xl font-semibold">Investigaciones con los mismos datos</h2>
        <p className="mt-2 text-secondary">Diez análisis propios calculados con los precios y condiciones verificados que usan estas herramientas: coste anual, planes gratuitos, uso comercial, español y tarifas de API.</p>
        <Link href="/investigaciones" className="text-link mt-3 inline-block font-semibold">Ver las investigaciones</Link>
      </aside>
    </section>
  );
}
