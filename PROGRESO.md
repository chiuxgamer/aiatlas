# Progreso de AIAtlas 2.0

## Edición editorial · 25 de noviembre de 2026

Rama local: `desarrollo/aiatlas-2`. Base de la recuperación técnica: `6d56cc9`. La edición editorial permanece en local.

- Nueva portada y marca tipográfica, cabecera, menú, pie, 404, buscador del portal y estados de búsqueda, carga y error. El directorio permite buscar por uso, combinar categoría y acceso gratuito comprobado, y restablecer filtros.
- `/noticias` reúne dos noticias con fuentes primarias, firma colectiva y fotografías. Hay diez temas navegables, archivo paginado y RSS. Los temas sin cobertura están excluidos del índice.
- Dos guías revisadas y una comparativa de documentos incluyen ejemplos, navegación por secciones, tablas y enlaces de continuidad. Las otras cinco fichas comparativas mantienen su URL y conservan un formato breve hasta su prueba y ampliación.
- Cinco fotografías reales WebP con fuentes y créditos. Fichas de catálogo con iniciales tipográficas cuando la procedencia del logotipo heredado no está acreditada.
- Calculadora de tokens con tres tarifas oficiales de referencia y opción personalizada. Generador de prompts con plantillas de estudio, programación y negocios. Ambos trabajan en el navegador.
- Documentados seis planes con acceso gratuito y su fuente oficial. El inventario de datos comerciales de las demás fichas sigue pendiente.
- Seguimiento SEO en `KEYWORDS.csv` y calendario de 30 días. Las métricas están vacías por falta de acceso a Search Console.

## Trabajo anterior

El commit `6d56cc9` documentó el cambio de 17 a 0 avisos de npm, reparó rutas inexistentes, añadió canónicas y consentimiento, y conservó las 85 URL del sitemap de producción. La edición editorial parte de esas comprobaciones. Los resultados de esta edición se anotan en el [registro de pruebas](docs/FUENTES-Y-PRUEBAS.md).

## Siguiente paso

Validar las condiciones legales con el titular, importar Search Console, ejecutar las comparativas con cuentas y casos permitidos y revisar las fechas de publicación efectiva de las noticias. AdSense sigue desactivado y no se pidió otra revisión.

## Ficha de Google Gemini · 25 de noviembre de 2026

