# Progreso de AIAtlas 2.0

## 25 de noviembre de 2026

Rama de trabajo local: `desarrollo/aiatlas-2`. Producción sigue sirviendo la versión anterior.

- Actualizadas las dependencias en la misma versión mayor de Next.js y React. Informe inicial de npm: 17 avisos (1 crítico, 8 altos y 8 moderados). Informe final: 0.
- Corregido el error de ESLint, retiradas dependencias y duplicados sin uso y eliminado el requisito de descargar Geist en la compilación.
- Añadidos el directorio, el índice de comparativas y la página de privacidad. Corregidos enlaces, canónicas, faltantes del sitemap, Open Graph, datos estructurados y errores 404.
- Eliminado el cargador de AdSense. Google Analytics queda desactivado por defecto y requiere aceptación cuando se configura.
- Reescritas las guías existentes alrededor de ejercicios reproducibles. Seis comparativas incluyen una tarea y un criterio. Se retiraron valoraciones sin evidencia visible y se añadió una política editorial.
- La portada usa componentes de servidor. El directorio hidrata una versión reducida del catálogo para buscar y filtrar. Los logos ausentes usan iniciales y se reutiliza la imagen de perfil para una vista previa WebP de unos 25 KB.

## Verificación

- ESLint, TypeScript y build de producción con Webpack correctos. Turbopack no pudo abrir un puerto interno en el sandbox de esta sesión.
- Comprobadas 114 URL del sitemap con HTTP 200, canónicas y metadatos únicos, 9 logos que se renderizan, JSON-LD, enlaces internos y el alias 308. Ocho rutas de prueba inexistentes devolvieron 404. Se conservaron las 85 rutas del sitemap público anterior.
- Brave a 320 px, diez rutas sin desbordamiento ni incidencias en los chequeos automáticos WCAG A/AA de axe. Comprobados filtro, búsqueda, foco de teclado y el flujo de consentimiento con solicitudes de analítica interceptadas y un ID ficticio, incluida la retirada entre pestañas.

El siguiente trabajo es revisar las fichas heredadas con fuentes primarias, ejecutar las primeras comparativas y completar la política de privacidad con información validada por el titular. Consulta [ROADMAP.md](ROADMAP.md) y [SEO.md](SEO.md) para continuar.
