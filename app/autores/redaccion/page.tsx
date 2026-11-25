import Link from "next/link";
import { newsroom } from "@/data/editorial";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: newsroom.href,
  title: newsroom.name,
  description: "Firma editorial de AIAtlas, con noticias, explicaciones y guías prácticas sobre inteligencia artificial en español.",
});

export default function RedaccionPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-7 text-secondary">
      <h1 className="display-title text-4xl text-ink">{newsroom.name}</h1>
      <p>La Redacción de AIAtlas es la firma colectiva de las noticias, guías y fichas que llevan su nombre. Cada pieza documenta sus fuentes, fotografías y ejercicios. Las notas de prueba indican qué se ejecutó y en qué condiciones.</p>
      <p>La fecha de revisión de una ficha indica cuándo se contrastó su contenido. En las noticias, la fecha del anuncio identifica cuándo el proveedor comunicó el cambio. Si encuentras una omisión o un dato incorrecto, puedes enviar la URL y una fuente para que la Redacción lo revise.</p>
      <ul className="list-disc space-y-3 pl-5">
        <li><Link href="/noticias" className="text-link">Noticias de la Redacción</Link></li>
        <li><Link href="/blog" className="text-link">Guías de la Redacción</Link></li>
        <li><Link href="/politica-editorial" className="text-link">Política editorial</Link></li>
        <li><Link href="/autores" className="text-link">Autores y responsabilidad editorial</Link></li>
        <li><Link href="/contacto" className="text-link">Enviar una corrección</Link></li>
      </ul>
    </article>
  );
}
