# AIAtlas

Medio en español sobre inteligencia artificial. Noticias con fuentes originales, guías reproducibles, comparativas, un directorio y herramientas gratuitas. Next.js App Router, React, TypeScript y Tailwind. Las fotos editoriales se sirven desde el proyecto.

## Arranque local

Usa Node compatible con Next.js 16.4.6, mínimo 20.9. La verificación del proyecto se hizo con Node 26.

```sh
npm ci
npm run dev
```

Abre http://localhost:3000. Para verificar la edición:

```sh
npm run lint
npm run build
npm run typecheck
npm audit
npm run start -- --hostname 127.0.0.1 --port 3175
```

Si Turbopack no puede abrir su puerto interno en el entorno, usa `npm run build -- --webpack`. Con el servidor de producción local, ejecuta `python3 scripts/smoke.py` para revisar enlaces, sitemap, canónicas, fotos, JSON-LD, RSS, 308 y 404. Se puede pasar como segundo argumento la ruta de un sitemap anterior tras indicar la URL base.

La prueba de navegador usa Playwright y axe en una carpeta temporal, sin incorporarlos al lockfile. Apunta `AIATLAS_QA_MODULES` al `package.json` de esa carpeta y `AIATLAS_BROWSER` al ejecutable de Chromium o Brave:

```sh
npm install --prefix /tmp/aiatlas-browser playwright-core axe-core
NEXT_PUBLIC_GA_ID=G-AIATLASTEST npm run build -- --webpack
npm run start -- --hostname 127.0.0.1 --port 3175
```

En otra terminal ejecuta `node scripts/browser-check.mjs` con ambas variables de navegador. El script intercepta las peticiones de terceros y usa solo el ID ficticio para verificar aceptación, rechazo y retirada. El build normal prescinde del ID. AdSense carece de cargador. El selector de consentimiento y sus políticas se validan sin activar publicidad.

## Añadir contenido

| Cambio | Fuente del contenido |
| --- | --- |
| Noticia | `data/news.ts` |
| Guía o tutorial | `data/guides/`, incluida su entrada en `data/blog.ts` |
| Comparativa | `data/comparisons.ts`, con artículo editorial completo cuando corresponda |
| Foto editorial | `public/editorial/`, `data/editorial-images.ts` y [registro de licencias](docs/FUENTES-Y-PRUEBAS.md) |
| Ficha de una herramienta | `data/tools.ts`, con comprobaciones de planes en `data/tool-reviews.ts` y guías extensas en `data/tool-guides/` |
| Tarifas de la calculadora | `data/token-rates.ts`, con fecha, alcance y fuente |
| Metadatos y rastreo | `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts` |

Para añadir una noticia, crea una entrada tipada con slug estable, titular, resumen, fecha real, redacción, temas, foto, fuentes y relacionados. Organiza el cuerpo en secciones con identificadores estables para el índice. El artículo, la portada, el archivo temático, el RSS y el sitemap usan ese registro. Conserva por separado la fecha del anuncio y la de publicación en AIAtlas.

Las guías, comparativas, análisis y tutoriales deben aportar al menos 1 300 palabras útiles. Incluye un encargo reproducible, sus condiciones, una verificación y una tabla cuando ayude a decidir. Las fechas de actualización indican cambios de contenido reales. Usa `KEYWORDS.csv` para evitar otro artículo con la misma intención.

## Relevo entre agentes

- [PROGRESO.md](PROGRESO.md) resume la edición comprobada y lo pendiente.
- [ROADMAP.md](ROADMAP.md) fija el orden de publicación, revisiones y monetización.
- [SEO.md](SEO.md) explica la importación de Search Console, el mapa de consultas y las reglas de indexación.
- [CALENDARIO-EDITORIAL.md](CALENDARIO-EDITORIAL.md) ordena el primer mes de pruebas y publicación.
- [docs/FUENTES-Y-PRUEBAS.md](docs/FUENTES-Y-PRUEBAS.md) contiene referencias, licencias y evidencias. Añade solo verificaciones nuevas.

La rama de trabajo es `desarrollo/aiatlas-2`. Publicar o hacer push requiere autorización expresa.
