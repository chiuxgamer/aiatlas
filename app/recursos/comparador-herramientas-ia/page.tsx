import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ToolComparator } from "@/components/resources/tool-comparator";
import { liteTools } from "@/lib/tool-lite";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/recursos/comparador-herramientas-ia",
  title: "Comparador de herramientas de IA",
  description: "Compara hasta tres herramientas de IA del catálogo de AIAtlas: precio, plan gratuito verificado, plataformas, ventajas y limitaciones.",
});

export default function Page() {
  return (
    <div className="site-wrap max-w-5xl py-10">
      <Breadcrumb schema items={[{ label: "Inicio", href: "/" }, { label: "Recursos", href: "/recursos" }, { label: "Comparador" }]} />
      <p className="kicker">Comparador</p>
      <h1 className="display-title mt-3 text-5xl sm:text-7xl">Comparador de herramientas de IA</h1>
      <p className="mt-4 text-lg text-secondary">Elige hasta tres herramientas y compara sus datos lado a lado, con la fuente del plan gratuito cuando está verificado.</p>
      <div className="section-rule mt-8"><ToolComparator tools={liteTools} initial={["chatgpt", "claude", "gemini"]} /></div>
      <section className="article-content mt-9 border-t border-rule pt-6">
        <h2>Cómo leer la tabla</h2>
        <p>Los datos proceden de las fichas de AIAtlas. «Plan gratuito verificado» se muestra solo cuando contrastamos el acceso con una fuente oficial; el resto de filas son el resumen editorial de la ficha y pueden haber cambiado. La tabla no puntúa ni ordena herramientas: lo que importa es tu caso de uso. Para decidir con más contexto, consulta las <Link href="/comparativas">comparativas</Link>.</p>
      </section>
    </div>
  );
}
