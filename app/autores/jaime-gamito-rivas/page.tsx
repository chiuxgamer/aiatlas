import Link from "next/link";
import { JsonLd } from "@/components/ui/json-ld";
import { founder, newsroom } from "@/data/editorial";
import { pageMetadata, siteUrl } from "@/lib/seo";

export const metadata = pageMetadata({
  path: founder.href,
  title: `${founder.name}, fundador de AIAtlas`,
  description: "Jaime Gamito Rivas, fundador y responsable editorial de AIAtlas: quién es, qué piezas firma y cómo trabaja la redacción.",
});

export default function FounderPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-7 text-secondary">
      <JsonLd data={{
        "@type": "ProfilePage",
        mainEntity: {
          "@type": "Person",
          "@id": `${siteUrl}${founder.href}#persona`,
          name: founder.name,
          description: founder.bio,
          jobTitle: "Fundador y responsable editorial de AIAtlas",
          url: siteUrl + founder.href,
        },
      }} />
      <h1 className="display-title text-4xl text-ink">{founder.name}</h1>
      <p>{founder.bio}</p>
      <h2 className="text-xl font-semibold text-ink">Por qué nació AIAtlas</h2>
      <p>AIAtlas nació para ayudar a elegir herramientas en un mercado en el que cambian rápido los nombres, los precios y las funciones. El interés de Jaime por la inteligencia artificial, la tecnología y el emprendimiento orienta preguntas como qué problema resuelve una herramienta, cuánto cuesta incorporarla y qué trabajo queda por hacer después de usarla.</p>
      <h2 className="text-xl font-semibold text-ink">Cómo trabaja el medio</h2>
      <p>Las noticias parten de anuncios, documentación y otras fuentes primarias. La Redacción contrasta la fecha y el alcance de cada anuncio, e identifica por separado su análisis. Para las herramientas, consulta condiciones y precios y describe una tarea con criterios de evaluación. Cuando el equipo ejecuta la prueba, publica el procedimiento y sus límites.</p>
      <h2 className="text-xl font-semibold text-ink">Responsabilidad editorial y firmas</h2>
      <p>Jaime es responsable editorial del proyecto. La firma que figura en cada pieza identifica su autoría. La responsabilidad editorial no acredita la intervención personal del fundador en una revisión o ensayo concreto. Puedes consultar el <Link href={newsroom.href} className="text-link">perfil de la Redacción</Link> y la <Link href="/politica-editorial#metodologia" className="text-link">metodología de análisis</Link>.</p>
      <p>Si encuentras un error, <Link href="/contacto" className="text-link">envía la URL y una referencia para contrastarlo</Link>. La <Link href="/politica-editorial#correcciones" className="text-link">política de correcciones</Link> explica cómo se registran los cambios.</p>
    </article>
  );
}
