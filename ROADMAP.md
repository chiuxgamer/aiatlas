# Roadmap de AIAtlas

## Antes de autorizar producción

- La presentación del fundador está aprobada e incorporada. Completar el aviso legal y la privacidad con el titular. Reunir en privado la identidad o razón social, domicilio y contacto del prestador, NIF y datos registrales cuando procedan. Confirmar para cada tratamiento su finalidad, base jurídica, proveedores, transferencias cuando apliquen y plazo de conservación. Confirmar qué datos se pueden publicar antes de incorporarlos. [LSSI, art. 10](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758#a10) · [RGPD, art. 13](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=es)
- Confirmar vigencia y fecha de primera publicación de las nueve noticias locales y de la comparativa ampliada antes de su primera publicación efectiva. Conservar en las guías la fecha original y documentar cambios sustanciales.
- Confirmar fechas y filtros de los datos resumidos en SEO.md, contrastar las URL con impresiones fuera del sitemap y comprobar Analytics con un flujo de prueba autorizado.
- Mantener anuncios y afiliación sin activar. El dominio tiene `ads.txt`, que se conserva. Antes de reconsiderar AdSense, revisar originalidad, profundidad, páginas incompletas y navegación. Probar una CMP certificada con TCF donde corresponda al tipo de anuncios y al territorio. Cualquier nueva revisión requiere la decisión del titular. [Requisitos de consentimiento](https://support.google.com/adsense/answer/13554116?hl=es) · [Calidad del sitio para AdSense](https://support.google.com/adsense/answer/7299563?hl=es)
- Dar prioridad al control de las cargas públicas detectadas en [SEO.md](SEO.md) cuando se autorice trabajar sobre producción. Comprobar una sesión limpia y la elección de preferencias en el despliegue candidato.

## Mes editorial

- Ejecutar las comparativas con archivos o repositorios permitidos y publicar resultados que se puedan citar. Ampliar las cinco fichas preliminares al estándar editorial de 1 300 palabras cuando el caso lo justifique.
- Las siete fichas prioritarias ya están ampliadas. Ejecutar los seis protocolos documentales cuando exista acceso autorizado. ChatGPT, NotebookLM y Runway ya tienen ficha extensa. Seguir con Cursor, Claude, Google Veo, InVideo y Continue según demanda. Revisar la profundidad de las demás fichas y descartar puntuaciones heredadas que carezcan de evidencia.
- Seguir el [calendario](CALENDARIO-EDITORIAL.md), ajustar con [el mapa de consultas](KEYWORDS.csv) y cubrir los temas con anuncios originales y análisis que explique sus consecuencias para el lector.
- Analizar si el directorio necesita selección por presupuesto después de verificar tarifas base y condiciones de acceso. Añadir tarifas a la calculadora solo con segmento, fecha y fuente oficial.

## Después de un despliegue autorizado

- Verificar sitemap, robots, ads.txt y redirecciones del host. Separar crecimiento orgánico real de cambios de estacionalidad, marca o agregación de la propiedad.
- Comprobar Web Vitals de campo y revisar Search Console cada semana. Considerar oportunidades Google News y Discover cuando haya historial suficiente. Mantener transparente cualquier vínculo comercial con aviso cercano y `rel="sponsored"`.
- El objetivo es llegar de la referencia comunicada de 600 a 10 000 impresiones diarias reales. Evaluar periodos equivalentes y calidad de visitas. No fijar una trayectoria hasta importar la línea base verificada.

## Recuperación de versión

- `caa256f` es el punto de recuperación de la edición local anterior. Para revisarla sin alterar la rama en uso, crear un árbol de trabajo separado desde ese commit.
- Si se autoriza un despliegue, anotar primero el identificador de la versión pública activa y conservar su acceso desde el historial del proveedor. Probar el candidato sin asociar el dominio. Antes del cambio, guardar el sitemap público y verificar rutas prioritarias, consentimiento y fechas editoriales. Si aparecen pérdidas de rutas, fallos de canónicas o peticiones de terceros antes del permiso, volver a asociar el dominio a la versión pública guardada.

Presupuesto adicional: 0 €.

### Secuencia para un despliegue reversible

1. Tras recibir autorización, confirmar el commit candidato, el identificador del despliegue público activo y su posibilidad de recuperación. Guardar fuera del repositorio el sitemap público y el de esta edición base. Confirmar que las fechas públicas de las noticias y guías correspondan a su primera publicación.
2. Verificar el candidato sin tocar el dominio principal. Ejecutar `python3 scripts/smoke.py URL_DEL_CANDIDATO SITEMAP_DE_BASE` y comprobar la presencia de las 85 URL originales y de las 135 de `caa256f`. Revisar especialmente la URL, la canónica y la respuesta de Gemini. Probar una sesión limpia y otra con el consentimiento retirado.
3. Tras asociar el dominio, volver a comprobar canónicas, sitemap, robots, ads.txt y el comportamiento del candidato desde una sesión limpia. Si falta una URL, cambió indebidamente una canónica o un tercero se carga antes del consentimiento, recuperar el despliegue anterior desde el proveedor y repetir la comprobación pública.
