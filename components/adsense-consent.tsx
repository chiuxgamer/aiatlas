import Script from "next/script";

// Carga el script de AdSense, que también muestra el mensaje europeo de consentimiento
// configurado en «Privacidad y mensajes». Está apagado salvo que se defina
// NEXT_PUBLIC_ADSENSE_CMP=on en el entorno. No coloca ninguna unidad de anuncio.
const publisher = "ca-pub-8609847753474556";

export function AdsenseConsent() {
  if (process.env.NEXT_PUBLIC_ADSENSE_CMP !== "on") return null;
  return (
    <Script
      id="adsense-cmp"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`}
      crossOrigin="anonymous"
    />
  );
}
