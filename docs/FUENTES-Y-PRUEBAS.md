# Registro de fuentes y pruebas

## Referencias editoriales

Revisión del 25 de noviembre de 2026. Las decisiones de AIAtlas son inferencias de la navegación y presentación observadas. Los sitios no publican aquí sus datos de conversión, ingresos ni SEO.

| Referencia | Qué se observó | Aplicación en AIAtlas |
| --- | --- | --- |
| [Xataka](https://www.xataka.com/) | Análisis, selección de compras, temas del día y piezas comerciales rotuladas | Jerarquía de portada, rutas claras y divulgación comercial junto al contenido |
| [Genbeta](https://www.genbeta.com/) | Temas de actualidad, feed reciente, resumen, autor y fecha | Tarjetas que distinguen tema y fecha. Guías ligadas a tareas concretas |
| [THE DECODER](https://the-decoder.com/) | Búsqueda, piezas breves con fuentes, perfil de autor y acceso de suscripción | Noticias con anuncio, contexto y análisis. Registro de fuentes bajo cada pieza |
| [TechCrunch](https://techcrunch.com/) | Portada por temas, archivo reciente y separación de contenido asociado | Temas indexables cuando tienen noticias y transparencia comercial en la política |
| [The Verge, anuncio de Vox Media](https://www.voxmedia.com/2024/12/3/24312010/the-verge-launches-its-first-sitewide-subscription-product/) | Edición visual y producto de suscripción según el editor. La portada no respondió al acceso automatizado | Priorizar identidad y lectura antes de añadir un producto de pago |
| [Futurepedia](https://www.futurepedia.io/) | Directorio, categorías, comparaciones y guías basadas en flujos de trabajo | Buscar el trabajo que se quiere hacer y mostrar qué planes se verificaron |
| [There's An AI For That en Product Hunt](https://www.producthunt.com/products/there-s-an-ai-for-that) | Descubrimiento por tarea según la ficha pública. El dominio directo no cargó | Indexar casos de uso en el buscador del catálogo |
| [Product Hunt](https://www.producthunt.com/) | Ritmo de lanzamientos y archivo de novedades | Un archivo de noticias enlazado por fecha, temas y RSS |
| [AI Tools Directory](https://aitoolsdirectory.com/) | Fichas escaneables con categorías y precio | Tarjetas con nombres reales y etiqueta de acceso solo si hay fuente |

## Fotografía

Cinco fotografías reales verificadas individualmente como gratuitas bajo la [licencia Unsplash](https://unsplash.com/license), que permite uso comercial y modificación. Consultadas el 25 de noviembre de 2026. AIAtlas conserva el crédito visible, identifica las imágenes como ilustrativas y sirve copias WebP locales de 1280 × 720. Las fotos de infraestructura y escritorios ilustran el tipo de actividad o equipo, sin atribuir su propiedad a las compañías mencionadas.

| Archivo | Fotógrafo y ficha original | Ubicación |
| --- | --- | --- |
| `bastidores-centro-datos.webp` | [Eric Stoynov](https://unsplash.com/photos/two-server-racks-filled-with-electronic-components-and-wires-k27hkqXuveo) | GPT‑6.1 Terra |
| `mesa-programacion-portatil.webp` | [Jakub Żerdzicki](https://unsplash.com/photos/a-laptop-computer-sitting-on-top-of-a-desk-next-to-a-keyboard-o9srZw5wDaE) | Gemini 4 Hydrogen |
| `cuaderno-apuntes-estudio.webp` | [Gabriel Cox](https://unsplash.com/photos/an-open-notebook-with-a-pen-on-a-wooden-desk-6e7F96dBlAA) | Tutorial de estudio |
| `escritorio-portatil-herramientas-ia.webp` | [Jakub Żerdzicki](https://unsplash.com/photos/a-desk-with-a-laptop-keyboard-mouse-and-a-plant-drgAjPfOXdE) | Guía de IA gratuita |
| `revision-documentos-portatil.webp` | [Jodie Cook](https://unsplash.com/photos/a-person-typing-on-a-laptop-on-a-desk-O5CN3J3r_L8) | Comparativa de documentos |

El favicon, la marca AIAtlas y su carátula social se generaron a partir de diseño tipográfico propio, sin IA. Las fichas del directorio usan iniciales tipográficas para evitar reutilizar logotipos de terceros sin procedencia y permiso verificados. Los archivos de logos heredados conservan sus rutas públicas.

## Fuentes primarias y pruebas de producto

| Trabajo | Evidencia disponible | Estado |
| --- | --- | --- |
| GPT‑6.1 Terra | [Notas de lanzamiento](https://help.openai.com/en/articles/9624314-model-release-notes), [ficha API](https://developers.openai.com/api/docs/models/gpt-6.1-terra) y [precios](https://developers.openai.com/api/docs/pricing) | Reportado por OpenAI. Sin benchmark editorial ejecutado |
| Gemini 4 Hydrogen | [Anuncio de Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) y [precios de AI Studio](https://aistudio.google.com/docs/pricing#gemini-4-hydrogen) | Reportado por Google. Sin benchmark editorial ejecutado |
| Calculadora | Datos, fecha, segmento y fuentes en `data/token-rates.ts` | Tarifas base en USD por millón. Revisar promociones, caché y tramos antes de afirmar una equivalencia |
| Planes del catálogo | Evidencia individual de ChatGPT, Claude, Gemini, Cursor, Perplexity y NotebookLM en `data/tool-reviews.ts` | Documentación oficial contrastada. Límites y disponibilidad pueden cambiar |
| Comparativa de documentos | Guía con entrada ficticia, clave de corrección y referencias de archivo de los dos proveedores | Protocolo editorial. Falta ejecutar y documentar con las cuentas y planes elegidos |
| Cinco fichas comparativas restantes | Encargo y criterio propios del catálogo, sin resultados numéricos | Pendientes de ampliación y prueba |

Al registrar un nuevo ensayo, añade fecha, servicio, modelo o plan, superficie, material permitido, prompt, criterio acordado, resultado y límites. Distingue comprobación documental, experiencia reproducible y estimación.

## Registro técnico local

- Entorno: Node 26.13.1, Next.js 16.4.6, Brave headless y servidor de producción local. El build usó Webpack por la restricción previa de puertos de Turbopack en el sandbox.
- El rastreo HTTP comprobó 124 canónicas con respuesta 200, 8 destinos adicionales, 11 recursos de imagen, 5 carátulas editoriales distintas, el canal RSS, el alias histórico 308 y nueve rutas con 404. Las 85 rutas del sitemap público anterior permanecen en el índice local.
- Se inspeccionaron las 124 páginas del sitemap y tres rutas auxiliares a 320 px. Se corrigieron desbordamientos en tablas y titulares. La revisión visual de portada, artículo y directorio se realizó a 390 y 1440 px. Los tiempos de localhost no se usan como Core Web Vitals de campo.
- La prueba en navegador comprueba 21 rutas a 320 y 1440 px con axe WCAG 2.0 y 2.1 A/AA e interacción real. Incluye búsqueda, filtros, índice, teclado, 404, imágenes principales, formulario de prompts, calculadora y aceptación, rechazo y retirada del consentimiento entre pestañas con Google interceptado.
- Se comprobó también con JavaScript desactivado que ambos formularios quedan bloqueados y muestran instrucciones, para evitar el envío de campos durante la carga.
- Caso de la calculadora: 2 000 tokens de entrada, 300 de salida y 10 000 solicitudes dan 35 y 70 USD al mes para las dos tarifas iniciales. También se comprobó un coste cero y el rechazo de solicitudes negativas.
- La consulta pública de `ads.txt` coincidió con `public/ads.txt`. La auditoría del lockfile informó de cero vulnerabilidades. La primera comprobación de 17 fuentes nuevas encontró un 403 en el editor de Science. El enlace ahora usa la copia del mismo artículo en Marshall University, comprobada con HTTP 200.
