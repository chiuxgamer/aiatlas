import { Breadcrumb } from "@/components/ui/Breadcrumb";
import Link from "next/link";
import { notFound } from "next/navigation";
import { rankings } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { getToolsByBestFor } from "@/lib/tools";
import { taskGuides } from "@/data/task-guides";
import { TaskPracticeSection, VerifiedToolTable } from "@/components/tool/verified-tool-table";

type Props = { params: Promise<{ slug: string }> };

function getRanking(slug: string) {
  const tools = getToolsByBestFor(slug);
  if (!tools.length) notFound();
  const entry = rankings.find((ranking) => ranking.slug === slug);
  return {
    tools,
    title: entry?.title ?? `Herramientas de IA para ${slug}`,
    description: entry?.description ?? `Selección de herramientas de IA del catálogo de AIAtlas para ${slug}.`,
  };
}

export function generateStaticParams() {
  return rankings.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return pageMetadata({ path: `/rankings/${encodeURIComponent(slug)}`, ...getRanking(slug) });
}

const workTasks = [
  { title: "Preparar correos y borradores", href: "/herramienta/gemini", name: "Google Gemini", check: "Prueba con una solicitud ficticia. Comprueba que el borrador respeta las fechas y hace explícita la información que falta." },
  { title: "Consultar documentos con referencias", href: "/herramienta/notebooklm", name: "NotebookLM", check: "Pide dos datos presentes y otro ausente. Abre las citas y revisa que respalden cada afirmación." },
  { title: "Convertir un esquema en diapositivas", href: "/herramienta/gamma", name: "Gamma", check: "Parte de cuatro mensajes clave. Examina el documento exportado en el formato que usarás para presentar." },
  { title: "Clasificar tareas repetitivas", href: "/herramienta/n8n", name: "n8n", check: "Define una regla y prueba los casos a ambos lados del límite antes de conectar una aplicación." },
];

