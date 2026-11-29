import Link from "next/link";
import { getLegalNotice } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/privacidad",
  title: "Privacidad",
  description: "Información sobre la privacidad en AIAtlas, las consultas de contacto y la analítica opcional.",
});

function ProcessingDetails({ basis, recipients, retention, transfers }: {
  basis: string; recipients: string; retention: string; transfers: string;
}) {
  return (
    <dl className="space-y-2">
      <div><dt className="font-semibold text-ink">Base jurídica</dt><dd>{basis}</dd></div>
      <div><dt className="font-semibold text-ink">Destinatarios</dt><dd>{recipients}</dd></div>
      <div><dt className="font-semibold text-ink">Conservación</dt><dd>{retention}</dd></div>
      <div><dt className="font-semibold text-ink">Transferencias internacionales</dt><dd>{transfers}</dd></div>
    </dl>
  );
}

export default function PrivacidadPage() {
  const notice = getLegalNotice();
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-7 text-secondary">
      <h1 className="text-3xl font-bold text-ink sm:text-5xl">Privacidad en AIAtlas</h1>
      {notice && (
        <>
          <h2 className="text-xl font-semibold text-ink">Responsable del tratamiento</h2>
          <p>{notice.operator.name}. Puedes escribir a <a href={`mailto:${notice.operator.email}`} className="text-link break-all">{notice.operator.email}</a> o consultar su domicilio en el <Link href="/terminos#titularidad" className="text-link">aviso legal</Link>.</p>
        </>
      )}
      <h2 className="text-xl font-semibold text-ink">Consultas por correo</h2>
      <p>Si escribes a AIAtlas, el correo incluye tu dirección y el contenido que decidas enviar. Usamos esa información para tramitar la consulta. Evita enviar información sensible o de terceros.</p>
      {notice && <ProcessingDetails {...notice.contact} />}
      {notice?.hosting && (
        <>
          <h2 className="text-xl font-semibold text-ink">Alojamiento del sitio</h2>
          <p>{notice.hosting.purpose}</p>
          <ProcessingDetails {...notice.hosting} />
        </>
      )}
      <h2 className="text-xl font-semibold text-ink">Medición de visitas</h2>
      <p>Si la medición está configurada y das tu permiso, Google Analytics registra el uso del sitio. Los eventos de vista que envía AIAtlas contienen la ruta visitada y excluyen los parámetros, como el texto que escribes en el buscador. Puedes cambiar tu elección desde «Preferencias de cookies» en el pie de página.</p>
      {notice?.analytics && <ProcessingDetails {...notice.analytics} basis="Tu consentimiento, que puedes retirar desde las preferencias de cookies." />}
      <h2 className="text-xl font-semibold text-ink">Consultas sobre tus datos</h2>
      <p>Puedes solicitar acceso, rectificación, supresión, limitación, oposición o portabilidad cuando procedan. {notice
        ? <a href={`mailto:${notice.operator.email}`} className="text-link">Escribe al responsable del tratamiento</a>
        : <Link className="text-link" href="/contacto">Contacta con AIAtlas</Link>}. Si retiras el consentimiento, la retirada se aplica a partir de ese momento. También puedes <a href="https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos" className="text-link">consultar tus derechos y cómo reclamar ante la AEPD</a>.</p>
      <Link href="/cookies" className="inline-block text-accent underline">Política de cookies</Link>
    </article>
  );
}
