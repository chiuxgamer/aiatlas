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

El favicon, la marca AIAtlas y su carátula social se generaron a partir de diseño tipográfico propio, sin IA. El directorio usa iniciales para las marcas pendientes de verificación. El símbolo de n8n tiene procedencia y condiciones registradas al final de este documento. Los archivos de logos heredados conservan sus rutas públicas.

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

## n8n y ranking de trabajo · 25 de noviembre de 2026

- `n8n-escritorio-pedidos.webp` es una fotografía de Chu CHU tomada con Canon EOS RP, con crédito visible en la ficha. Copia local recortada a 1280 × 720, aproximadamente 57 KiB. [Foto original](https://unsplash.com/photos/a-cluttered-desk-with-laptop-phone-and-papers-EiKKUU7FR4o) · [Licencia Unsplash](https://unsplash.com/license)
- `public/brands/n8n-symbol.svg` es el símbolo rosa oficial sin modificar, en un recuadro del directorio. n8n invita a usar su material de prensa en publicaciones y contempla el símbolo para formatos pequeños. [Página de prensa](https://n8n.io/press/) · [Guía de marca](https://guidelines.n8n.design/logo) · [Archivo original](https://guidelines.n8n.design/downloads/logo/symbol/n8n-symbol-accent.svg)
- Precios contrastados en euros con facturación anual. Community Edition sujeta a Sustainable Use License. Se revisaron las unidades comerciales de Make y Zapier. [n8n](https://n8n.io/pricing/) · [Licencia](https://support.n8n.io/article/can-i-use-your-license-for-my-use-case) · [Make](https://www.make.com/pricing) · [Zapier](https://zapier.com/pricing)
- Prueba práctica en n8n Community 2.49.6, ejecutada en local desde CLI con Node 26.13.1 y datos ficticios. Flujo Manual Trigger → Edit Fields (pedido PED-001, importe numérico) → If (importe ≥ 100). Los valores 120 y 100 salieron por la rama verdadera y 99 por la falsa. Cada salida conservó los dos campos y la rama opuesta quedó vacía. El ensayo no usó credenciales, IA, servicios conectados ni envíos.
- El ranking enlaza Gemini, NotebookLM, Gamma y n8n como candidatos a probar por tarea. Los criterios describen cómo verificar la salida. Solo se reporta un resultado de producto cuando existe una prueba identificada.
- Las ocho fuentes del artículo devolvieron HTTP 200. La página de la fotografía se contrastó en el índice web y mediante descarga directa. El servidor de fotos aplica controles distintos a algunos clientes HTTP automatizados.

## Verificación de la continuación

- Build de producción con Webpack, ESLint, TypeScript y `npm audit` completos. La auditoría devolvió cero avisos y el lockfile quedó intacto.
- El sitemap local tiene 124 URL y coincide con el de `fdc80f4`. Conserva las 85 rutas del sitemap público recuperado durante la sesión. El rastreo comprueba canónicas, títulos y descripciones únicos, 18 recursos visuales, el RSS, el 308 histórico y nueve respuestas 404.
- Brave y axe comprobaron 24 rutas a 320 y 1440 px. La prueba recorre búsqueda, filtros, navegación por teclado, el flujo de ranking a n8n, índice, progreso de lectura, preguntas frecuentes, calculadora, generador y consentimiento. Las peticiones de Google fueron interceptadas con un ID ficticio.
- Recuento en el cuerpo renderizado en Brave: n8n, 1.500 palabras; Gemini, 1.608; tutorial de estudio, 1.313; guía de IA gratuita, 1.330; ChatGPT vs Claude, 1.352. El recuento por sí solo no acredita el ensayo editorial. La comparativa de documentos sigue pendiente de ejecución.

## Fichas y actualidad · 25 de noviembre de 2026

Los recursos son fotografías reales servidas localmente en WebP de 1280 × 720. Cada ficha enlaza el original y muestra el crédito. Las fotos se consultaron el 25 de noviembre de 2026 bajo la [licencia Unsplash](https://unsplash.com/license). Son ilustrativas. No corresponden a resultados de los generadores ni a instalaciones de las empresas mencionadas.

| Archivo | Autor y fuente | Uso |
| --- | --- | --- |
| `kling-reportaje.webp` | [Jakub Żerdzicki](https://unsplash.com/photos/professional-camera-rig-with-monitor-and-lenses-feySQdnLQv0) | Kling |
| `capcut-reportaje.webp` | [Rohit Kumar](https://unsplash.com/photos/computer-monitor-displaying-video-editing-timeline-at-night-MEPpAPCXUL8) | CapCut. Pantalla ilustrativa de edición |
| `firefly-reportaje.webp` | [Jakub Żerdzicki](https://unsplash.com/photos/a-woman-is-drawing-on-a-tablet-with-a-pencil-68ITkIiVOHs) | Adobe Firefly |
| `poe-reportaje.webp` | [Jakub Żerdzicki](https://unsplash.com/photos/laptop-phone-and-notebook-on-a-wooden-desk-Qw_WS6EFY00) | Poe |
| `gamma-reportaje.webp` | [Product School](https://unsplash.com/photos/people-in-conference-with-projector-screen-in-front-xeEukPZjZi0) | Gamma |
| `higgsfield-reportaje.webp` | [Jakub Żerdzicki](https://unsplash.com/photos/filmmakers-setup-with-cameras-lenses-and-monitors-na8R4tWL73I) | Higgsfield |
| `comfyui-reportaje.webp` | [Andrey Matveev](https://unsplash.com/photos/inside-a-computer-case-with-graphics-card-and-fans-wdbXQaD6m_Y) | ComfyUI y entrada de la prueba local |
| `neon-reportaje.webp` | [Bayu Syaits](https://unsplash.com/photos/laptop-and-phone-on-a-desk-with-coding-software-open-oYzjGQ7LCVE) | Gemini 4 Neon |
| `fable-reportaje.webp` | [Daniil Komov](https://unsplash.com/photos/laptop-with-code-headphones-phone-and-mouse-on-desk-41cG8-U74lc) | Fable y Mythos |
| `nvidia-reportaje.webp` | [imgix](https://unsplash.com/photos/server-racks-in-data-center-klWUhr-wPJ8) | Resultados de NVIDIA |
| `ignite-reportaje.webp` | [Compagnons](https://unsplash.com/photos/people-working-on-laptops-at-a-table-Uywp-JHgVP4) | Microsoft Ignite |
| `astra-reportaje.webp` | [Sora Sagano](https://unsplash.com/photos/a-desk-with-a-monitor-keyboard-mouse-and-a-camera-kNqeQAtQafE) | GPT-6.2 Astra y Sol |

El archivo `public/brands/comfyui-logomark.svg` es «Logomark Ink» del [paquete oficial de Comfy](https://media.comfy.org/website/comfy-org-brand-assets.zip). Se conserva intacto. La [guía oficial de marca](https://comfy.org/brand/) permite el uso en referencias que describan el producto, como tutoriales y reseñas, sin sugerir patrocinio o aval.

| Trabajo | Modalidad y evidencia |
| --- | --- |
| Kling, CapCut y Firefly | Documentación primaria y protocolo propio de continuidad, revisión de subtítulos o máscara. El ejemplo de créditos de Kling usa valores hipotéticos. No se inició generación de material. |
| Poe, Gamma e Higgsfield | Documentación primaria y protocolo propio con clave de clasificación, revisión de exportación o aceptación de un movimiento de cámara. El ejemplo de créditos de Higgsfield usa valores hipotéticos. Ejecución de producto pendiente. |
| ComfyUI | Prueba local el 25 de noviembre en ComfyUI v0.46.3, CPU, API local con extensiones y nodos remotos deshabilitados. Se cargó el WebP de 1.280 × 720 y se ejecutó LoadImage → ImageScaleBy con Lanczos → SaveImage. Factores 0,5 y 0,75. Se verificaron con Pillow los PNG de 640 × 360 y 960 × 540. Sin modelo, generación de imagen, cuenta ni pago. |
| Noticias | Anuncios primarios confirmados. El cálculo del peso de centros de datos de NVIDIA se hizo sobre las cifras publicadas. Las propuestas de evaluación son análisis editorial. |
| Precios | CapCut en la vista mensual española, Firefly con IVA y sin restar promociones, Poe en dólares con facturación anual, Higgsfield y Comfy Cloud en dólares. Kling y Gamma remiten a la compra para confirmar la cuota de la cuenta. Su acceso inicial está documentado. |

La descarga HTTP directa respondió para 27 de las 30 referencias oficiales nuevas. Gamma Precios y dos páginas de ayuda de Poe bloquearon curl con HTTP 403. Los tres documentos pudieron consultarse mediante el índice web, con los enlaces oficiales conservados.

### Verificación local de esta edición

- Build de producción, ESLint y TypeScript superados. El rastreo compara la versión contra las 124 canónicas de partida y valida 135 canónicas, 43 recursos de imagen, 19 piezas con portadas distintas, el RSS, el 308 histórico y nueve rutas con 404.
- Brave con axe en 39 rutas a 320 y 1440 px. Se probaron buscador, filtros, dos símbolos oficiales, índices, progreso, formularios, calculadoras, teclado y las siete fichas nuevas. Revisión visual de portada, noticias, catálogo y ficha a 390 y 1440 px.
- La prueba del presupuesto cubre margen, coste superior al saldo e importe inválido. La prueba de analítica usa un ID ficticio e intercepta Google. Comprueba que el tag espera al permiso, que hay una vista inicial y otra por navegación interna, que la URL de búsqueda omite parámetros y fragmentos y que la retirada elimina la cookie entre pestañas.
- Recuento del contenido renderizado: nueve fichas, dos guías del blog y una comparativa superan las 1.300 palabras. Las siete fichas nuevas tienen entre 1.371 y 1.442 palabras en el cuerpo principal, incluyendo preguntas y ejemplos. Las noticias se evalúan por hechos, contexto y fuentes.

## Autoría, fichas y actualidad · 26 de noviembre de 2026

Las cinco portadas son fotografías reales de 1280 × 720 servidas en WebP y acreditadas al pie. [Licencia Unsplash](https://unsplash.com/license)

| Archivo | Fuente y autor |
| --- | --- |
| `chatgpt-nov26.webp` | [SumUp](https://unsplash.com/photos/a-person-sitting-in-front-of-a-laptop-computer-N8Snv9CY37Q) |
| `notebooklm-nov26.webp` | [Julio Lopez](https://unsplash.com/photos/person-working-on-laptop-and-notebook-at-desk-1ZJRMbQrj64) |
| `runway-nov26.webp` | [Detail .co](https://unsplash.com/photos/camera-monitor-and-microphone-setup-for-recording-JrhuWchYQOQ) |
| `chatgpt-chat-nov26.webp` | [Yen Vu - 烟雨](https://unsplash.com/photos/notebook-and-laptop-sit-on-a-work-desk-TdgfSyDoWBE) |
| `google-evaluacion-nov26.webp` | [Julio Lopez](https://unsplash.com/photos/a-young-woman-studying-and-writing-notes-at-a-desk-Juj-Mi2b0DA) |

- ChatGPT y NotebookLM. El guion y las actas son ficticios y se pusieron a disposición como texto y CSV. Una comprobación local con Python 3.9.6 contrastó las cinco filas y sus identificadores contra A03 y A05. En una sesión aislada de Brave, ChatGPT impidió el acceso al editor con HTTP 403 y Gemini Notebook pidió inicio de sesión. Claude mostró HTTP 403. La comprobación de la clave no evalúa respuestas de estos productos.
- Runway. Se contrastaron plan, asignación de créditos y referencias de precios. Brave abrió la entrada al servicio sin editor de generación utilizable en esa sesión. FFmpeg 9.0.2 aplicó un recorte central de 405 × 720 a la portada real de 1.280 × 720. Se aplicó `format=rgb24,crop=405:720:437:0:exact=1` y se confirmó el tamaño de salida con sips. El recorte valida la preparación de encuadre y no se atribuye a Runway. Dos referencias del centro de ayuda devolvieron HTTP 403 con curl y se contrastaron a través del índice web.
- n8n y ComfyUI. Se reutilizaron sus pruebas registradas y se marcó su alcance en las fichas. Los ejercicios documentales se identifican como propuestas; el perfil del fundador no se usa como aval de los ensayos.
- Actualidad. Las dos nuevas piezas citan las notas del 23 de noviembre de OpenAI y el anuncio de Google DeepMind del 24 de noviembre. Sus fechas editoriales corresponden a la edición local del 26 de noviembre. Confirmar fecha pública efectiva durante la preparación del despliegue.

- Validación de la edición con build, ESLint y TypeScript. El rastreo local confirmó 139 canónicas e incluyó íntegramente los sitemaps de 85 y 135 rutas. Comprobó 53 recursos de imagen y 24 piezas con portada distinta. En Brave se probaron 46 rutas a 320 y 1440 px con axe. La prueba de interacción descargó el CSV, siguió los perfiles y los enlaces de metodología y comprobó Analytics con un ID ficticio. La verificación visual incluyó perfil, ficha y noticia a 390 y 1440 px.

## Cierre de las nueve noticias

Se contrastó el encabezado con fecha del proveedor y las afirmaciones principales, con la fecha de la edición local separada. En Terra se corrigió la fecha y el titular; el bloque del 24 de noviembre de OpenAI corresponde a otro anuncio. En Hydrogen se distinguió la fecha de primera publicación de la fecha de actualización que muestra Google. Las URL de AIAtlas se conservan.

| Noticia | Fecha de origen | Fuente primaria |
| --- | --- | --- |
| GPT-6.2 en la pestaña Chat | 23 de noviembre de 2026 | [OpenAI, notas de ChatGPT](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| Humanity’s First Exam | 24 de noviembre de 2026 | [Google DeepMind](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/humanitys-first-exam/) |
| GPT-6.1 Terra | 26 de octubre de 2026 | [OpenAI, registro de modelos](https://help.openai.com/en/articles/9624314-model-release-notes) |
| Gemini 4 Hydrogen | 12 de noviembre de 2026, actualizado el 16 | [Google, anuncio y disponibilidad](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) |
| Gemini 4 Neon | 18 de noviembre de 2026 | [Google, anuncio y disponibilidad](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) |
| Claude Fable y Mythos 5.2 | 9 de noviembre de 2026 | [Anthropic, anuncio y tarifas](https://www.anthropic.com/claude-fable-and-mythos-5-2) |
| Resultados de NVIDIA | 17 de noviembre de 2026, trimestre cerrado el 25 de octubre | [NVIDIA, comunicado de resultados](https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027) |
| Copilot Workspaces en Ignite | 17 de noviembre de 2026 | [Microsoft, comunicado de Ignite](https://news.microsoft.com/source/2026/11/17/microsoft-ignite-2026-empowering-human-ambition-intelligence-and-trust/) |
| GPT-6.2 Astra y Sol en la API | 17 de noviembre de 2026 | [OpenAI, registro de modelos](https://help.openai.com/en/articles/9624314-model-release-notes) · [Registro de la API](https://developers.openai.com/api/docs/changelog) |

Las portadas de estas noticias se cotejaron con el inventario de fotografías con licencia y sus atribuciones. Se mantuvieron las fotografías reales y el carácter ilustrativo. En las fichas, los ejercicios propuestos y los resultados ejecutados conservan sus etiquetas. Las capturas de la ficha de Gemini son `gemini-interfaz-publica.webp` (interfaz) y `gemini-ejercicio-pedidos.webp` (tabla ficticia de ejercicio propio). Su cubierta real es `gemini-google-escritorio.webp`, acreditada a [Kevin Bhagat](https://unsplash.com/photos/laptop-on-desk-edMu3cQKrho).

La comprobación local conservó 139 canónicas. El rastreo verificó el acceso a la firma de Redacción y a la metodología desde todos los artículos, fichas y comparativas del sitemap. Se cotejaron las 26 imágenes editoriales referenciadas con el inventario. Aviso legal y privacidad renderizaron sus campos con datos ficticios. Brave y axe verificaron 46 rutas a 320 y 1440 px. Analytics se probó con el ID ficticio y terceros interceptados. Se comprobó que el consentimiento de publicidad queda denegado, que la cookie se configura con caducidad fija y que la retirada detiene la carga.

## Revalidación de tarifas · 21 de diciembre de 2026

Páginas oficiales leídas el 21-dic-2026 (texto servido y, cuando la página se genera con JavaScript, texto visible en Brave sin sesión). Solo se corrige lo que tiene prueba en la fuente oficial.

| Resultado | Detalle | Fuente |
| --- | --- | --- |
| Sin cambios | Google AI Plus, Pro y Ultra (4,99 / 21,99 / 99,99 / 219,99 €; Ultra con límites de 5 y 20 veces los de Pro) | [Google](https://gemini.google/es/subscriptions/?gl=ES&hl=es) |
| Sin cambios | ChatGPT Plus 20 USD; Claude Pro 20 (17 anual), Max 100, Ultra 200; ElevenLabs 6/22/99 USD | [OpenAI](https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus) · [Claude](https://claude.com/pricing) · [ElevenLabs](https://elevenlabs.io/pricing) |
| Sin cambios | Microsoft 365 Personal 10, Familia 13, Premium 22, Pro 110 € (ofertas del primer mes 7 y 15 €) | [Microsoft](https://www.microsoft.com/es-es/microsoft-copilot/for-individuals) |
| Sin cambios | GitHub Copilot Pro 10, Pro+ 39, Max 100, Business 19 USD; Devin Pro 20, Max 200 USD | [GitHub](https://github.com/features/copilot/plans) · [Devin](https://devin.ai/pricing) |
| Sin cambios | Primeros planes de pago y planes de equipo de 16 herramientas (Descript, Pika, HeyGen, Opus Clip, Bolt, v0, Tavily, Pinecone, Weaviate, Synthesia, Otter, Fireflies, Beautiful.ai, Jasper…) | Páginas de precios enlazadas en cada ficha |
| Sin cambios | fal FLUX.1 [schnell] 0,003 USD por imagen de 1 MP; BFL FLUX 3 Image 1K 0,048, Klein 0,009, FLUX.2 [pro] 0,03 + 0,015, Kontext [pro] 0,04; Replicate flux-dev 0,025; Recraft V4.1 0,035 | [fal](https://fal.ai/pricing) · [BFL](https://bfl.ai/pricing) · [BFL docs](https://docs.bfl.ai/quick_start/pricing) · [Replicate](https://replicate.com/pricing) · [Recraft](https://www.recraft.ai/docs/api-reference/pricing) |
| Sin cambios | AssemblyAI 0,21 / 0,15 / 0,30 USD por hora y 15 USD por millón de caracteres; Deepgram Nova-3 0,0043 y 0,0048 (promoción) USD por minuto, Aura-2 0,030 USD por mil caracteres | [AssemblyAI](https://www.assemblyai.com/pricing) · [Deepgram](https://deepgram.com/pricing) |
| **Corregido** | Stability AI retiró su API de imagen (Core, Ultra, SD 3.5, edición y ampliación) el 10-dic-2026. Se retiran sus tarifas | [Notas de versión](https://docs.stability.ai/release-notes) |
| **Corregido** | FLUX.1 [dev] ya no figura en la tabla de precios de Black Forest Labs. Se retira su tarifa en BFL (sigue en Replicate) | [BFL](https://bfl.ai/pricing) |
| **Corregido** | Mistral ya no muestra «Estudiantes Pro» (5,99 USD); sus datos estructurados listan «Vibe Education» a 0 USD, sin confirmación en el texto visible. No se publica precio. Le Chat Pro pasa a llamarse Vibe Pro (14,99 USD) | [Mistral](https://mistral.ai/pricing) |
| **Actualizado** | Tipo del BCE: 1,0707 USD por euro (21-dic-2026; antes 1,0856 del 2-dic). Todas las aproximaciones en euros se recalculan | [BCE](https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml) |
| Sin revalidar | Adobe Firefly (403), CapCut y Suno (precios de otro país según la conexión), MagicSchool (403), Perplexity (sin importes al cargar), Ideogram Plus (no muestra el importe), Lovable (muestra 25 € en vez de 25 USD) | Se conserva el dato anterior con su fecha |

Verificación: `npm test`, `tsc`, ESLint y build con Webpack correctos; build con Turbopack correcto con `turbopack.root` temporal (no guardado). Brave + axe en 21 rutas a 375 px (CPU ×4 y red limitada) y 1440 px: sin violaciones, sin desbordes, CLS 0 y LCP local por debajo de 0,7 s.

## Suno vs Udio · decisión del 21 de diciembre de 2026
**Decisión: completar y mantener indexada** (no `noindex`). Hay evidencia oficial suficiente para una decisión útil: Udio tiene la descarga desactivada desde el 17-feb-2026 y el uso comercial en Suno exige plan de pago y descarga permitida.

| Dato | Fuente oficial | Estado |
|---|---|---|
| Planes, precios, créditos y descargas de Suno | suno.com/pricing | Confirmado. Muestra «$» sin código de moneda; en otra conexión mostró moneda local |
| Uso comercial, titularidad, remezclas y voces de Suno | suno.com/terms (revisión 10-ago-2026, vigente 3-sep-2026), help.suno.com 9601665 y 2425729 | Confirmado; las condiciones se leyeron en parte |
| Descarga desactivada en Udio | help.udio.com 12683565 (17-feb-2026) | Confirmado |
| Términos de transición y acuerdos con Universal y Warner | help.udio.com 12874375 (19-nov-2025) | Confirmado; los términos no se pudieron leer |
| Subida de audio, voces, prueba y cancelación en Udio | help.udio.com 10754328, 12055317, 13338649, 10739199 | Confirmado |
| Precios de Udio | udio.com/pricing sin contenido legible | **No consta**; la ayuda solo los usa como ejemplo y así se indica |
| Calidad musical | — | No comparada: sin pruebas propias. Se ofrece un ejercicio reproducible |

### Cautela sobre derechos de Suno (revisión previa a publicar, 21-dic-2026)
| Cuestión | Qué dice la fuente | Cómo se publica |
|---|---|---|
| Uso comercial | suno.com/terms lo liga a una descarga permitida por el plan; help 2425729 dice que lo creado gratis es no comercial | Se piden las dos comprobaciones: plan al crear y descarga permitida |
| Derechos retroactivos | help 2425729: no por defecto; casos concretos, sin garantía | No se presumen |
| Descargas | help 13926209: Free hasta 7 de prueba en total; Pro 20 y Premier 60 al mes. help 13876865 distingue cuentas anteriores y posteriores al 3-sep-2026 | Se indican las de prueba, solo uso personal |
| Licencia y copyright | terms: cede derechos propios, sin garantizar que exista copyright | Se distinguen |
| Contradicciones | La FAQ 13614785 sigue hablando de cambios «próximos» de septiembre de 2026 | Sin permisos absolutos; lectura prudente |

Las páginas de ayuda no muestran fecha. Las cláusulas finales de las condiciones no se leyeron.
