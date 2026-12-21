# Publicar las investigaciones y la calidad P0/P1

Rama `seo/research-pages-20261221`. Contiene la calidad P0/P1 (`b15a232`, `ec6a103`, `6cca580`), las rutas de investigaciones, `origin/main` integrado y la revalidación del 21-dic-2026. Nada está publicado.

## Antes de publicar
- [ ] Autorización expresa del titular para push, pull request y despliegue.
- [ ] `git fetch origin` y comprobar que `origin/main` sigue en `77e1957`. Si avanzó, integrarlo en la rama y repetir las pruebas.
- [ ] En el checkout principal (con `node_modules` propio): `npm test`, `npm run typecheck`, `npm run lint` y `npm run build` (Turbopack, sin cambios en `next.config.ts`).
- [ ] La promoción de ElevenLabs se oculta sola desde el 30-dic-2026 (hora de Madrid); en la siguiente revisión, borrar el campo `promo` vencido o renovarlo (`promo` en `data/subscription-plans.ts`); revisar también las ofertas de Microsoft 365 y el precio promocional de Deepgram.
- [ ] Si han pasado más de 14 días desde el 21-dic-2026, revalidar las tarifas de las investigaciones y el tipo del BCE. Lo no reverificable se marca en `rechecked.notRechecked`.
- [ ] Decidir con datos de Search Console posteriores al 8-dic si se aplican las candidatas a `noindex` o fusión (`private-seo/`), una a una.
- [ ] Confirmar en AdSense el estado de la revisión. No pedir otra hasta tener publicada esta versión y unas semanas de rastreo.

## Publicación
- [ ] `git push -u origin seo/research-pages-20261221` y pull request hacia `main` (sin force push).
- [ ] Preview de Vercel: comprobar `/investigaciones`, las 10 piezas, `/herramienta/stable-diffusion`, `/herramienta/flux`, `/herramienta/mistral-ai`, `/herramienta/gemini` (no debe cambiar título ni URL), las comparativas, `ads.txt` y las páginas legales.
- [ ] Sitemap del Preview: 153 URL (154 menos la ficha de Codeium, ahora alias), solo `https://www.aiatlas.es`, sin duplicados; las 85 originales presentes.
- [ ] Brave + axe a 375 y 1440 px en las rutas nuevas; sin desbordes.
- [ ] `/llms.txt` responde 200 y no aparece en el sitemap.
- [ ] `BASE_URL=<url del Preview> npm run check:routes`: `/5`, `/10` y `/100` dan 404 con `noindex`; `/herramienta/codeium` da 301 a `/herramienta/windsurf`; `/mejor-ia-para-estudiar` sigue en 308; cada URL del sitemap da 200 con canonical propia y ningún enlace interno apunta a una URL antigua.
- [ ] Si Search Console muestra impresiones de `/herramienta/codeium`, comprobar tras el despliegue que pasan a `/herramienta/windsurf` (la fusión se decidió sin datos por URL).
- [ ] Promover a Production solo tras la revisión. Guardar el ID del despliegue anterior para Instant Rollback.

## Después
- [ ] Search Console: enviar de nuevo el sitemap y pedir indexación de `/investigaciones` y de 2-3 piezas.
- [ ] Anotar fecha, despliegue y resultado en `private-seo/REGISTRO.md`.
- [ ] Anuncios y Analytics siguen apagados hasta su autorización.
