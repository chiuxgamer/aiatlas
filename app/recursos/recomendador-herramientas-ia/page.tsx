import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ToolRecommender } from "@/components/resources/tool-recommender";
import { liteTools } from "@/lib/tool-lite";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/recursos/recomendador-herramientas-ia",
  title: "Recomendador de herramientas de IA por perfil y presupuesto",
  description: "Elige tu perfil, la tarea y el presupuesto y consulta qué fichas del catálogo de AIAtlas encajan, con el motivo de cada coincidencia.",
});

export default function Page() {
  return (
    <div className="site-wrap max-w-5xl py-10">
      <Breadcrumb schema items={[{ label: "Inicio", href: "/" }, { label: "Recursos", href: "/recursos" }, { label: "Recomendador" }]} />
      <p className="kicker">Recomendador</p>
      <h1 className="display-title mt-3 text-5xl sm:text-7xl">Recomendador de herramientas de IA</h1>
      <p className="mt-4 text-lg text-secondary">Filtra el catálogo por perfil, tarea y presupuesto. Cada resultado explica por qué aparece.</p>
      <div className="section-rule mt-8"><ToolRecommender tools={liteTools} /></div>
      <section className="article-content mt-9 border-t border-rule pt-6">
        <h2>Qué hace y qué no hace</h2>
        <p>El recomendador cruza el perfil y las palabras de tu tarea con los campos de cada ficha: público indicado, casos de uso, categoría y descripción. No es una clasificación de calidad ni mide el rendimiento de las herramientas. Para decidir, abre la ficha y prueba con un caso que puedas comprobar.</p>
        <p>«Plan gratuito verificado» significa que AIAtlas ha contrastado el plan con una fuente oficial y muestra la fecha. «Gratis o freemium según el catálogo» incluye fichas cuya modalidad no hemos contrastado todavía. Consulta cómo seleccionamos en la <Link href="/politica-editorial">política editorial</Link>.</p>
      </section>
    </div>
  );
}
