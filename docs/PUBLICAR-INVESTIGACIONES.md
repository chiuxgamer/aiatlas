# Candidata de publicación · 21 de diciembre de 2026

**Nada está publicado.** Publicar exige una autorización expresa y específica del titular para push, pull request y despliegue.

## Estado
| Referencia | Commit | Situación |
|---|---|---|
| `origin/main` (producción) | `77e1957` | Comprobado con `git ls-remote` el 21-dic: no ha avanzado |
| `main` local | `cbaf3ea` | Antecesor de `origin/main`; no se toca |
| `calidad/p0-p1-adsense` | `6cca580` | Incluida; no se toca |
| `seo/research-pages-20261221` | este commit | Calidad + investigaciones + revisiones del 21-dic |
| `release/candidata-20261221` | igual que la rama anterior | Candidata; solo local |

`origin/main` es antecesor de la candidata: la publicación es un avance sin conflictos. Commits nuevos sobre `origin/main`, en orden: `b15a232`, `ec6a103`, `6cca580` (calidad P0/P1), `ac00bbb` (investigaciones), `b02f3c1` (integra `77e1957`), `982f2a2` (revalidación de tarifas), `7aeae06` (URL antiguas), `9947f48` (Suno vs Udio, promociones, páginas de alta intención), `b36a943` (usos de Udio) y el commit de este documento.

## Producción no coincide con `main` (detectado el 21-dic)
El despliegue de producción `dpl_C3T7CyWbCgDWDBxzVxhqGvMHuzy8` (30-nov, subido por CLI, sin metadatos de git) coincide con `75a0577` en los 90 archivos de `src/` que Vercel permitió listar (lista truncada). Ese commit endurece las cabeceras de seguridad y no estaba en `main`; se ha incorporado con `git cherry-pick -x` para no retirarlo al publicar.

**Rollback:** el destino de Instant Rollback es `dpl_C3T7CyWbCgDWDBxzVxhqGvMHuzy8`. Un `git revert -m 1` del merge devolvería `main` a `77e1957`, que **no** lleva esas cabeceras: después habría que volver a aplicar `75a0577`.

## Fecha de los datos
- Precios revalidados el 21-dic-2026 (`pricesRechecked`); tipo del BCE del 21-dic-2026 (1,0707 USD por euro).
- Fichas y comparativas: 3-dic-2026, salvo las corregidas con fecha visible (21-dic).
- Sin revalidar y marcadas: Firefly, CapCut, Perplexity, Ideogram, Lovable y MagicSchool.
- Promoción con fin: ElevenLabs hasta el 29-dic-2026 (se oculta sola el 30-dic a las 00:00 de Madrid). Sin fin publicado: Microsoft 365 y Deepgram en streaming.
- Si se publica después del 4-ene-2027 (más de 14 días), revalidar antes los precios y el tipo de cambio.

## Compilación verificada
- **Turbopack normal (`npm run build`, sin tocar `next.config.ts`):** OK, 162 páginas, en una copia aislada del commit (`git archive`) con `node_modules` clonado por APFS (`cp -cR`), sin instalar nada.
- **El worktree no compila con Turbopack** porque su `node_modules` es un enlace simbólico fuera de la raíz del proyecto ("Could not find the Next.js package"). Alternativas validadas: `npx next build --webpack`, o `turbopack.root` temporal en `next.config.ts` sin guardar. Vercel instala sus propias dependencias, así que no le afecta.
- En la copia aislada pasan `npm test`, `npm run typecheck`, `npm run lint` y `BASE_URL=http://localhost:3917 npm run check:routes`, con estos resultados:
  - Sitemap: 153 URL (producción tiene 142: −1 Codeium, +11 investigaciones, +1 GitHub Copilot).
  - `/5`, `/10` y `/100` dan 404 con `noindex`.
  - `/herramienta/codeium` da 301 a `/herramienta/windsurf`; `/mejor-ia-para-estudiar` da 308.
  - Cada URL tiene canonical propia, un H1 y título y descripción únicos; JSON-LD válido.
  - `llms.txt` responde 200 y no está en el sitemap.
- **Móvil y escritorio (375 y 1440 px):** en 14 rutas, axe sin violaciones, sin desbordes, CLS 0 y sin errores de consola.

## Plan de publicación (unos 40-55 minutos con la autorización)
1. `git ls-remote origin refs/heads/main` debe seguir en `77e1957`. Si cambió, parar: integrar, repetir las pruebas y volver a pedir aprobación (5 min).
2. Anotar el ID del despliegue de producción actual en Vercel (Deployments → Production) para el rollback (2 min).
3. `git push -u origin release/candidata-20261221` y pull request hacia `main`, sin force push (5 min).
4. En el Preview de Vercel (10-15 min):
   - `BASE_URL=<url del Preview> npm run check:routes`.
   - Revisar a mano `/investigaciones`, 2 piezas, `/comparativas/suno-vs-udio`, `/herramienta/udio`, `/herramienta/elevenlabs`, la calculadora, `ads.txt` y las páginas legales.
5. Fusionar con **merge commit** (no squash ni rebase), para que el rollback en git sea un único `git revert -m 1` (2 min).
6. Cuando Vercel promueva a producción, repetir `check:routes` con `BASE_URL=https://www.aiatlas.es` y comprobar `robots.txt` y `sitemap.xml` (10 min).
7. En Search Console, reenviar el sitemap y pedir indexación de `/investigaciones` y de 2-3 piezas (5-10 min).
8. Anotar fecha, commit y despliegue en `private-seo/REGISTRO.md` (2 min).

## Rollback
- **Inmediato (menos de 2 min):** Vercel → Deployments → despliegue anotado en el paso 2 → Instant Rollback. Devuelve la versión anterior sin tocar git.
- **En git (5 min):** `git revert -m 1 <merge commit>` en una rama, pull request y merge. Así `main` vuelve al contenido de `77e1957` sin reescribir la historia. Prohibido el force push a `main`.
- **Parcial:** si solo falla una pieza, revertir su commit concreto. Por ejemplo, `7aeae06` (alias de Codeium) o `9947f48` (Suno vs Udio y páginas reforzadas).

## Riesgos
- La redirección de Codeium se decidió sin datos de Search Console por URL.
- Las condiciones de Suno se leyeron en parte; los términos y precios de Udio no tienen contenido legible. Udio podría reactivar las descargas.
- Midjourney vs Leonardo sigue «en preparación» e indexada (207 palabras). No entra en esta versión.
- Anuncios y Analytics siguen apagados. No pedir otra revisión de AdSense hasta unas semanas después de publicar.
