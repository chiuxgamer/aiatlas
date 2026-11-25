import Link from "next/link";
import type { Metadata } from "next";
import { CookieConsent } from "@/components/cookie-consent";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AIAtlas",
  verification: { google: "YpsRdVN3yEN1f_fwNYUDoCVff-YYxPLmerkzjFwX8yg" },
};

const links = [
  ["/blog", "Guías"],
  ["/comparativas", "Comparativas"],
  ["/herramientas", "Herramientas"],
  ["/rankings", "Rankings"],
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:m-3 focus:self-start focus:rounded focus:bg-zinc-800 focus:p-3">
          Saltar al contenido
        </a>
        <header className="border-b border-white/10">
          <nav aria-label="Navegación principal" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-7 gap-y-2 px-5 py-3 sm:justify-between">
            <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-xl font-bold">
              <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-violet-700 text-xs text-white">AI</span>
              <span>AI<span className="text-violet-400">Atlas</span></span>
            </Link>
            <ul className="flex flex-wrap gap-x-4 text-sm text-zinc-300 sm:gap-x-6">
              {links.map(([href, label]) => (
                <li key={href}><Link className="inline-flex min-h-11 items-center hover:text-white" href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>
        </header>

        <main id="contenido" tabIndex={-1} className="flex-1">{children}</main>

        <footer className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-5 py-8">
            <nav aria-label="Información del sitio">
              <ul className="flex flex-wrap gap-x-5 text-sm text-zinc-300">
                {[
                  ["/politica-editorial", "Política editorial"],
                  ["/privacidad", "Privacidad"],
                  ["/cookies", "Cookies"],
                  ["/terminos", "Términos"],
                  ["/contacto", "Contacto"],
                ].map(([href, label]) => (
                  <li key={href}><Link href={href} className="inline-flex min-h-11 items-center hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </nav>
            <CookieConsent analyticsId={process.env.NEXT_PUBLIC_GA_ID} />
            <p className="mt-4 text-sm text-zinc-400">© {new Date().getFullYear()} AIAtlas</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
