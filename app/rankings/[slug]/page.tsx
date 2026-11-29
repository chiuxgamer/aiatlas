import Link from "next/link";
import { notFound } from "next/navigation";
import { rankings } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { getToolsByBestFor } from "@/lib/tools";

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
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mt-4 text-secondary">{description}</p>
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
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          <Link className="text-accent underline" href="/blog/mejor-ia-para-estudiar">Tutorial para estudiar con IA</Link>
          <Link className="text-accent underline" href="/app/mejor-ia-para-estudiar">Qué IA usar según la tarea</Link>
        </div>
      )}
      {slug === "trabajo" && <h2 className="mt-10 text-2xl font-semibold">Más herramientas del catálogo</h2>}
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
