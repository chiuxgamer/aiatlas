# Preparación de AdSense · 28 de noviembre de 2026

## Estado comprobado
- `ads.txt` público (`https://aiatlas.es/ads.txt`, HTTP 200) con `google.com, pub-8609847753474556, DIRECT, f08c47fec0942fa0`. El archivo del repositorio es idéntico.
- Verificación de propiedad: metaetiqueta `google-adsense-account` en `app/layout.tsx` con el mismo identificador de editor. No carga ningún script de anuncios.
- Anuncios: sin cargador. Analytics solo con `NEXT_PUBLIC_GA_ID` y tras aceptar.
- `robots.txt` permite el rastreo a todos los agentes, incluido `Mediapartners-Google`.

## Pendiente (requiere cuenta o datos del titular)
1. Variable de Vercel (Production): `AIATLAS_LEGAL_PUBLIC_JSON` con la estructura de `docs/CIERRE-PRODUCCION.md`. Opcional: `NEXT_PUBLIC_GA_ID`.
2. CMP: configurar «Privacidad y mensajes» en la cuenta de AdSense (mensaje de consentimiento del EEE, Reino Unido y Suiza, compatible con TCF). No se puede hacer desde el código. Después hay que añadir el cargador y verificar aceptar, rechazar, gestionar y retirar antes de activar anuncios.
3. Solicitar la revisión del sitio en AdSense > Sitios, cuando el titular lo decida.

## Riesgo principal
Tras añadir precios verificados a cuatro fichas más, 61 de las 77 fichas del catálogo aportan unas 60 palabras propias (descripción de 10 a 50 palabras, ventajas, límites y casos de uso genéricos). Las 12 con guía superan 1.300 palabras. Antes de pedir la revisión conviene ampliar las fichas más visitadas con precios y límites contrastados en la fuente oficial, o limitar los anuncios futuros a páginas con contenido sustancial. No se ha inventado contenido para cubrir esa diferencia.

## Actualización de fichas (28 de noviembre de 2026)
56 fichas del catálogo incorporan ahora una sección «Qué documenta el proveedor» (`data/tool-facts.ts`) con funciones, condiciones, destinatarios, aviso de cambios y fuentes del proveedor, contrastadas ese día. En ellas se sustituyen las listas genéricas de ventajas y límites por esa información. No se incluyen pruebas de uso propias. Siguen con contenido breve las fichas cuya fuente no se pudo leer: Udio, Genspark, Hailuo, Canva AI, Midjourney, Pi AI y Luma Dream Machine. Perplexity solo describe su API.

## Consentimiento publicitario: pasos en la cuenta de AdSense
1. AdSense > Privacidad y mensajes > Mensajes europeos de regulación: crear el mensaje para el EEE, Reino Unido y Suiza, con el sitio aiatlas.es.
2. Elegir las opciones «Consentir», «No consentir» y «Gestionar opciones», y activar la publicación del mensaje.
3. Añadir en `app/layout.tsx` el cargador que genere AdSense, solo cuando el mensaje esté publicado. Hoy no existe ningún cargador.
4. Verificar en un Preview protegido: sin solicitudes a Google antes de elegir; con rechazo, solo anuncios no personalizados o ninguno; y que «Preferencias de cookies» permite cambiar la elección.
5. Solo entonces activar anuncios. El mensaje de Google convive con la gestión propia de Analytics: si ambos están activos, hay que evitar que el usuario vea dos banners.

## Estado real de la cuenta (comprobado el 29 de noviembre de 2026)
- Editor `pub-8609847753474556`. El sitio `aiatlas.es` figura como «Requiere su atención: Contenido de poco valor» desde la revisión del 8 de agosto de 2026. No hay solicitud pendiente según este documento; private-seo/REGISTRO.md (29-nov) dice «revisión solicitada, Preparando». Contradicción sin resolver el 3-dic-2026: el panel no cargó. Verificar en AdSense antes de pedir otra revisión.
- Privacidad y mensajes: ya existe un mensaje europeo publicado para `aiatlas.es` (29 de julio de 2026, 32 idiomas). No hace falta crear otro.
- Cargador del mensaje: `components/adsense-consent.tsx`, apagado por defecto. Se activa con `NEXT_PUBLIC_ADSENSE_CMP=on` en Vercel. Antes de activarlo, comprobar que el Auto ads del sitio está desactivado en AdSense, o aparecerán anuncios sin que se hayan colocado unidades.
- La solicitud de revisión del sitio se hace desde AdSense > Sitios > aiatlas.es, una vez publicada la nueva versión.
