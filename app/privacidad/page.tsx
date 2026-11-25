import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/privacidad",
  title: "Privacidad",
  description: "Información sobre la privacidad en AIAtlas, las consultas de contacto y la analítica opcional.",
});

export default function PrivacidadPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-7 text-zinc-300">
      <h1 className="text-3xl font-bold text-white sm:text-5xl">Privacidad en AIAtlas</h1>
      <h2 className="text-xl font-semibold text-white">Consultas por correo</h2>
      <p>Si escribes a AIAtlas, el correo incluye tu dirección y el contenido que decidas enviar. Usamos esa información para tramitar la consulta. Evita enviar información sensible o de terceros.</p>
      <h2 className="text-xl font-semibold text-white">Medición de visitas</h2>
      <p>Cuando está disponible y das tu permiso, Google Analytics ayuda a conocer qué páginas se visitan. Puedes cambiar esa decisión desde «Preferencias de cookies» en el pie de página.</p>
      <h2 className="text-xl font-semibold text-white">Consultas sobre tus datos</h2>
      <p>Usa la <Link className="text-violet-300 underline" href="/contacto">página de contacto</Link> para preguntar por tus datos o solicitar su acceso, rectificación o supresión.</p>
      <Link href="/cookies" className="inline-block text-violet-300 underline">Política de cookies</Link>
    </article>
  );
}
