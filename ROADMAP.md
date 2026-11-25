# Roadmap de AIAtlas

## Antes de autorizar producción

- Completar el aviso legal y la privacidad con el titular. Reunir en privado la identidad o razón social, domicilio y contacto del prestador, NIF y datos registrales cuando procedan. Confirmar para cada tratamiento su finalidad, base jurídica, proveedores, transferencias cuando apliquen y plazo de conservación. Confirmar qué datos se pueden publicar antes de incorporarlos. [LSSI, art. 10](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758#a10) · [RGPD, art. 13](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=es)
- Revisar las fechas de primera publicación de las noticias y de la comparativa ampliada antes de su primera publicación efectiva. Conservar en las guías la fecha original y documentar cambios sustanciales.
- Confirmar fechas y filtros de los datos resumidos en SEO.md, contrastar las URL con impresiones fuera del sitemap y comprobar Analytics con un flujo de prueba autorizado.
- Mantener anuncios y afiliación sin activar. El dominio tiene `ads.txt`, que se conserva. Si más adelante se considera AdSense, completar el catálogo y probar una CMP certificada con TCF donde proceda. Cualquier nueva revisión requiere la decisión del titular. [Requisitos de consentimiento](https://support.google.com/adsense/answer/13554116?hl=es) · [Calidad del sitio para AdSense](https://support.google.com/adsense/answer/7299563?hl=es)
- Dar prioridad al control de las cargas públicas detectadas en [SEO.md](SEO.md) cuando se autorice trabajar sobre producción. Comprobar una sesión limpia y la elección de preferencias en el despliegue candidato.

## Mes editorial

- Ejecutar las comparativas con archivos o repositorios permitidos y publicar resultados que se puedan citar. Ampliar las cinco fichas preliminares al estándar editorial de 1 300 palabras cuando el caso lo justifique.
- Tras Gemini, ranking de trabajo y n8n, ampliar Kling y CapCut AI, seguidas por Adobe Firefly, Poe, Gamma, Higgsfield y ComfyUI. Priorizar contraste de datos y permisos de imágenes. Recuperar detalles útiles de las fichas públicas tras comprobarlos, en particular ejemplos, preguntas de uso y límites. Revisar el resto del catálogo por demanda y profundidad.
- Seguir el [calendario](CALENDARIO-EDITORIAL.md), ajustar con [el mapa de consultas](KEYWORDS.csv) y cubrir los temas con anuncios originales y análisis que explique sus consecuencias para el lector.
- Analizar si el directorio necesita selección por presupuesto después de verificar tarifas base y condiciones de acceso. Añadir tarifas a la calculadora solo con segmento, fecha y fuente oficial.

## Después de un despliegue autorizado

- Verificar sitemap, robots, ads.txt y redirecciones del host. Separar crecimiento orgánico real de cambios de estacionalidad, marca o agregación de la propiedad.
- Comprobar Web Vitals de campo y revisar Search Console cada semana. Considerar oportunidades Google News y Discover cuando haya historial suficiente. Mantener transparente cualquier vínculo comercial con aviso cercano y `rel="sponsored"`.
- El objetivo es llegar de la referencia comunicada de 600 a 10 000 impresiones diarias reales. Evaluar periodos equivalentes y calidad de visitas. No fijar una trayectoria hasta importar la línea base verificada.

## Recuperación de versión

- `fdc80f4` es el punto de recuperación de la edición local anterior. Para revisarla sin alterar la rama en uso, crear un árbol de trabajo separado desde ese commit.
- Si se autoriza un despliegue, anotar primero el identificador de la versión pública activa y conservar su acceso desde el historial del proveedor. Probar el candidato sin asociar el dominio. Antes del cambio, guardar el sitemap público y verificar rutas prioritarias, consentimiento y fechas editoriales. Si aparecen pérdidas de rutas, fallos de canónicas o peticiones de terceros antes del permiso, volver a asociar el dominio a la versión pública guardada.

Presupuesto adicional: 0 €.
