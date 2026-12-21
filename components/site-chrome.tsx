import Link from "next/link";
import { Search } from "lucide-react";

const links = [
  ["/noticias", "Noticias"],
  ["/blog", "Guías"],
  ["/comparativas", "Comparativas"],
  ["/herramientas", "Directorio"],
  ["/recursos", "Recursos"],
];

export function Brand() {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center gap-2.5">
      <span className="brand-mark" aria-hidden="true">A</span>
      <span className="font-display text-[1.8rem] leading-none font-extrabold tracking-[-.07em]">AIAtlas<span className="text-accent">.</span></span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-rule bg-surface">
      <div className="site-wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-3 sm:py-4">
        <Brand />
        <nav className="order-3 w-full border-t border-rule pt-1 lg:order-2 lg:w-auto lg:border-0 lg:pt-0" aria-label="Navegación principal">
          <ul className="flex flex-wrap gap-x-3 text-[.82rem] font-semibold sm:gap-x-7 sm:text-sm">
            {links.map(([href, label]) => (
              <li key={href}><Link className="flex min-h-11 items-center hover:text-accent hover:underline" href={href}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <Link href="/buscar" className="order-2 inline-flex min-h-11 items-center gap-2 rounded-lg border border-rule bg-paper px-3 text-sm font-semibold hover:text-accent lg:order-3">
          <Search size={17} aria-hidden="true" /> Buscar
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter({ children }: { children: React.ReactNode }) {
  return (
    <footer className="mt-16 border-t-2 border-ink bg-surface">
      <div className="site-wrap grid gap-8 py-10 sm:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Brand />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-secondary">Actualidad, criterio y recursos para entender la inteligencia artificial en español.</p>
          <p className="mt-4 text-sm text-muted">© {new Date().getFullYear()} AIAtlas</p>
        </div>
        <nav aria-label="Explorar AIAtlas">
          <h2 className="mb-2 text-sm font-bold">Explorar</h2>
          <ul className="text-sm text-secondary">
            {[...links, ["/investigaciones", "Investigaciones"], ["/rankings", "Selecciones por tarea"]].map(([href, label]) => (
              <li key={href}><Link href={href} className="inline-flex min-h-9 items-center hover:text-accent hover:underline">{label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Información del sitio">
          <h2 className="mb-2 text-sm font-bold">AIAtlas</h2>
          <ul className="text-sm text-secondary">
            {[
              ["/sobre-nosotros", "Sobre AIAtlas"],
              ["/autores", "Autores"],
              ["/politica-editorial", "Política editorial"],
              ["/contacto", "Contacto y correcciones"],
              ["/privacidad", "Privacidad"],
              ["/cookies", "Cookies"],
              ["/terminos", "Términos y aviso legal"],
            ].map(([href, label]) => (
              <li key={href}><Link href={href} className="inline-flex min-h-9 items-center hover:text-accent hover:underline">{label}</Link></li>
            ))}
          </ul>
          {children}
        </nav>
      </div>
    </footer>
  );
}
