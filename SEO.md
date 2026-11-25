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

## Importar datos de Search Console

La cifra aproximada de 600 impresiones diarias procede del propietario. Las 10 000 son un objetivo. Esta sesión carece de acceso autenticado a la propiedad y las columnas de métricas quedan vacías.

1. En *Rendimiento → Resultados de búsqueda*, selecciona la propiedad del dominio, tipo Web y últimos 28 días. Exporta CSV con consultas, páginas y fechas. Mantén la exportación sin modificar y fuera del repositorio.
2. Exporta el periodo anterior con los mismos filtros. Para un clúster prioritario, filtra la consulta exacta antes de exportar la pestaña Páginas, o filtra primero la URL y exporta Consultas. Esto permite identificar la URL real de cada búsqueda. Los CSV generales de consultas y páginas no deben cruzarse por orden de fila.
3. En una copia privada de `KEYWORDS.csv`, rellena periodo, impresiones, clics, CTR y posición con datos del filtro correspondiente. Distingue ceros reales de filas ausentes por agregación o límites. Usa la tabla de fechas para la media diaria y la comparación entre periodos equivalentes. [Exportación de informes de Search Console](https://support.google.com/webmasters/answer/12919797) · [Dimensiones y agregaciones](https://support.google.com/webmasters/answer/17011259)
4. Prioriza consultas informativas donde la página ya muestra demanda y el usuario puede obtener una respuesta mejor. Cuando dos URLs reciban impresiones de una misma consulta, compara su intención y contenido antes de cambiar enlaces, títulos o canónicas.

## Rendimiento y monetización

El rastreo local valida HTML, URLs, imágenes y metadatos. Los datos de campo de Core Web Vitals se revisan después de un despliegue autorizado, con prioridad en portada, noticias, guías y directorio. La rama mantiene la etiqueta de verificación existente de Search Console, sin confirmar acceso a la cuenta.

El `ads.txt` del dominio raíz redirige al host final. El archivo de producción se comparó con la copia local. AdSense sigue sin cargador y no se solicitó una revisión. Ver [ROADMAP.md](ROADMAP.md) para el estado de privacidad, CMP y afiliación.
