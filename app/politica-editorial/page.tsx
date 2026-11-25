import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/politica-editorial",
  title: "Política editorial",
  description: "Consulta cómo AIAtlas documenta sus fuentes, propone comparaciones y corrige los artículos.",
});

export default function PoliticaEditorialPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-7 text-zinc-300">
      <h1 className="text-3xl font-bold text-white sm:text-5xl">Política editorial</h1>
      <p>AIAtlas publica guías en español para ayudarte a decidir qué tarea merece probar con IA y cómo comprobar el resultado.</p>
      <h2 className="text-xl font-semibold text-white">Fuentes y pruebas</h2>
      <p>Un anuncio se atribuye a su fuente. Al publicar una prueba propia, indicamos la fecha, el modelo o plan, el encargo, los criterios y los límites observados. Las propuestas de prueba explican qué puedes comparar por tu cuenta.</p>
      <h2 className="text-xl font-semibold text-white">Correcciones</h2>
      <p>Si encuentras un error, <Link href="/contacto" className="text-violet-300 underline">envía la URL y el dato que debemos revisar</Link>. Las guías muestran la fecha de la última revisión editorial cuando corresponde.</p>
      <h2 className="text-xl font-semibold text-white">Afiliación</h2>
      <p>Si incorporamos enlaces de afiliación, identificaremos esos enlaces en el contenido y explicaremos cuándo podemos recibir una comisión.</p>
    </article>
  );
}
