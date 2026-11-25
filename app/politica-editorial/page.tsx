import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/politica-editorial",
  title: "Política editorial",
  description: "Consulta cómo AIAtlas documenta sus fuentes, propone comparaciones y corrige los artículos.",
});

export default function PoliticaEditorialPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-7 text-secondary">
      <h1 className="display-title text-4xl text-ink">Política editorial</h1>
      <p>La <Link href="/autores/redaccion" className="text-link">Redacción de AIAtlas</Link> es la firma colectiva del portal. Publica noticias y guías en español para explicar qué ha cambiado, qué puedes probar y cómo comprobar el resultado.</p>
      <h2 id="metodologia" className="text-xl font-semibold text-ink">Metodología de análisis</h2>
      <p>Cada noticia enlaza el documento original y distingue lo que comunicó el proveedor del análisis de sus efectos. En las fichas consultamos la documentación de funciones y precios. Indicamos país o moneda, unidad de consumo y periodo cuando podemos verificarlos.</p>
      <p>En una prueba de producto usamos una entrada que se pueda compartir y fijamos criterios antes de ejecutarla. Registramos fecha, versión o plan, condiciones, resultado y límites del ensayo. Una revisión documental incluye fuentes y puede proponer un protocolo. En ese caso indicamos qué parte queda por ejecutar. Los ejemplos hipotéticos se identifican como tales.</p>
      <h2 id="correcciones" className="text-xl font-semibold text-ink">Correcciones</h2>
      <p>Si encuentras un error, <Link href="/contacto" className="text-link">envía la URL, el dato que debemos revisar y una fuente</Link>. La Redacción contrasta el aviso y corrige el texto y las fichas afectadas. Una corrección sustancial lleva fecha y explica qué cambió. Conservamos la fecha original de publicación.</p>
      <h2 className="text-xl font-semibold text-ink">Afiliación</h2>
      <p>Si incorporamos enlaces de afiliación, identificaremos esos enlaces en el contenido y explicaremos cuándo podemos recibir una comisión.</p>
      <p>Si se acepta un patrocinio, se identificará junto al contenido. Las comisiones y los patrocinios no forman parte de los criterios para evaluar una herramienta.</p>
    </article>
  );
}
