import type { Metadata } from "next";
import { AdsenseConsent } from "@/components/adsense-consent";
import { CookieConsent } from "@/components/cookie-consent";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AIAtlas",
  verification: { google: "YpsRdVN3yEN1f_fwNYUDoCVff-YYxPLmerkzjFwX8yg" },
  other: { "google-adsense-account": "ca-pub-8609847753474556" },
  robots: { "max-image-preview": "large" },
  alternates: { types: { "application/rss+xml": "/noticias/rss.xml" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="flex min-h-screen flex-col bg-paper text-ink">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:m-3 focus:self-start focus:bg-surface focus:p-3">
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido" tabIndex={-1} className="flex-1">{children}</main>
        <AdsenseConsent />
        <SiteFooter><CookieConsent analyticsId={process.env.NEXT_PUBLIC_GA_ID} /></SiteFooter>
      </body>
    </html>
  );
}
