# SEO de AIAtlas

## Decisiones de rastreo

- Dominio canónico `https://www.aiatlas.es`, tras el 308 del dominio raíz al dominio público final. `lib/seo.ts` aplica metadatos y canónica por ruta.
- Se conservan las URL del catálogo, guías, rankings, comparativas y páginas informativas. El alias `/mejor-ia-para-estudiar` mantiene 308 a `/app/mejor-ia-para-estudiar`. La guía de apuntes conserva su URL del blog. Las variantes invertidas de una comparativa publicada responden y apuntan a la canónica editorial del mismo par.
- El sitemap se genera a partir de los registros de contenido. Incluye archivos de noticias existentes, temas con artículos y las fotos de artículos. Los temas vacíos y `/buscar` son navegables con `noindex, follow` y quedan fuera del sitemap. La paginación de noticias es por URL a partir de doce piezas y cada página real tiene su canónica.
- Los artículos emiten `Article` o `NewsArticle` y `BreadcrumbList` con autoría, fechas, fuentes e imagen. Las fotos miden 1280 × 720, con `max-image-preview:large` y Open Graph propio. El canal de noticias está en `/noticias/rss.xml`.
- Verificar elegibilidad de Discover y transparencia editorial con la documentación de Google. La elegibilidad no garantiza distribución. Si crece la frecuencia, evaluar un sitemap de noticias limitado a las fechas exigidas por Google. [Discover](https://developers.google.com/search/docs/appearance/google-discover) · [Datos estructurados de artículos](https://developers.google.com/search/docs/appearance/structured-data/article) · [Políticas de Google News](https://support.google.com/news/publisher-center/answer/6204050)

## Mapa editorial y oportunidad

[KEYWORDS.csv](KEYWORDS.csv) vincula consulta principal, variantes, intención, URL y prioridad. La búsqueda observada para estudiar y resumir PDFs ofrece guías con listas de asistentes. En costes aparecen calculadoras con tarifas y volúmenes. El enfoque de AIAtlas es enseñar a comprobar citas, documentar una prueba repetible y ofrecer estimaciones con datos que el lector puede cambiar. Estas son hipótesis editoriales. No hay medición de volumen, dificultad ni posición del sitio disponible en esta sesión. [SERP de guías de PDF, ejemplo](https://iaproductivaweb.com/herramientas-ia/mejor-ia-resumir-pdfs-apuntes/) · [SERP de calculadoras, ejemplo](https://e-ficient.ai/calculadora-coste-tokens) · [Tendencias de España](https://trends.google.com/trending?geo=ES&hl=es)

- **Estudio.** La selección histórica responde a «qué herramienta usar». El tutorial responde a «cómo estudiar con los apuntes». El ranking ofrece exploración por fichas.
- **Documentos.** La página ChatGPT vs Claude es la URL principal para comparar esos dos asistentes al resumir. El futuro tutorial de NotebookLM debe centrarse en citas a un PDF y aportar una prueba propia.
- **Costes.** La calculadora cubre la estimación. Una futura guía de coste por tarea debe explicar medición, reintentos y comparación con facturas.
- **Noticias.** Los archivos por compañía agrupan novedades. Las noticias de modelo cubren el anuncio concreto. La ficha del producto mantiene la intención de acceso y plan.

La prioridad P1 refleja encaje con el producto y capacidad de publicar una respuesta útil. P2 exige una prueba o contraste pendiente. P3 queda para cuando haya capacidad editorial. Reordenar con impresiones, posición y relevancia de los 28 días más recientes.

## Línea base facilitada por el titular

| Medición | Ventana comunicada | Valor |
| --- | --- | --- |
| Search Console, propiedad sin filtros confirmados | Tres meses, fechas exactas pendientes | 10.900 impresiones, 13 clics, CTR medio del 0,1 % y posición media de 29,6 |
| Search Console, ritmo reciente | Días recientes, intervalo pendiente | Aproximadamente 600 impresiones diarias |
| Analytics | 28 días, fechas exactas pendientes | 27 usuarios activos y 2 s de interacción media |
| Objetivo | Horizonte progresivo | 10.000 impresiones diarias |

Son datos agregados facilitados por el titular. Las impresiones y clics de las siguientes URL se conservan tal como se facilitaron. Falta confirmar el intervalo exacto del desglose y sus filtros. Las cifras de Analytics necesitan verificación de consentimiento, flujo web y eventos antes de interpretar la retención. Comprueba en un recorrido autorizado la navegación interna, la emisión de `page_view` y la medición de `user_engagement`, con tiempo en primer plano. [Definición de interacción de GA4](https://support.google.com/analytics/answer/13391283?hl=es)

| URL | Impresiones | Clics |
| --- | ---: | ---: |
| /herramienta/gemini | 6.097 | 3 |
| /rankings/trabajo | 198 | 0 |
| /herramienta/kling | 107 | 0 |
| /herramienta/capcut-ai | 86 | 1 |
| /herramienta/n8n | 86 | 0 |
| /herramienta/adobe-firefly | 71 | 0 |
| /herramienta/poe | 41 | 0 |
| /herramienta/gamma | 39 | 0 |
| /herramienta/higgsfield | 36 | 1 |
| /herramienta/comfyui | 31 | 0 |
| /herramienta/runway | 28 | 0 |
| /herramienta/invideo-ai | 27 | 0 |
| /herramienta/veo | 24 | 0 |
| /herramienta/continue | 23 | 0 |
| /herramienta/cursor | 19 | 0 |

Consultas e impresiones del desglose facilitado, con intervalo exacto y cruce consulta–URL pendientes.

| Consulta | Impresiones |
| --- | ---: |
| gemini | 3.065 |
| gemini ai | 2.608 |
| capcut | 47 |
| kingia | 43 |
| n8n | 37 |
| adobe firefly | 24 |
| comfyui | 20 |
| mejores ias | 20 |
| n8n españa | 19 |
| mejores ia | 17 |
| n8n que es | 14 |
| canva ai | 13 |
| higgsfield | 12 |

«kingia» sirve como observación de demanda. Se reserva la ficha existente de Kling para la intención de producto y se deja el cruce pendiente de confirmación.

## Contraste con producción · 25 de noviembre de 2026

Las 15 rutas prioritarias respondieron y publicaban la canónica `https://aiatlas.es` en el HTML. Las fichas públicas usaban títulos con doble marca y el ranking de trabajo tenía título y descripción generales del sitio. La rama ya corrige esos metadatos de base y emite una canónica por ruta en `www`. Gemini conserva en local la revisión de `fdc80f4`, que mantiene la intención de producto de producción. El ranking incorpora una selección por tarea. n8n mejora la respuesta sobre acceso, precio y primer flujo dentro de la ficha existente.

En la muestra de resultados de búsqueda aparecieron definiciones, tablas de planes y tutoriales con integraciones de correo. La ficha de n8n se centra en una práctica sin cuentas externas, con una regla verificable en el límite, y explica cómo presupuestar ejecuciones. Para trabajo, los resultados combinaban asistentes y selecciones por categoría. El ranking ofrece criterios concretos junto a cada ficha y dirige las búsquedas de acceso gratuito a la guía existente. La muestra no equivale a un informe de posiciones de Google. [Referencia n8n](https://www.automatizapyme.com/herramientas-automatizacion/n8n/que-es) · [Referencia de productividad](https://www.novedadia.com/guias/mejores-herramientas-ia-trabajo-2026)

## Validación e importación de Search Console

La propiedad autenticada queda pendiente. Las métricas por consulta–URL de `KEYWORDS.csv` se completan cuando exista un desglose con filtros y fechas.

1. En *Rendimiento → Resultados de búsqueda*, selecciona la propiedad del dominio, tipo Web y últimos 28 días. Exporta CSV con consultas, páginas y fechas. Mantén la exportación sin modificar y fuera del repositorio.
2. Exporta el periodo anterior con los mismos filtros. Para un clúster prioritario, filtra la consulta exacta antes de exportar la pestaña Páginas, o filtra primero la URL y exporta Consultas. Esto permite identificar la URL real de cada búsqueda. Los CSV generales de consultas y páginas no deben cruzarse por orden de fila.
3. En una copia privada de `KEYWORDS.csv`, rellena periodo, impresiones, clics, CTR y posición con datos del filtro correspondiente. Distingue ceros reales de filas ausentes por agregación o límites. Usa la tabla de fechas para la media diaria y la comparación entre periodos equivalentes. [Exportación de informes de Search Console](https://support.google.com/webmasters/answer/12919797) · [Dimensiones y agregaciones](https://support.google.com/webmasters/answer/17011259)
4. Prioriza consultas informativas donde la página ya muestra demanda y el usuario puede obtener una respuesta mejor. Cuando dos URLs reciban impresiones de una misma consulta, compara su intención y contenido antes de cambiar enlaces, títulos o canónicas.

## Rendimiento y monetización

El rastreo local valida HTML, URLs, imágenes y metadatos. Los datos de campo de Core Web Vitals se revisan después de un despliegue autorizado, con prioridad en portada, noticias, guías y directorio. La rama mantiene la etiqueta de verificación existente de Search Console, sin confirmar acceso a la cuenta.

El `ads.txt` de producción en `www` coincide con la copia local. El 25 de noviembre de 2026, Brave interceptó intentos de carga de Google Analytics y AdSense al abrir Gemini en producción con una sesión limpia, antes de interactuar. Se abortaron ambas peticiones durante la prueba. La edición local omite AdSense y el build normal funciona sin ID de Analytics. Esta comprobación valida el comportamiento del navegador, con la medición real de la propiedad aún pendiente. Ver [ROADMAP.md](ROADMAP.md) para el estado de privacidad, CMP y afiliación.

## Fichas prioritarias y continuidad · 25 de noviembre de 2026

Las siete fichas mantienen su ruta canónica. La consulta de marca y el primer uso se cubren en la misma URL, con un título y una descripción propios. Gemini conserva su título, descripción, H1 y cuerpo. Las portadas de las guías de ficha se añaden a sus entradas actuales del sitemap. El marcado Article usa la fecha real de revisión y enlaza la autoría. En las noticias se distingue la fecha del anuncio y la de edición. El archivo de cada tema entra en el sitemap cuando tiene cobertura.

| Ficha | Búsqueda e intención | Referencia observada y enfoque de AIAtlas |
| --- | --- | --- |
| Kling AI | Kling AI precio, imagen a vídeo | Las guías en español combinan planes y generación. Esta ficha añade una prueba de continuidad, una hoja de decisión y un cálculo de coste por toma. [Muestra](https://humains.es/blog/kling-ai-guia-espanol) |
| CapCut AI | Subtítulos automáticos, gratis, Pro | Las guías separan web, móvil y escritorio. Aquí se comprueban cifras, negaciones, sincronización y archivo exportado con un guion común. [Muestra](https://mouzeclick.com/es/subtitulos-automaticos-capcut/) |
| Adobe Firefly | Créditos, precio, relleno generativo | La documentación de Adobe responde por separado a créditos y funciones. La ficha explica el coste y aporta una prueba de máscara y control de bordes. [Muestra](https://helpx.adobe.com/es/firefly/web/get-started/learn-the-basics/generative-credits-overview.html) |
| Poe | Poe IA, puntos, comparar bots | El centro de ayuda destaca el saldo y los costes por bot. La ficha liga el gasto a un caso de clasificación que se puede corregir con una clave. [Muestra](https://help.poe.com/hc/es/articles/19944206309524-Preguntas-frecuentes-sobre-Poe) |
| Gamma | Gamma IA, presentaciones, exportación a PowerPoint | Los resultados muestran guías de creación y formatos. La propuesta comprueba hechos, autoridad para decidir, permisos y exportación con la misma presentación. [Muestra](https://syaxis.ai/es/blog/gamma-presentaciones-guia) |
| Higgsfield | Higgsfield AI, cámara, precio | Las referencias explican preajustes y consumo. Se añaden un registro de fotogramas, un criterio de montaje y un cálculo de intentos. [Muestra](https://humains.es/blog/higgsfield-ai-guia-espanol) |
| ComfyUI | ComfyUI instalación, nodos básicos, local | Los tutoriales de entrada se centran en instalar y generar. La ficha empieza con tres nodos integrados, sin modelo, y verifica dos archivos concretos. [Muestra](https://www.youtube.com/watch?v=Y9XNBFVC7us) |

Se revisaron las recomendaciones de Google sobre vistas previas grandes, pertinencia y calidad de imagen, índices de imágenes, autoría visible y datos estructurados. Las fotos nuevas tienen 1280 × 720, licencia registrada y texto alternativo en sus fichas. Discover depende de la indexación y de sus políticas. [Google Discover](https://developers.google.com/search/docs/appearance/google-discover?hl=es-419) · [Google Imágenes](https://developers.google.com/search/docs/appearance/google-images?hl=es) · [Marcado de artículos](https://developers.google.com/search/docs/appearance/structured-data/article)

## Autoría, fichas y actualidad · 26 de noviembre de 2026

El perfil de Jaime Gamito Rivas incorpora `ProfilePage` y `Person`, enlazado desde Sobre AIAtlas y el índice de autores. Las publicaciones conservan su firma colectiva y su autor estructurado. Las fichas de NotebookLM, ChatGPT y Runway reciben metadatos, portadas y enlaces contextuales propios en sus rutas anteriores. Gemini conserva el contenido y el objetivo de la ficha.

| Ruta | Intención y utilidad diferencial |
| --- | --- |
| `/herramienta/chatgpt` | ChatGPT gratis, archivos y comprobación de respuestas. La ficha ayuda a extraer cinco campos y redactar a partir de una tabla revisada; la comparativa conserva la intención de elegir entre ChatGPT y Claude. [Planes](https://chatgpt.com/pricing/) |
| `/herramienta/notebooklm` | NotebookLM, Gemini Notebook, citas y documentos. Se conserva el término histórico en título y URL; la ficha trata el cuaderno de fuentes y remite a las citas. El asistente general conserva su ficha de Gemini. [Cambio de nombre confirmado por Google](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) |
| `/herramienta/runway` | Qué es Runway, plan gratis y créditos. Las guías de introducción en español cubren generación y planes. AIAtlas añade un recorte de control y el coste por segundo utilizable, incluyendo los descartes. [Referencia observada](https://humains.es/blog/runway-guia-espanol) |

Las noticias sobre GPT-6.2 separan la pestaña Chat del anuncio anterior sobre la API. Los artículos de actualidad documentan fecha de anuncio y pieza de contexto. Las cinco portadas WebP de 1280 × 720 se enlazan desde sitemap y metadatos sociales. [Perfil de autor en Google Search](https://developers.google.com/search/docs/appearance/structured-data/profile-page) · [Guía de Google Discover](https://developers.google.com/search/docs/appearance/google-discover)

Se consultó la documentación vigente de AdSense sobre contenido original y relevante, navegación y experiencia de lectura. Esta edición añade material propio comprobable y enlaces hacia las piezas relacionadas. La aprobación corresponde a Google. [Cuenta no aprobada](https://support.google.com/adsense/answer/81904?hl=es) · [Preparación del sitio](https://support.google.com/adsense/answer/7299563?hl=es)

## Cierre del candidato

El enlace a la metodología y la firma colectiva están disponibles desde artículos, guías de ficha, fichas breves y comparativas. Las correcciones de fecha de Terra e Hydrogen afectan a sus noticias y conservan sus URL. La ficha de Gemini conserva texto y metadatos. Las fechas de publicación efectiva aún deben indicarse antes de estrenar la edición. [Cierre de publicación](docs/CIERRE-PRODUCCION.md)
