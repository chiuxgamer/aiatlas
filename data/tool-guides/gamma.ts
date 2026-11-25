import { guideImages } from "./guide-images";
import type { ToolGuide } from "./index";

export const gammaGuide: ToolGuide = {
  title: "Gamma: cómo crear una presentación y revisar el PowerPoint",
  seoTitle: "Gamma IA: crea presentaciones, precios y exportación a PPT",
  description: "Crea en Gamma cuatro diapositivas a partir de hechos comprobados. Guía de planes, tarjetas y revisión de la exportación en PowerPoint o PDF.",
  checked: "2026-11-25",
  evidence: "protocol",
  image: guideImages.gamma,
  sources: [
    { title: "Gamma · Planes y precios", href: "https://gamma.app/es/pricing" },
    { title: "Gamma · Crear una presentación, documento o página", href: "https://help.gamma.app/en/articles/7838093-how-do-i-create-a-new-presentation-document-or-webpage-in-gamma" },
    { title: "Gamma · Exportación de una presentación", href: "https://help.gamma.app/en/articles/8022861-what-s-the-easiest-way-to-export-my-gamma" },
  ],
  comparisons: [
    { title: "Encuentra herramientas para cada tarea de trabajo", href: "/rankings/trabajo" },
    { title: "Reúne fuentes antes de redactar con NotebookLM", href: "/herramienta/notebooklm" },
    { title: "Usa el generador de prompts para preparar un encargo", href: "/recursos/generador-prompts" },
  ],
  content: [
    {
      id: "idea", heading: "Qué es Gamma y cuándo conviene usarlo",
      paragraphs: [
        "Una presentación puede quedar bien en el navegador y perder una tabla al abrirse en PowerPoint. También puede parecer convincente mientras convierte una propuesta en una decisión cerrada. Gamma es un editor web de presentaciones, documentos y páginas. Organiza la información en tarjetas y ofrece opciones para crear un borrador desde instrucciones, texto preparado o material que quieras reutilizar. Esta guía empieza por los datos y termina en la copia que verá tu audiencia.",
        "Un conjunto de tarjetas funciona bien para una propuesta que se comparte por enlace o para resumir un documento en bloques. Una exposición proyectada impone otros límites. La persona que está al fondo necesita leer el texto y la persona que presenta tiene un tiempo definido. Si el encargo debe ajustarse a una plantilla organizativa, decide desde el inicio si el resultado tiene que ser un PowerPoint editable, un PDF o una página compartida. Este requisito orienta la longitud y el estilo de cada tarjeta.",
        "Gamma puede ayudar con los primeros borradores de formación, una reunión de equipo o una presentación de proyecto. Separa lo que debes explicar en voz alta de lo que debe quedar escrito. Si un dato aporta respaldo pero interrumpe el mensaje, guárdalo con su fuente en notas o en un apéndice. Para trabajo que necesita un patrón o edición gráfica avanzada, puede interesar un editor de presentaciones con una plantilla corporativa.",
      ],
    },
    {
      id: "precio", heading: "Gamma gratis, planes y límites que afectan al resultado",
      paragraphs: [
        "Gamma publica un nivel Free y planes superiores. El nivel gratuito sirve para ensayar una presentación corta y comprobar el formato de entrega. La comparativa anuncia hasta diez diapositivas por instrucción en Free y hasta cien en Plus, que también permite quitar la marca. Free incluye exportación a PDF y PPTX. Revisa en la comparativa del proveedor las opciones de marca, la asignación de créditos y las modalidades de exportación. La facilidad de crear algo en el navegador no garantiza que la herramienta preserve exactamente el aspecto en otro formato.",
        "Separa dos decisiones: cuántas veces necesitas que la IA intervenga y qué debe poder hacer el archivo terminado. Si trabajas con un equipo, confirma también quién puede editar y qué controles de acceso ofrece el enlace. Si la presentación sale del entorno de la empresa, prueba con una cuenta que no sea propietaria o con una ventana privada. Comprueba qué puede abrir un invitado y qué puede descargar antes de distribuir el material.",
        "Contrasta la moneda, el tipo de facturación y la oferta al contratar. Anota la renovación y lo que ocurre si cambias de plan. Si tu prueba termina con un archivo que puedes revisar y reutilizar, compara cuánto editarías manualmente en el próximo encargo. Un plan que amplía la generación puede resultar poco relevante para quien necesita corregir sobre todo el diseño exportado.",
      ],
      table: { headers: ["Necesidad", "Prueba previa", "Criterio para contratar"], rows: [
        ["Borrador puntual", "Presentación de cuatro tarjetas", "Puedes rehacer o editar el contenido"],
        ["Material de marca", "Exportación con colores y fuentes requeridos", "Mantiene el estilo en el formato final"],
        ["Colaboración", "Cuenta invitada con permisos de prueba", "Solo ve o edita quien corresponde"],
      ] },
    },
    {
      id: "tutorial", heading: "Tutorial para crear cuatro tarjetas con una fuente corta",
      paragraphs: [
        "Paso 1. Reúne los datos verificados antes de entrar al editor. Para el ensayo basta un proyecto ficticio de préstamo de portátiles. Hay 24 solicitudes, 18 equipos y seis solicitudes pendientes. El periodo de prueba es del 3 al 14 de diciembre y la revisión se hará el día 15. No hay presupuesto aprobado. Declara también qué esperas de la audiencia: una decisión sobre el piloto y una persona que registre incidencias.",
        "Paso 2. Abre una presentación nueva y selecciona una modalidad que parta de tu propio texto. Escribe cuatro bloques: situación, propuesta, seguimiento y decisión. Pega las instrucciones de la muestra y revisa el esquema antes de aceptar el diseño. Marca las cifras y fechas. Si la herramienta interpreta que se compraron seis portátiles adicionales, corrige primero la estructura. Trabajar el estilo antes de esta revisión puede consolidar un error en varias tarjetas.",
        "Paso 3. Asigna a cada tarjeta una función. Situación explica qué impide atender las 24 solicitudes. Propuesta presenta el préstamo durante el piloto. Seguimiento indica quién anotaría las incidencias y cuándo se revisan. Decisión pide una aprobación concreta. Mantén los rótulos cerca de las cifras y conserva la mención al presupuesto pendiente. Si usas una imagen, elige una fotografía propia o con licencia y confirma que su recorte deja claro qué muestra.",
        "Paso 4. Exporta en el formato final. Para PowerPoint, abre la copia en la aplicación o versión que usará el equipo y comprueba texto, enlaces, tamaños y alineación. Para PDF, revisa las páginas una a una. Si el enlace web es el entregable, verifica permisos y lectura en móvil. Evalúa cada formato por separado, pues un resultado correcto en pantalla no acredita todos los demás.",
      ],
      prompt: "Prepara cuatro tarjetas: situación, propuesta, seguimiento y decisión. Hay 24 solicitudes y 18 equipos, con seis solicitudes pendientes. Piloto del 3 al 14 de diciembre, revisión el 15. El presupuesto no está aprobado. Pide decidir si se inicia el piloto y asignar a alguien el registro de incidencias. No añadas cifras, nombres ni conclusiones fuera de la fuente.",
    },
    {
      id: "revision", heading: "Qué debes comprobar antes de presentar o compartir",
      paragraphs: [
        "Vuelve al material de partida y verifica que cada cifra aparezca en el lugar adecuado. Si una diapositiva muestra 18 equipos y otra habla de 18 solicitudes aprobadas, confirma si el texto ha convertido una capacidad de préstamo en una decisión. En el ensayo, la diferencia entre solicitudes y equipos es seis. Puedes incluir una barra sencilla cuyos rótulos correspondan a esos valores. Si el gráfico inventa categorías o queda ilegible, emplea dos cifras grandes con etiquetas inequívocas.",
        "Si usas un proyector, prueba el archivo a la resolución de la sala. Lee los pies, el encabezado más largo y la tarjeta con más contenido. Marca cualquier elemento que el público solo pueda entender con una explicación que no tienes tiempo de dar. Antes de enviar, abre la exportación en otro visor. Un salto de línea o una fuente sustituida puede dejar una fecha fuera del área visible. Conserva una copia PDF cuando el diseño deba mantenerse fijo y comprueba la copia editable por separado.",
        "Un criterio sencillo de aprobación exige que el contenido conserve los cinco hechos, que la decisión se entienda sin leer el guion y que nadie pueda editar mediante un enlace de lectura. La prueba de exportación es distinta de revisar la redacción. Registra el formato que pasó cada comprobación. El ejemplo es un protocolo editorial basado en la documentación de Gamma, con exportación del producto pendiente de ensayo.",
      ],
    },
    {
      id: "alternativas", heading: "Gamma o un editor tradicional según el tipo de entrega",
      paragraphs: [
        "Gamma tiene sentido cuando el problema es organizar material y ofrecer un primer borrador navegable. PowerPoint o Google Slides pueden dar más control cuando tu equipo trabaja con archivos nativos y necesita editar objetos, aplicar un patrón compartido o entregar una copia con una estructura concreta. Si combinas los dos, prueba pronto una exportación. Es más fácil corregir cuatro tarjetas que recomponer una presentación ya aprobada.",
        "Para elegir, reutiliza el mismo esquema en las dos herramientas. Cronometra el trabajo total hasta abrir un archivo correcto en el destino. Cuenta correcciones de datos, cambios de formato y ajustes que tendrá que repetir la siguiente persona. Publica solo la versión que pase esas comprobaciones. Si el borrador ya aporta claridad pero la exportación obliga a rehacer varias tarjetas, puedes decidir usar Gamma como organizador y terminar la pieza en el editor acordado.",
      ],
    },
    {
      id: "accesibilidad", heading: "Cómo comprobar la lectura y el orden de las diapositivas",
      paragraphs: [
        "Prueba una copia sin las imágenes. Si al quitar una foto ya no se entiende por qué hay seis solicitudes pendientes, la imagen hacía de explicación y faltaba una frase o un gráfico accesible. En cada tarjeta comprueba que el texto tenga un orden claro, los enlaces indiquen a dónde llevan y los colores no sean la única forma de entender una categoría. Para la tabla de préstamo, por ejemplo, añade los rótulos «solicitudes» y «equipos» junto a sus valores.",
        "Para un equipo remoto, envía a otra persona la exportación de prueba y una sola pregunta: qué decisión hay que tomar al terminar. Si responde que se aprobó la compra de equipos, detectaste un problema de contenido. Si no encuentra la última tarjeta o necesita ampliar el texto, detectaste un problema de formato. Corrige ambos en el proyecto fuente y repite la exportación. Conserva las versiones intermedias solo mientras sirvan para identificar qué cambió.",
      ],
    },
  ],
  faq: [
    { question: "¿Gamma permite exportar a PowerPoint?", answer: "La ayuda oficial documenta la exportación a PowerPoint. Comprueba con tu archivo qué elementos se conservan y qué condiciones aplica tu plan." },
    { question: "¿El enlace de Gamma sustituye siempre a un archivo?", answer: "Depende de tu entrega. Para un evento sin conexión o una plantilla corporativa obligatoria, prepara y prueba el archivo correspondiente." },
    { question: "¿Cómo evito que la IA invente cifras?", answer: "Parte de un texto cerrado, pide identificar cualquier dato ausente y comprueba las cifras y afirmaciones contra el original antes de aprobar." },
  ],
};
