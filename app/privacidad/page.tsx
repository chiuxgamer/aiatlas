import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/privacidad",
  title: "Privacidad",
  description: "Información sobre la privacidad en AIAtlas, las consultas de contacto y la analítica opcional.",
});

export default function PrivacidadPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-7 text-secondary">
      <h1 className="text-3xl font-bold text-ink sm:text-5xl">Privacidad en AIAtlas</h1>
      <h2 className="text-xl font-semibold text-ink">Consultas por correo</h2>
      <p>Si escribes a AIAtlas, el correo incluye tu dirección y el contenido que decidas enviar. Usamos esa información para tramitar la consulta. Evita enviar información sensible o de terceros.</p>
      <h2 className="text-xl font-semibold text-ink">Medición de visitas</h2>
      <p>Si la medición está configurada y das tu permiso, Google Analytics registra el uso del sitio. Los eventos de vista que envía AIAtlas contienen la ruta visitada y excluyen los parámetros, como el texto que escribes en el buscador. Puedes cambiar tu elección desde «Preferencias de cookies» en el pie de página.</p>
      <h2 className="text-xl font-semibold text-ink">Consultas sobre tus datos</h2>
      <p>Usa la <Link className="text-accent underline" href="/contacto">página de contacto</Link> para preguntar por tus datos o solicitar su acceso, rectificación o supresión.</p>
      <Link href="/cookies" className="inline-block text-accent underline">Política de cookies</Link>
    </article>
  );
}