- Optimizada `/herramienta/gemini` sobre la base del commit `4ef2874`. Referencia aportada por el titular: 6.097 impresiones y 3 clics. La URL y la intención de ficha de producto se conservan.
- La ficha añade más de 1.600 palabras de explicación, ejemplos, preguntas frecuentes, comparativas y ejercicios. Precios mensuales de España contrastados en la [página oficial de Google](https://gemini.google/es/subscriptions/?gl=ES&hl=es). La tarifa de API se documenta aparte con su fuente y un cálculo ilustrativo.
- Nueva plantilla opcional de ficha con índice, enlaces relacionados e imágenes por sección. El tutorial de estudio enlaza directamente al ejercicio con PDF. Las otras fichas mantienen su contenido y presentación anterior.
- Fotografía de [Kevin Bhagat](https://unsplash.com/photos/laptop-on-desk-edMu3cQKrho) bajo [licencia Unsplash](https://unsplash.com/license). Captura propia de un ejercicio y captura informativa de Gemini sin sesión, con el menú lateral cerrado y sin datos personales. Se mantiene la marca en texto y se enlaza al icono oficial de Google Design. El uso del icono como marca independiente requiere permiso. [Directrices de Google](https://partnermarketinghub.withgoogle.com/brands/google/branding-guidelines/how-to-show-googles-brand/)
- `ads.txt` se conserva y la publicidad sigue desactivada. Los cambios permanecen en local.
- Verificación acotada: build con Webpack, TypeScript, ESLint de los archivos modificados y Brave con axe a 320 y 1440 px. Comprobados los tres recursos visuales, el índice, las preguntas frecuentes, los precios, la canónica y los enlaces afectados.

## Continuación editorial y de rastreo · 25 de noviembre de 2026

- La rama partió de `fdc80f4`. Se consultó el remoto y solo apareció la referencia `main` en `ddd9e53`. `fdc80f4` conserva la versión local anterior recuperable.
- Comparadas las 15 rutas prioritarias de producción. Se registraron los periodos comunicados de Search Console y Analytics en [SEO.md](SEO.md). Quedan por confirmar filtros, fechas y medición de Analytics.
- Nueva guía en `/herramienta/n8n`: precios, licencia, alternativas, preguntas frecuentes y flujo de revisión de pedidos ejecutado con Community Edition. Se añadió al filtro de acceso gratuito y usa el símbolo oficial del proveedor.
- `/rankings/trabajo` orienta la elección por tareas y conserva su directorio. La portada enlaza ese ranking y destaca tres fichas con acceso gratuito contrastado. El progreso de lectura se añade a artículos y fichas extensas.
- La revisión visual detectó que el botón de la web oficial estrechaba el texto de la ficha ampliada en móvil. Se colocó debajo del texto y se añadió una comprobación en Brave.
- Verificado `ads.txt` en producción. En Brave, la ficha pública de Gemini intentó cargar Analytics y AdSense antes de interactuar. Las peticiones se bloquearon durante la prueba. Anuncios desactivados en la rama. Siguen pendientes los datos legales imprescindibles y la CMP publicitaria.
- Implementación en `165316d`. Build, ESLint, TypeScript y auditoría npm correctos. El sitemap local coincide con el de la revisión anterior y contiene las 85 rutas públicas. Se verificaron 24 rutas a 320 y 1440 px con axe y pruebas interactivas. Cinco textos largos superan 1.300 palabras. Las pruebas y su alcance constan en el registro de evidencias.

## Siete fichas y edición de actualidad · 25 de noviembre de 2026

- Completadas Kling AI, CapCut AI, Adobe Firefly, Poe, Gamma, Higgsfield y ComfyUI en sus rutas históricas. Cada ficha supera 1.300 palabras e incluye ejercicio, fotografías, fuentes, información comercial y enlaces relacionados. ComfyUI cuenta con prueba local ejecutada. Las otras seis describen ejercicios reproducibles documentales. Kling y Gamma conservan el enlace de contratación para el importe final que muestra el proveedor.
- Siete noticias en la edición local, cinco nuevas sobre Gemini 4 Neon, Anthropic Fable y Mythos 5.2, los resultados de NVIDIA, Microsoft Ignite y GPT-6.2 Astra y Sol. Fechas de anuncio registradas por separado. La fecha de cada primera publicación pública se confirma antes del despliegue.
- Incorporadas doce fotografías reales WebP y el logotipo oficial de ComfyUI. La portada separa noticias, guías y comparativas, herramientas y recursos. Paleta azul e índigo, jerarquía tipográfica más compacta, índice existente y ejemplos interactivos de presupuesto en Kling e Higgsfield.
- Páginas de presentación y Redacción, metodología y correcciones visibles. La presentación personal del fundador queda a su aprobación.
- Las visitas de Analytics se preparan por ruta y tras aceptar. La propiedad real, el aviso legal completo y la CMP publicitaria quedan pendientes. Publicidad sin cargador y `ads.txt` intacto.
- Verificación final: 135 canónicas, 124 rutas preservadas, doce piezas largas y siete noticias. Build, lint, TypeScript, rastreo y 39 rutas de Brave con axe en móvil y escritorio superados. Detalle en [fuentes y pruebas](docs/FUENTES-Y-PRUEBAS.md).

## Autoría, pruebas y edición del 26 de noviembre de 2026

- En `/autores` se distinguen el perfil aprobado del fundador y la firma colectiva de la Redacción. Sobre AIAtlas, contacto, términos y política editorial enlazan selección, metodología, correcciones y transparencia comercial. Se mantienen las firmas existentes.
- ChatGPT, NotebookLM y Runway tienen fichas extensas en sus URL históricas. La comparativa ChatGPT vs Claude añade una segunda ronda con los documentos ficticios A03 y A05, el encargo descargable y una clave CSV. Los textos anteriores se revisaron por propósito y evidencia. En las otras guías se mantienen el alcance y los ejemplos acreditados.
- Se comprobó la clave de cinco filas con los documentos originales y un recorte de 405 × 720 en FFmpeg. Son controles locales del ejercicio. Las pruebas de producto ya ejecutadas en n8n y ComfyUI se identifican por separado. Quedan pendientes las generaciones y consultas en las cuentas de los proveedores.
- Dos noticias nuevas analizan el despliegue de GPT-6.2 en la pestaña Chat y la prueba de fiabilidad de Google DeepMind. La edición local suma nueve noticias, quince piezas largas y cinco fotografías reales nuevas.
- Ads.txt intacto y anuncios desactivados. La aprobación del perfil editorial no identifica por sí sola al titular legal del servicio. Aviso legal, datos de privacidad, propiedad real de Analytics y CMP siguen pendientes de datos o acceso autorizado.
- Build, lint y TypeScript superados. Rastreo de 139 canónicas con conservación de las 85 URL originales y de las 135 de partida. Brave comprobó 46 rutas con axe en ambas anchuras y verificó la descarga y el consentimiento con un ID ficticio.

## Cierre del candidato

- Las nueve noticias se contrastaron con fuentes originales. Se corrigieron las fechas de anuncio de Terra y Hydrogen y se preservaron sus rutas.
- Aviso legal y privacidad preparados para recibir del titular los datos destinados a publicación. Autoría colectiva y metodología enlazadas desde artículos, fichas y comparativas.
- Preparada la configuración de Analytics con publicidad denegada y cookies de medición con caducidad fija. La propiedad real, los datos legales y la fecha de publicación efectiva siguen pendientes. [Guía de cierre, despliegue y recuperación](docs/CIERRE-PRODUCCION.md)

## Herramientas de valor diferencial · 28 de noviembre de 2026

- Nuevos recursos: `/recursos/calculadora-suscripciones-ia` (16 planes con precio oficial, fuente y fecha; totales por moneda sin conversión), `/recursos/recomendador-herramientas-ia` (perfil, tarea y presupuesto, con el motivo de cada resultado) y `/recursos/comparador-herramientas-ia` (hasta tres fichas, con la fuente del plan gratuito verificado). Filtro por modelo de precio en el directorio.
- Verificación: tipos, ESLint, build y `npm test` correctos. Probados en Brave a 375 y 1440 px con axe, sin violaciones ni desbordes. El sitemap pasa a 142 rutas y conserva las 85 originales.
- Metaetiqueta de verificación de AdSense sin cargar anuncios. Corregidos cinco enlaces relacionados rotos y una errata. Estado y bloqueos en [docs/ADSENSE.md](docs/ADSENSE.md).
- Precios oficiales consultados el 28 de noviembre de 2026 y añadidos con fuente y fecha: Claude, ElevenLabs, Mistral Le Chat y Microsoft 365 (Personal, Familia, Premium y Pro). Se muestran en su ficha y alimentan la calculadora, que pasa a 25 planes. Plan gratuito verificado en ElevenLabs, Mistral y Suno.
- No se incorporaron Cursor (la página mezclaba contenido de otro producto), Descript y Suno (promociones o periodo poco claro) ni Grammarly (moneda por región). Midjourney, Canva y Perplexity no se pudieron leer (403 o 404).


## Calidad P0/P1 para AdSense · 3 de diciembre de 2026 (rama `calidad/p0-p1-adsense`, sin publicar)

- Catálogo: 78 fichas (alta de GitHub Copilot). Eliminados valoraciones, puntuaciones, pros/contras heredados y superlativos; la prueba `npm test` impide que vuelvan. Código muerto retirado (`trending-tools`, `star-rating`, `score-bars`, tablas antiguas, `data/conversation.ts`).
- Perfiles verificados con fuentes oficiales y fecha 3-dic-2026 (`data/tool-profiles.ts`): GitHub Copilot, Suno, Windsurf, Codeium, Perplexity, DeepSeek, Cursor y Claude. Lo que no se pudo leer figura como «No consta». Análisis documental, sin pruebas propias.
- Tres comparativas reales (`data/comparison-guides.ts`): ChatGPT vs Gemini, Claude vs Gemini, Cursor vs GitHub Copilot, sin ganador absoluto. Midjourney vs Leonardo y Suno vs Udio quedan «en preparación».
- Categorías con criterios de selección y estado de los datos; rankings con metodología; Gemini ampliada sin cambiar URL ni título.
- Calculadora con aproximación en euros (BCE 1,0856 del 2-dic-2026, sin impuestos), comparador y recomendador con precio, español, uso comercial y privacidad, presupuesto ≤10 y ≤25; histórico de precios desde hoy (`data/price-history.ts`, `scripts/price-diff.mjs`).
- Analítica: eventos solo con consentimiento y valores en lista blanca (`lib/track.ts`). Sin propiedad GA real, sigue desactivada. Anuncios apagados.
- Sitemap con `lastModified` solo cuando hay fecha real. Metadescripciones recortadas.
- Verificación: tests, tsc, eslint y build correctos; Brave/Playwright en 19 rutas a 375 y 1440 px sin violaciones axe ni desbordes (se corrigió un desborde móvil en las fichas con tabla de precios).
- Pendiente: ~59 fichas finas, noticias con contexto, 10 títulos de 66–70 caracteres, datos legales (municipio, CP), propiedad de Analytics, estado de AdSense (panel no cargó). Candidatas en `private-seo/CANDIDATAS-NOINDEX-FUSION-2026-12-03.md`.

## Rutas de investigaciones · 21 de diciembre de 2026 (rama `seo/research-pages-20261221`, sin publicar)

- Nuevas `/investigaciones` y diez fichas `/investigaciones/[slug]` generadas desde `data/research.ts`: pregunta, hallazgos, método, tablas completas, límites, fuentes oficiales con fecha de verificación (3-dic-2026), JSON-LD `Article` y `BreadcrumbList`, y enlaces internos. Slug inexistente devuelve 404 (`dynamicParams = false`).
- Títulos SEO propios de 60 caracteres o menos y descripciones únicas. Sitemap con las 11 rutas y `lastModified` igual a la fecha real de verificación (154 URL en total).
- Enlazadas desde el pie, `/recursos` y la portada.
- Revisión de datos: retirada una afirmación sin fuente (escenarios por perfil), reescritos dos hallazgos de ecosistemas y uno de imagen por API para no mezclar unidades ni planes no verificados; precios unitarios con hasta cuatro decimales (antes «0,00 US$»); añadida la fuente de acceso de estudiantes a GitHub Copilot.
- Verificación: `npm test` (con nuevas comprobaciones de las investigaciones), `tsc`, ESLint y `next build --webpack` correctos. Brave + axe a 375 y 1440 px en las 11 rutas, portada y recursos, sin violaciones ni desbordes. El build con Turbopack no resuelve `node_modules` enlazado desde el worktree; en el checkout principal no aplica.

## Revalidación, integración y mejoras · 21 de diciembre de 2026 (misma rama, sin publicar)

- Integrado `origin/main` (77e1957) en la rama con un merge local sin cambios de contenido: publicar sería un avance directo de `main`.
- Tarifas volátiles revalidadas con fuentes oficiales y corregidas solo con prueba: API de imagen de Stability retirada, FLUX.1 [dev] fuera de la tabla de BFL, oferta de estudiantes de Mistral retirada y BCE 1,0707. Detalle en el [registro de pruebas](docs/FUENTES-Y-PRUEBAS.md).
- Las investigaciones muestran qué se revalidó y qué no, un ejemplo de cálculo reproducible y enlaces a las fichas citadas; la de planes de pago añade una comparación homogénea (solo precio mensual simple). Las fichas de herramienta enlazan a las investigaciones que las citan. Las comparativas calculan el euro con el tipo compartido.
- Campo `corrected` en perfiles para fechar correcciones parciales (FLUX, Stable Diffusion, Mistral) sin dar por releído el perfil entero; el sitemap usa esa fecha.
- Lista de comprobación para publicar: [docs/PUBLICAR-INVESTIGACIONES.md](docs/PUBLICAR-INVESTIGACIONES.md).

## URL antiguas, fechas y avisos de precio · 21 de diciembre de 2026 (misma rama, sin publicar)
- Clasificación de URL antiguas (local y producción, solo lectura): `/5`, `/10` y `/100` nunca tuvieron ruta en el historial → 404 legítimo con `noindex`. `/herramienta/codeium` → alias 301 a `/herramienta/windsurf` (mismo producto renombrado; codeium.com redirige a windsurf.com). `/privacidad`, `/comparativas`, `/herramientas`, `/herramienta/lovable`, `/herramienta/windsurf` y `/rankings/programar` son canónicas y siguen en 200. La redirección 308 existente de `/mejor-ia-para-estudiar` se conserva sin duplicar.
- `lib/url-aliases.ts` es la única lista de alias (la usa `next.config.ts`) y la de rutas sin equivalente. Codeium sale del catálogo, de los perfiles y de los datos verificados; sus referencias pasan a Windsurf. Quedan 77 herramientas y 153 URL en el sitemap.
- Comparativas: ChatGPT vs Gemini y Claude vs Gemini muestran «precios y conversión revalidados el 21 de diciembre» (campo `updated`, usado en `dateModified` y en el sitemap). Cursor vs Copilot no cambia.
- Avisos visibles: promociones temporales (ElevenLabs hasta el 29-dic, Microsoft 365 primer mes sin fecha de fin, Deepgram en streaming) y tarifas que no se pudieron revalidar (Firefly, CapCut, Suno, Perplexity en la calculadora y las fichas; Suno, Perplexity, Ideogram y Lovable en los perfiles).
- Enlaces internos: las fichas enlazan a sus rankings, a la guía de estudio (si sirven para estudiar) y a sus comparativas; tres investigaciones enlazan a `/app/mejor-ia-para-estudiar`, `/rankings/programar` y `/rankings/escribir`.
- Pruebas: `npm test` amplía alias, 404, Codeium, fechas de comparativas y avisos de precio. Nuevo `npm run check:routes` (con `BASE_URL`) contra un servidor en marcha.

## Suno vs Udio, auditoría técnica y páginas de alta intención · 21 de diciembre de 2026 (misma rama, sin publicar)
- Suno vs Udio pasa de ejercicio «en preparación» a comparativa completa con 9 criterios, escenarios, ejercicio reproducible y 11 fuentes oficiales. Decisión documentada en `docs/FUENTES-Y-PRUEBAS.md`: se mantiene indexada. Perfiles de Suno y Udio corregidos con fecha; los precios de Suno quedan revalidados.
- Promociones: `promo.until` es el último día incluido en hora peninsular española (`lib/promo.ts`). La promoción vencida se oculta al generar la página y también en el navegador aunque la página estática sea anterior; los textos de promoción salen de las notas de precio.
- Páginas reforzadas: `/app/mejor-ia-para-estudiar`, `/rankings/escribir` y `/rankings/programar` con una tabla homogénea de datos ya verificados (plan gratuito, plan más barato, derechos, entrenamiento, fecha) y una prueba reproducible, sin resultados inventados. Fecha visible y `lastmod` del 21-dic.
- Auditoría: robots.txt correcto; sitemap con 153 URL, `lastmod` solo con fecha real (29 sin fecha); canónicas propias, un H1 por página, títulos, descripciones y H1 únicos, JSON-LD válido. Corregidas tres descripciones fuera de rango. Nuevo `public/llms.txt` descriptivo, sin promesas de posicionamiento.
- `npm run check:routes` comprueba además robots.txt, lastmod, llms.txt, longitudes, H1, duplicados y JSON-LD.

## Cierre de versión · 21 de diciembre de 2026
- Candidata `release/candidata-20261221` (local). `origin/main` sigue en `77e1957`. Compilación normal con Turbopack verificada en copia aislada. Plan de publicación y rollback en `docs/PUBLICAR-INVESTIGACIONES.md`. Usos de Udio sin sugerir descargas, que están desactivadas según su ayuda oficial.

## Imagen: Midjourney y Leonardo · 22 de diciembre de 2026 (rama `seo/imagen-fichas-20261222`, solo local)
Derivada de la candidata `d892dea`; el PR #4 no se ha tocado.

- Fichas de Midjourney (nueva, sin Wikipedia) y Leonardo (aplicación separada de la API), comparativa completa con 9 criterios y ejercicio sin generar imágenes.
- Fila de Leonardo en la investigación de derechos: de «no consta» a «depende del modelo o del plan».
- Sin cambios en `subscription-plans.ts`: no hay precios comprobados que añadir.
- `check:routes`: content-type de sitemap y robots, origen exacto, `noindex` en meta y `X-Robots-Tag` (`ROBOTS_MODE=preview` ignora la cabecera), Article de investigaciones.

### Fuentes
| Fuente | Estado el 22-dic-2026 |
|---|---|
| intercom.help/leonardo-ai 8044018 (uso comercial y propiedad) | Leída |
| intercom.help/leonardo-ai 8044029 (públicas y privadas) | Leída |
| leonardo.ai/pricing y /terms-of-service | Aportadas; 403 a la lectura automática |
| docs.midjourney.com 27870484040333, 32083055291277, 27870399340173 | Aportadas; 403 a la lectura automática |

**Antes de publicar:** abrir en un navegador las cinco páginas aportadas, confirmar cada dato y quitar o mantener la marca.

### Pendiente propuesto: comparativas generadas automáticamente
`/comparativas/a-vs-b` responde para cualquier par de herramientas del catálogo. Los pares que no están en `publishedComparisons` (p. ej. `chatgpt-vs-udio`, comprobado en producción) salen con `index, follow` y canonical propia, casi vacíos. Los órdenes invertidos de una comparativa publicada ya apuntan con canonical a la publicada.

Propuesta, sin aplicar:
1. Mirar en Search Console (Páginas, filtro `/comparativas/`) si algún par no publicado tiene impresiones.
2. Poner `noindex, follow` a los pares no publicados, manteniendo el 200 y sin redirecciones. Excluir de la regla los que tengan impresiones y completarlos o revisarlos uno a uno.
3. Dejar los órdenes invertidos como están (canonical). Hoy muestran la versión «en preparación», no la guía: pintarla exigiría intercambiar columnas.

## Decisión, privacidad y comparativas · 22 de diciembre de 2026 (misma rama, solo local)
- Ocho hojas de decisión en fichas con demanda; tabla de privacidad y derechos (67 herramientas); API frente a suscripción; tres comparativas nuevas; tablas apiladas en móvil.
- Indexación: pares de comparativa sin publicar y temas con menos de 3 noticias salen con `noindex, follow`; el orden invertido muestra la publicada. Sin redirecciones.
- Sitemap: 152 URL. Lo no leído (403 o página vacía) se marca y no publica cifras.
