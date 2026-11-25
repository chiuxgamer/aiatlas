import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/cookies",
  title: "Política de cookies",
  description: "Consulta qué preferencias guarda AIAtlas y cómo aceptar, rechazar o retirar el consentimiento de analítica.",
});

export default function CookiesPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-7 text-secondary">
      <h1 className="text-3xl font-bold text-ink sm:text-5xl">Política de cookies</h1>
      <p>La cookie <code>aiatlas-analytics-v1</code> guarda tu elección durante 12 meses en este sitio.</p>
      <h2 className="text-xl font-semibold text-ink">Analítica opcional</h2>
      <p>Cuando Google Analytics está configurado, solo se carga si eliges «Aceptar analítica». Puede guardar las cookies <code>_ga</code> y <code>_ga_*</code> para distinguir visitas y medir el uso del sitio. AIAtlas configura esas cookies con una duración máxima de 12 meses desde su creación, sin renovarlas con cada visita.</p>
      <p>Abre «Preferencias de cookies» en el pie de página para cambiar tu decisión. Si retiras el permiso, AIAtlas elimina sus cookies de analítica accesibles desde este dominio y vuelve a cargar la página sin el servicio.</p>
      <h2 className="text-xl font-semibold text-ink">Publicidad</h2>
      <p>Actualmente AIAtlas mantiene desactivada la carga de publicidad.</p>
      <Link href="/privacidad" className="inline-block text-accent underline">Política de privacidad</Link>
    </article>
  );
}
