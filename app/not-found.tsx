import Link from "next/link";

export default function NotFound() {
  return (
    <section className="site-wrap py-16 sm:py-24">
      <p className="kicker">Error 404</p>
      <h1 className="display-title mt-3 text-5xl sm:text-7xl">Página no encontrada</h1>
      <p className="mt-5 max-w-xl text-lg text-secondary">Busca por título o por herramienta, o vuelve a la portada para ver las últimas publicaciones.</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Link href="/buscar" className="primary-button">Buscar en AIAtlas</Link>
        <Link href="/" className="text-link">Volver a la portada</Link>
      </div>
    </section>
  );
}
