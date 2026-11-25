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
      <h1 className="display-title text-5xl text-ink sm:text-6xl">Política editorial</h1>
      <p>La Redacción de AIAtlas es la firma colectiva del portal. Publica noticias y guías en español para explicar qué ha cambiado, qué puedes probar y cómo comprobar el resultado.</p>
      <h2 className="text-xl font-semibold text-ink">Fuentes y pruebas</h2>
      <p>Cada noticia enlaza el anuncio o documento original y distingue los hechos comunicados de su análisis. Al publicar una prueba propia, indicamos la fecha, el modelo o plan, el encargo, los criterios y los límites observados. Las propuestas de prueba explican qué puedes comparar por tu cuenta.</p>
      <h2 className="text-xl font-semibold text-ink">Correcciones</h2>
      <p>Si encuentras un error, <Link href="/contacto" className="text-accent underline">envía la URL y el dato que debemos revisar</Link>. Una corrección sustancial se indica con una actualización fechada y una explicación del cambio cuando resulte útil.</p>
      <h2 className="text-xl font-semibold text-ink">Afiliación</h2>
      <p>Si incorporamos enlaces de afiliación, identificaremos esos enlaces en el contenido y explicaremos cuándo podemos recibir una comisión.</p>
      <p>Si se acepta un patrocinio, se identificará junto al contenido. Las comisiones y los patrocinios no forman parte de los criterios para evaluar una herramienta.</p>
    </article>
  );
}
