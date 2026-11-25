# SEO de AIAtlas

## Dominio y rutas

El 25 de noviembre de 2026, el dominio público redirigía con 308 de `aiatlas.es` a `www.aiatlas.es`. El dominio final es la base de las canónicas, Open Graph, sitemap y robots. `lib/seo.ts` produce metadatos por ruta. El logo social WebP se deriva de la imagen de perfil del repositorio. El servidor emite JSON-LD de sitio, artículos y migas de pan según la página.

- El sitemap contiene portada, directorio, fichas, categorías, índices, cuatro selecciones por tarea, guías, seis comparativas publicadas y páginas informativas. Las fechas `lastmod` salen de los artículos con fechas editoriales reales.
- Las comparativas publicadas se declaran en `data/comparisons.ts`. La ruta dinámica conserva pares históricos válidos fuera de la lista publicada. Los pares inválidos y selecciones vacías devuelven 404.
- `/mejor-ia-para-estudiar` redirige con 308 a `/app/mejor-ia-para-estudiar`, que servía públicamente con 200. La guía de estudio del blog sigue bajo su URL original con contenido propio.
- El `ads.txt` público responde con 308 en el dominio raíz y 200 en el dominio final. El cuerpo coincide con `public/ads.txt`. Su disponibilidad puede comprobarse en cualquier momento con `curl -fsSL https://aiatlas.es/ads.txt`.

## Enlaces y contraste de datos

El 25 de noviembre de 2026 se comprobaron los 77 destinos externos únicos del catálogo anterior. Se actualizaron las direcciones de Black Forest Labs, Microsoft Copilot, Kling, NotebookLM, v0, Codeium y Whisper. Varias comprobaciones recibieron rechazo automatizado (por ejemplo, Claude, Leonardo, Canva y Poe) o una respuesta que no confirmó el destino (por ejemplo, TLS en Midjourney y redirecciones repetidas en Runway y Udio). Conviene abrir esos destinos en navegador antes de modificarlos. El catálogo conserva datos heredados de precios, planes y funciones hasta su revisión editorial.

## Verificaciones local y pública

Con `npm run start` después del build, comprueba `/sitemap.xml`, `/robots.txt` y `/ads.txt`. Las URL rastreables deben responder 200 y señalarse a sí mismas como canónicas, con títulos y descripciones propios. Comprueba también una ruta inventada de cada tipo y el alias 308 de la guía de estudio. Al revisar una ficha, un artículo y la portada, valida el JSON-LD y que la vista previa comparte la URL correcta.

Una vez autorizado un despliegue, confirma el host canónico y las reglas de rastreo en el dominio final. La inspección de Search Console y los datos de campo de Core Web Vitals se comprobarán con acceso a la propiedad.
