import Link from "next/link";
import { RightsMatrix } from "@/components/resources/rights-matrix";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { matrixRows } from "@/lib/rights-matrix";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/recursos/derechos-y-privacidad-ia",
  title: "Privacidad y derechos de uso en herramientas de IA",
  description: `Filtra ${matrixRows.length} herramientas de IA según si entrenan con tus datos y de quién es el resultado, con la frase de cada ficha, su fecha y lo que no consta.`,
});

export default function Page() {
  const count = (status: string) => matrixRows.filter((row) => row.training === status).length;
  return (
    <div className="site-wrap py-10">
      <Breadcrumb schema items={[{ label: "Inicio", href: "/" }, { label: "Recursos", href: "/recursos" }, { label: "Privacidad y derechos" }]} />
      <p className="kicker">Tabla de consulta</p>
      <h1 className="display-title mt-3 max-w-4xl text-4xl sm:text-6xl">¿Entrenan con lo que subes? ¿De quién es lo que generas?</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-secondary">
        {matrixRows.length} herramientas con ficha u hoja de decisión, clasificadas con los mismos criterios. En {count("no-consta")} no pudimos saber si usan tus contenidos para entrenar, y en {count("sin-exclusion")} pueden usarlos sin que conste cómo excluirte.
      </p>
      <div className="mt-8"><RightsMatrix rows={matrixRows} /></div>
      <section className="article-content mt-12 max-w-3xl border-t border-rule pt-6">
        <h2>Cómo leer la tabla</h2>
        <p>Cada fila resume la ficha o la hoja de decisión de la herramienta: la frase bajo la etiqueta es la que aparece allí, junto a las páginas oficiales enlazadas. La etiqueta es una clasificación de AIAtlas, no una afirmación del proveedor.</p>
        <h2>Qué no sabemos</h2>
        <p>No hemos probado las herramientas con cuentas propias ni comprobado que las opciones de exclusión funcionen. Las condiciones de empresa, API y consumo pueden diferir. «No consta» significa que la página leída no lo indica o no se pudo leer: no es un permiso ni una prohibición.</p>
        <h2>Antes de subir material sensible</h2>
        <p>Abre la ficha, sigue el enlace a la política vigente y busca tu plan concreto. Si el dato decisivo no aparece, pregunta al proveedor por escrito. Esto no es asesoramiento jurídico.</p>
        <p>Relacionado: <Link href="/investigaciones/derechos-de-uso-comercial-herramientas-ia">investigación sobre derechos de uso comercial</Link>, <Link href="/comparativas">comparativas por decisión</Link> y <Link href="/politica-editorial#metodologia">metodología editorial</Link>.</p>
      </section>
    </div>
  );
}
