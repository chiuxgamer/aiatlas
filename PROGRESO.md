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
