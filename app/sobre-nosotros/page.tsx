import Link from "next/link";
import { founder } from "@/data/editorial";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/sobre-nosotros",
  title: "Sobre AIAtlas",
  description: "Conoce AIAtlas, un medio en español sobre inteligencia artificial, y cómo prepara sus noticias, guías y recursos.",
});

export default function SobreNosotrosPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-7 text-secondary">
      <h1 className="display-title text-4xl text-ink">Sobre AIAtlas</h1>
      <p>AIAtlas es un medio en español sobre inteligencia artificial. Seguimos los cambios que afectan a quienes usan estas herramientas para trabajar, estudiar y crear. Nuestras fichas explican qué puedes hacer con cada servicio, cuánto cuesta según la información disponible y cómo comprobar si te sirve.</p>
      <p>El proyecto lo fundó <Link href={founder.href} className="text-link">{founder.name}</Link>, responsable editorial de AIAtlas.</p>
      <h2 className="text-xl font-semibold text-ink">Cómo leer nuestras publicaciones</h2>
      <p>En las noticias indicamos de dónde sale cada anuncio y qué disponibilidad ha confirmado el proveedor. Las guías incluyen tareas pequeñas que puedes repetir. Cuando la Redacción ejecuta un ejercicio, describe la versión, el material y el resultado observado. Las fichas documentales incluyen instrucciones y criterios de revisión para que hagas tu propia comprobación.</p>
      <ul className="list-disc space-y-3 pl-5">
        <li><Link href="/autores" className="text-link">Quién está detrás de AIAtlas y quién firma el contenido</Link></li>
        <li><Link href="/politica-editorial#metodologia" className="text-link">Metodología de análisis de herramientas</Link></li>
        <li><Link href="/politica-editorial#correcciones" className="text-link">Política de correcciones</Link></li>
        <li><Link href="/contacto" className="text-link">Contacto</Link></li>
      </ul>
    </article>
  );
}