export default async function RankingPage({ params }: Props) {
  const { slug } = await params;
  const { title, description, tools } = getRanking(slug);

  return (
    <section className="mx-auto max-w-5xl px-5 py-12">
      <Breadcrumb schema items={[{ label: "Inicio", href: "/" }, { label: "Rankings", href: "/rankings" }, { label: title }]} />
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mt-4 text-secondary">{description}</p>
      {slug === "trabajo" && (
        <p className="mt-4 text-secondary">
          Esta página trata de herramientas para el trabajo profesional. Si buscas IA para trabajos de clase, consulta <Link href="/rankings/estudiar" className="text-link">IA para estudiar y trabajos académicos</Link>.
        </p>
      )}
      {slug === "trabajo" && (
        <section aria-labelledby="tareas-trabajo" className="mt-8">
          <h2 id="tareas-trabajo" className="text-2xl font-semibold">Qué probar según la tarea</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {workTasks.map(({ title, href, name, check }) => (
              <li key={href} className="border border-rule bg-surface p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-secondary">{check}</p>
                <Link href={href} className="text-link mt-3 inline-flex min-h-9 items-center font-semibold">{name}</Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-secondary">
            Si vas a evaluar dos asistentes con el mismo documento, usa el <Link href="/comparativas/chatgpt-vs-claude" className="text-link">ejercicio de resumen y citas</Link>.
            {" "}Puedes adaptar el encargo en el <Link href="/recursos/generador-prompts" className="text-link">generador de prompts</Link>.
          </p>
        </section>
      )}
      {slug === "estudiar" && (
        <section aria-labelledby="trabajos-academicos" className="mt-8 border-y border-rule py-6">
          <h2 id="trabajos-academicos" className="text-2xl font-semibold">IA en trabajos académicos: documenta su uso</h2>
          <p className="mt-3 leading-7 text-secondary">
            Antes de elegir herramienta, comprueba qué permite tu centro y qué te pide tu profesorado. Como ejemplo de una universidad, la guía de la EHU explica que la forma correcta de documentar la IA depende del papel que haya tenido en el trabajo.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-secondary">
            <li><strong className="text-ink">Uso generativo</strong> (la IA crea o reescribe contenido que aparece en el trabajo): la guía indica citarla como software en estilo APA y declarar su uso de forma explícita.</li>
            <li><strong className="text-ink">Uso auxiliar</strong> (traducción, corrección, mejora de estilo): la IA transforma contenido que ya existía y la guía lo trata aparte, con el ejemplo de un traductor automático.</li>
            <li><strong className="text-ink">Tres maneras de dejar constancia</strong>: incluir el prompt en el texto, adjuntar la conversación en un anexo con fecha de consulta, herramienta, prompts, respuestas y una declaración, o compartir un enlace si la plataforma lo permite. Los enlaces pueden caducar.</li>
            <li><strong className="text-ink">Guarda tus conversaciones</strong>: según la guía, algunas plataformas no permiten recuperarlas y, si las borras, desaparecen para siempre.</li>
            <li><strong className="text-ink">Revisa siempre el resultado</strong>: la guía recuerda que las versiones cambian, que la IA puede inventar referencias y que no ofrece trazabilidad de sus fuentes reales, por lo que hay que complementarla con revisión crítica y bibliografía.</li>
          </ul>
          <p className="mt-4 text-sm text-secondary">
            Fuente: <a className="text-link" href="https://www.ehu.eus/es/web/adimen-artifiziala/c%C3%B3mo-citar-el-uso-de-la-ia-generativa1" rel="noopener">EHU · Cómo citar el uso de la IA generativa</a>, leída el 29 de noviembre de 2026. La página no indica su fecha de publicación. Las normas de tu universidad pueden ser distintas.
          </p>
        </section>
      )}
      {slug === "estudiar" && (
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          <Link className="text-accent underline" href="/blog/mejor-ia-para-estudiar">Tutorial para estudiar con IA</Link>
          <Link className="text-accent underline" href="/app/mejor-ia-para-estudiar">Qué IA usar según la tarea</Link>
          <Link className="text-accent underline" href="/blog/mejores-ia-gratis">Planes gratuitos y sus límites</Link>
          <Link className="text-accent underline" href="/recursos/recomendador-herramientas-ia">Recomendador por perfil y presupuesto</Link>
        </div>
      )}
      {(slug === "escribir" || slug === "programar") && <VerifiedToolTable guide={taskGuides[slug]} caption={`Datos verificados de herramientas de ${title}`} />}
      {(slug === "escribir" || slug === "programar") && <TaskPracticeSection guide={taskGuides[slug]} />}
      {slug === "trabajo" && <h2 className="mt-10 text-2xl font-semibold">Más herramientas del catálogo</h2>}
      <section aria-labelledby="metodologia-seleccion" className="mt-8 rounded-lg border border-rule bg-surface p-5 text-sm leading-6 text-secondary">
        <h2 id="metodologia-seleccion" className="text-lg font-semibold text-ink">Cómo se forma esta selección</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Aparecen las fichas del catálogo cuyo campo «indicada para» incluye «{slug}». Ese campo describe el uso que el propio proveedor anuncia o que recoge la ficha.</li>
          <li>El orden es alfabético. No hay puntuaciones ni posiciones: AIAtlas no ha probado estas herramientas con cuentas propias, salvo n8n y ComfyUI, que constan por separado en sus fichas.</li>
          <li>Ninguna ficha paga por aparecer ni por su posición. No hay enlaces de afiliación activos.</li>
          <li>Para decidir, usa los datos verificables: precios con fuente y fecha, límites del plan gratuito, privacidad y condiciones comerciales. Están en cada ficha y en el <Link className="text-link" href="/recursos/comparador-herramientas-ia">comparador</Link>.</li>
        </ul>
      </section>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {[...tools].sort((a, b) => a.name.localeCompare(b.name, "es")).map((tool) => (
          <li key={tool.slug}>
            <Link href={`/herramienta/${tool.slug}`} className="block h-full rounded-xl border border-rule p-5 hover:border-accent">
              {slug === "trabajo" ? <h3 className="text-xl font-semibold">{tool.name}</h3> : <h2 className="text-xl font-semibold">{tool.name}</h2>}
              <p className="mt-2 text-secondary">{tool.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
