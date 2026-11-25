"use client";

import Link from "next/link";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <section className="site-wrap py-16" aria-labelledby="error-title">
      <h1 id="error-title" className="display-title text-5xl">La página no se pudo cargar</h1>
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <button onClick={retry} className="primary-button">Volver a intentarlo</button>
        <Link href="/" className="text-link">Ir a la portada</Link>
      </div>
    </section>
  );
}
