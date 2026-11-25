import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-3xl font-bold">Página no encontrada</h1>
      <p className="mt-4 text-zinc-300">Puedes seguir explorando desde la portada o buscar una ficha en el directorio.</p>
      <div className="mt-6 flex flex-wrap gap-5">
        <Link href="/" className="text-violet-300 underline">Ir a la portada</Link>
        <Link href="/herramientas" className="text-violet-300 underline">Buscar herramientas</Link>
      </div>
    </section>
  );
}
