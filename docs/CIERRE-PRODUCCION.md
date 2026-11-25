# Cierre de publicación de AIAtlas

## Datos que confirma e introduce el titular

La edición estática toma los datos de `AIATLAS_LEGAL_PUBLIC_JSON` durante la compilación. Introducir directamente el JSON en `.env.local` para la comprobación privada y, tras autorización, en la configuración del entorno de destino. La variable está reservada al servidor, pero los campos que se muestran salen en el HTML público del aviso legal y de privacidad. Guardar solo datos destinados a publicarse. La carpeta Git y las capturas de verificación quedan fuera de ese flujo.

```json
{
  "operator": {
    "name": "Nombre legal o razón social",
    "nif": "NIF del titular",
    "address": "Domicilio que deba figurar en el aviso",
    "email": "derechos@example.org"
  },
  "contact": {
    "basis": "Base jurídica aplicable a las consultas",
    "recipients": "Proveedores y destinatarios del correo",
    "retention": "Plazo o criterio efectivo de conservación",
    "transfers": "Transferencias internacionales y garantías aplicables, o ausencia confirmada"
  }
}
```

- Confirmar quién presta el servicio y quién es responsable del tratamiento. El nombre editorial del fundador queda separado de esa identificación. Añadir `operator.registration` únicamente cuando correspondan datos registrales.
- Añadir `hosting` si el alojamiento o los registros constituyen un tratamiento que deba figurar. Usa la estructura de `contact` y añade `purpose`. Confirma el tratamiento que realmente realiza el proveedor, su base, los destinatarios, la conservación y las transferencias. Para `analytics`, introduce `recipients`, `retention` y `transfers` solo cuando haya medición real prevista. La página indica el consentimiento como base de ese tratamiento. La duración de las cookies y la conservación en la propiedad de Analytics son datos distintos.
- Cuando el titular y el responsable del tratamiento sean entidades distintas o actúen otros responsables, ajustar la identificación visible antes de publicar. Comprobar las obligaciones aplicables al prestador y el contenido informativo de privacidad con los datos efectivos. [LSSI, art. 10](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758#a10) · [RGPD, art. 13](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=es)

## Fechas y medición

- Confirmar la fecha efectiva del estreno. Los valores de `publishedAt` que conserva la rama para las nueve noticias son fechas de edición local. Al preparar el estreno, confirmar si la pieza ya se publicó y fijar su primera fecha pública real. Si se estrenan juntas, usar ese día en las nueve piezas, respetando el sentido de `announcedAt`. Revisar también las fechas iniciales de guías y comparativas con el historial editorial. El RSS, los metadatos, los datos estructurados y el sitemap se construyen a partir de esos datos.
- Para activar Analytics, introducir `NEXT_PUBLIC_GA_ID` con el ID del flujo web de GA4 y configurar su URL para `https://www.aiatlas.es`. Confirmar conservación y destinatarios antes de compilar. En medición mejorada, desactivar las vistas basadas en cambios del historial y la búsqueda interna. Revisar también las mediciones mejoradas que no formen parte del alcance aprobado. Los eventos implementados excluyen consulta y fragmento. El cargador espera a que el usuario acepte y mantiene denegados los permisos de publicidad.
- Validar en un candidato autorizado con DebugView y la pestaña Red. Comprobar cero solicitudes de Analytics antes de elegir, después de rechazar y después de retirar el consentimiento. Al aceptar, verificar una vista inicial y una por cambio de ruta, ningún término de búsqueda, sesiones y `user_engagement` en primer plano. Si se difiere esa comprobación, dejar la compilación sin ID real. [GA4 para aplicaciones de una sola página](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications) · [Medición mejorada](https://support.google.com/analytics/answer/9216061)
- La publicación editorial puede salir con anuncios apagados. Cualquier activación publicitaria o solicitud a AdSense se trata por separado, con autorización expresa y verificación de la CMP y del consentimiento donde procedan. [Requisitos de Google para el EEE, Reino Unido y Suiza](https://support.google.com/adsense/answer/13554116?hl=es)

## Despliegue y recuperación

La referencia pública registrada el 26 de noviembre de 2026 en Vercel es `dpl_BdckvLfmf6Sbf9nYVj4dsnMfcXTw` (`aiatlas-3qkapa7iq-chiuxgamer1.vercel.app`), del proyecto `aiatlas`. Sirve `www.aiatlas.es` y `aiatlas.es` desde `main`, commit `ddd9e539f6c111cc7549a40273e92130422ba276`. El sitemap público registrado contiene las 85 rutas originales. Volver a confirmar el despliegue activo justo antes de promover el candidato y conservar el identificador recién comprobado si hubiera cambiado.

Vercel vincula el repositorio a más de un proyecto. La rama `desarrollo/aiatlas-2` desactiva sus despliegues automáticos mediante `vercel.json`. Crear el Preview explícitamente en el proyecto `aiatlas`, mantener su protección y revisar el proyecto de destino antes de cualquier operación de publicación. La rama `main` queda fuera de ese ajuste.

El Preview técnico del commit `09c91f3` se creó con el código versionado local, ya que el acceso disponible a GitHub era de lectura. Vercel lo marcó `READY` con el identificador `dpl_9aNoceVJ5CZ3sdNQY2sw6ZmBm4jr`. Su sitemap mantiene las 139 rutas del candidato anterior, incluidas las 85 originales, y Gemini conserva su canónica. Este Preview se compiló antes de recibir los datos legales y las fechas de estreno. [Vista previa protegida](https://aiatlas-e2xy5vfxz-chiuxgamer1.vercel.app)

1. Con autorización, registrar el commit candidato y el identificador del despliegue de producción activo. Confirmar que se puede volver a asociar el dominio a esa versión. Guardar fuera del repositorio el sitemap de producción y la base de 139 rutas. Mantener también la base original de 85.
2. Aplicar al candidato los datos legales confirmados y las fechas de estreno. Montarlo con acceso restringido, sin asociar el dominio y sin desactivar las protecciones del proveedor. Comprobar desde ese acceso el aviso legal y la privacidad ya completos, los datos estructurados, las nueve fechas de origen y sus fechas editoriales, las 139 URL y las 85 originales. Verificar que `/herramienta/gemini` mantiene respuesta 200, canónica propia, título y descripción. Si se habilita el flujo real de medición, completar la comprobación del apartado anterior.
3. Tras la autorización para publicar, confirmar que el titular ha introducido los mismos datos legales en **Production** y que la configuración de Analytics coincide con la verificada o sigue inactiva en ambos entornos. Promover el Preview final desde el proyecto `aiatlas`. Vercel recompila con las variables de Production. Comprobar redirección al host con `www`, robots, sitemap, RSS en `/noticias/rss.xml`, ads.txt y cargas antes y después de la elección. Comparar el sitemap con ambas bases y comprobar varias rutas con impresiones antes de pedir su indexación. [Promoción de un Preview en Vercel](https://vercel.com/docs/deployments/promote-preview-to-production)
4. Volver a asociar el dominio al despliegue anterior si se pierde una ruta existente, se publica una canónica indebida, aparecen datos no autorizados o se carga un tercero antes de tiempo. Repetir las comprobaciones desde el dominio público y conservar el motivo y los identificadores del intento. Si la versión anterior conserva cargas de terceros que deban corregirse, informar al titular antes de decidir cómo recuperar el servicio.

Para recuperar la versión anterior, abrir **Deployments** en el proyecto `aiatlas` y elegir **Instant Rollback** hacia el despliegue registrado antes de publicar. En Hobby, Vercel permite recuperar el despliegue de producción anterior. La reversión reutiliza sus artefactos y sus variables de compilación. El dominio y `/herramienta/gemini` deben verificarse tras el cambio. [Instant Rollback de Vercel](https://vercel.com/docs/instant-rollback)
