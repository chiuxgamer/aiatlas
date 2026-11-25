import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/cookies",
  title: "Política de cookies",
  description: "Consulta qué preferencias guarda AIAtlas y cómo aceptar, rechazar o retirar el consentimiento de analítica.",
});

export default function CookiesPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-7 text-zinc-300">
      <h1 className="text-3xl font-bold text-white sm:text-5xl">Política de cookies</h1>
      <p>La cookie <code>aiatlas-analytics-v1</code> guarda tu elección durante 12 meses en este sitio.</p>
      <h2 className="text-xl font-semibold text-white">Analítica opcional</h2>
      <p>Cuando Google Analytics está configurado, solo se carga si eliges «Aceptar analítica». Puede guardar las cookies <code>_ga</code> y <code>_ga_*</code> para medir visitas y uso del sitio.</p>
      <p>Abre «Preferencias de cookies» en el pie de página para cambiar tu decisión. Si retiras el permiso, AIAtlas elimina sus cookies de analítica accesibles desde este dominio y vuelve a cargar la página sin el servicio.</p>
      <h2 className="text-xl font-semibold text-white">Publicidad</h2>
      <p>Actualmente AIAtlas mantiene desactivada la carga de publicidad.</p>
      <Link href="/privacidad" className="inline-block text-violet-300 underline">Política de privacidad</Link>
    </article>
  );
}
