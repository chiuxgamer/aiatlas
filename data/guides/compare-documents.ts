import { newsroom, type EditorialPost } from "@/data/editorial";
import { editorialImages } from "@/data/editorial-images";

export const compareDocuments: EditorialPost = {
  slug: "chatgpt-vs-claude",
  title: "ChatGPT vs Claude para resumir documentos: una comparación que puedes repetir",
  seoTitle: "ChatGPT vs Claude para resumir PDF y documentos",
  excerpt: "Usa el mismo documento, comprueba las citas y mide el trabajo de revisión. Incluye un texto de prueba, un prompt y una tabla para comparar resultados.",
  author: newsroom.name,
  publishedAt: "2026-11-25",
  updatedAt: "2026-11-26",
  format: "comparativa",
  topics: ["openai", "anthropic", "herramientas"],
  image: editorialImages.documentos,
  sources: [
    { title: "OpenAI · Preguntas frecuentes sobre archivos", href: "https://help.openai.com/en/articles/8555545-file-uploads-faq" },
    { title: "OpenAI · Características de ChatGPT Free", href: "https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq" },
    { title: "Anthropic · Cómo subir archivos a Claude", href: "https://support.claude.com/en/articles/8241126-upload-files-to-claude" },
    { title: "Anthropic · Planes de Claude", href: "https://claude.com/pricing" },
  ],
  related: [
    { title: "Contrasta dos actas con archivos y clave de corrección", href: "/herramienta/chatgpt#acuerdos" },
    { title: "Repite la extracción en un cuaderno de fuentes", href: "/herramienta/notebooklm#ejercicio" },
    { title: "Cómo usar IA para estudiar con tus apuntes", href: "/blog/mejor-ia-para-estudiar" },
    { title: "Cómo elegir una IA gratis y comprobar los límites", href: "/blog/mejores-ia-gratis" },
  ],
  content: [
    {
      id: "objetivo",
      heading: "Qué comparar al resumir un documento",
      paragraphs: [
        "Un resumen sirve para que alguien pueda decidir qué leer, confirmar un dato o ejecutar una tarea a partir del original. Para comparar ChatGPT y Claude, define antes qué debería contener el resultado. Una nota de reunión necesita separar acuerdos y asuntos pendientes. Una revisión de un informe quizá necesite conservar cifras, excepciones y referencias de página. Una valoración general no sustituye esa lista.",
        "Esta guía propone un método para hacer la prueba con tu propia cuenta. Puedes empezar por el texto ficticio de más abajo. El método compara fidelidad, cobertura, trazabilidad y esfuerzo de revisión. Las diferencias observadas dependerán del documento, la modalidad y la fecha. Los ejemplos de respuesta son casos construidos para explicar cómo corregir, sin atribuirlos a un servicio.",
        "Fija una pregunta final. Por ejemplo: ¿podría entregar este resumen a una persona que no asistió a la reunión y distinguiría lo aprobado de lo pendiente? Así tendrás un criterio cuando un asistente genere un texto más fluido, pero sin las referencias que necesitas.",
      ],
    },
    {
      id: "archivo",
      heading: "Comprueba formato, cuenta y legibilidad del archivo",
      paragraphs: [
        "Empieza con un documento digital que puedas abrir y del que puedas copiar texto. En las páginas oficiales de OpenAI y Anthropic se describen los formatos de archivos, las restricciones y las modalidades. Comprueba qué permite la cuenta concreta y qué parte del documento recibe la herramienta. Una posibilidad rápida es pegar secciones numeradas si adjuntar el archivo introduce diferencias difíciles de explicar.",
        "Si el PDF contiene tablas, abre una página con una columna estrecha y comprueba que puedes copiar sus celdas en el orden correcto. Para una foto o un PDF escaneado, revisa si hay texto seleccionable. Si el contenido solo está en una imagen, registra ese hecho y separa ese ensayo del ensayo con texto. Comprobar reconocimiento y comprensión a la vez complica la interpretación.",
        "Para un documento interno, prepara una versión ficticia que conserve encabezados, excepciones y contradicciones. La prueba puede ser útil sin compartir nombres, importes confidenciales o anexos. Si el uso real exige enviar documentos de terceros, revisa primero las condiciones y el tratamiento de datos de cada modalidad.",
      ],
      table: {
        headers: ["Condición", "Control antes del ensayo", "Qué guardar"],
        rows: [
          ["Texto seleccionable", "Numerar secciones y comprobar la copia", "Versión exacta del texto"],
          ["Documento escaneado", "Identificar qué páginas son imágenes", "Captura o extracto con anonimización"],
          ["Tablas", "Marcar encabezados, filas y unidades", "Tabla de referencia"],
          ["Límite de cuenta", "Consultar plan y formatos en el proveedor", "Fecha, modalidad y tipo de archivo"],
        ],
      },
    },
    {
      id: "texto",
      heading: "Texto de prueba con una decisión y dos asuntos abiertos",
      paragraphs: [
        "Copia estas cuatro notas inventadas en un documento. A1. El equipo acuerda publicar la guía el martes, siempre que se revise su tabla antes del lunes. A2. La persona encargada de edición revisará la tabla y dejará la confirmación por escrito. A3. Se propone anunciar la guía por correo el miércoles. El anuncio queda pendiente de aprobación. A4. El equipo aún no ha acordado un presupuesto para difundir la guía.",
        "Antes de pasar el documento a un asistente, escribe tu clave de corrección. Debe recoger una publicación condicionada, una responsabilidad definida, un anuncio pendiente y un presupuesto desconocido. Decide qué afirmaciones requieren cita. Por ejemplo, la hora no figura en ninguna nota. Una respuesta que añada «martes a las diez» incumple el requisito aunque el resto sea correcto.",
        "Crea dos conversaciones nuevas y conserva el texto y el encargo. Guarda cada salida antes de retocar el prompt. Si haces una segunda ronda, añade la misma instrucción en ambas y anota qué cambió. Ese registro evita atribuir al modelo una mejora que vino de una pregunta diferente.",
      ],
      prompt: "Resume el documento en un máximo de 150 palabras para una persona que no asistió a la reunión. Separa decisiones aprobadas, condiciones y asuntos pendientes. Indica responsable y plazo cuando estén en el texto. Añade el identificador del apartado que sustenta cada punto. Si falta un dato, escribe «no consta». Documento: [pega aquí A1–A4].",
    },
    {
      id: "revision",
      heading: "Cómo comprobar una cita que parece correcta",
      paragraphs: [
        "Primero lee el resultado sin consultar el original y subraya lo que podría cambiar una acción. Después abre el documento y revisa cada subrayado. Una cita puede apuntar a una nota existente y aun así deformar su sentido. En el ejemplo, A3 sostiene que el correo es una propuesta pendiente. No sostiene que el equipo vaya a enviarlo el miércoles.",
        "Verifica los plazos en dos niveles. ¿El día y la acción coinciden con el texto? ¿La condición para llevarlos a cabo sigue visible? Decir «se publica el martes» omite la revisión previa de la tabla. Si esa omisión cambia el calendario real, clasifícala como bloqueo antes de reutilizar el resumen.",
        "Comprueba también qué se dejó fuera. La ausencia de un presupuesto puede ser importante cuando una persona espera autorización para gastar. Añade una fila por dato esencial omitido, aunque el resumen no contenga errores explícitos. Las omisiones se ven mejor con una lista redactada antes de leer las salidas.",
      ],
    },
    {
      id: "tabla",
      heading: "Tabla para registrar resultados en las dos cuentas",
      paragraphs: [
        "Copia la tabla a una hoja y completa las dos columnas con las respuestas, no con impresiones generales. Registra las referencias que encontraste, las afirmaciones huérfanas, las omisiones y el tiempo que empleaste en corregir. Un mismo resumen puede cubrir los puntos esenciales y necesitar cambios de estilo. Deja un campo para cada problema.",
        "Define primero cuándo considerarías utilizable una salida. En un resumen de reunión puede bastar con cuatro afirmaciones verificables y ningún acuerdo inventado. En un documento largo, puedes elegir varias secciones con cifras o excepciones y revisar la consistencia del método en cada una.",
      ],
      table: {
        headers: ["Criterio", "Anota en ChatGPT", "Anota en Claude"],
        rows: [
          ["Fidelidad", "Errores de fecha, condición o responsable", "Misma revisión"],
          ["Cobertura", "Puntos esenciales que faltan", "Misma revisión"],
          ["Trazabilidad", "Citas correctas y referencias sin apoyo", "Misma revisión"],
          ["Revisión", "Tiempo y correcciones pendientes", "Tiempo y correcciones pendientes"],
        ],
      },
    },
    {
      id: "decidir",
      heading: "Decide según el uso que le darás al resumen",
      paragraphs: [
        "Si la nota alimenta decisiones de un equipo, prioriza citas comprobables y condiciones explícitas. Si solo quieres saber qué apartados merece la pena leer, la cobertura y la claridad pueden pesar más. Compara salidas en dos documentos distintos antes de cambiar tu proceso. Un buen resultado en el ejemplo breve todavía deja por comprobar los anexos, las tablas y las versiones posteriores.",
        "Cuando ya trabajes de forma recurrente, registra también el paso de entrega. Si debes copiar la nota a otra herramienta, confirma que el formato es editable, se conservan las tablas y los enlaces apuntan al original. Comprueba la misma salida en móvil si ahí se va a leer. La facilidad de revisión puede ser el criterio decisivo.",
        "Para un segundo ensayo, cambia solo una condición del texto de muestra. Sustituye el martes por una fecha tentativa y añade otra nota que dé por aprobada la revisión de la tabla. Comprueba si el resumen separa una condición ya cumplida de un calendario todavía provisional. Este ejercicio se acerca a lo que pasa cuando un documento contiene actas de varias fechas o comentarios de diferentes equipos.",
        "Si quieres revisar documentos largos, prepara tres comprobaciones pequeñas antes del resumen global: una al principio, otra cerca de la mitad y otra al final. Elige detalles que identifiques rápidamente en el original. Si el asistente falla en una de ellas, revisa primero si el archivo se leyó completo y si los encabezados permiten localizar la información.",
        "Por ejemplo, usa un informe ficticio con dos sedes y un apéndice que rectifique una cifra. Pide al asistente que indique cuál es la última versión, qué sede está afectada y en qué lugar se explica el cambio. Si cita la cifra antigua, registra si el dato antiguo y el nuevo aparecían juntos o en secciones distintas. En ambos casos corregirás el mismo número, pero la causa probable y la solución al preparar el documento pueden ser diferentes.",
        "Plantea una revisión final con una persona que no haya preparado el ensayo. Dale únicamente el resumen y el documento. Si necesita preguntarte qué significan las referencias, el formato se puede mejorar incluso cuando la extracción de datos sea correcta. Ese paso ayuda a evaluar si la salida sirve para compartir o solo para tus notas.",
        "Por último, conserva el nombre de la modalidad y el momento de la prueba. Si cambian los límites o el tipo de archivo, prueba de nuevo con el mismo texto antes de trasladar una conclusión antigua a la cuenta actual. El registro sirve para detectar un cambio y repetir el ensayo sin reconstruirlo.",
      ],
      links: [{ title: "Construye otro encargo a partir de una plantilla de prompt", href: "/recursos/generador-prompts" }],
    },
    {
      id: "versiones",
      heading: "Segunda ronda con dos documentos que se contradicen",
      paragraphs: [
        "La primera prueba usa un solo texto. En la segunda, adjunta el acta A03 y el acuerdo A05 en un chat nuevo con cada servicio. El acuerdo posterior sustituye 18 plazas por 12 y mantiene abierta la fecha hasta confirmar la sala. Entrega los documentos en el mismo orden. Si un servicio no admite archivos, pega ambos textos en las dos cuentas para que la comparación no mezcle formas de entrada.",
        "Concede un punto por fila solo si coinciden valor, estado y referencia. Una tabla que indica 160 euros gastados falla aunque acierte la cifra. Repite cambiando el orden de los archivos y anota por separado qué filas cambiaron. La clave descargable se ha contrastado con los documentos. AIAtlas aún no dispone de una ejecución equivalente de esta segunda ronda en ambas herramientas.",
      ],
      links: [
        { title: "Descarga los dos documentos, el encargo y la clave", href: "/herramienta/chatgpt#acuerdos" },
        { title: "Aplica el mismo criterio a las citas de NotebookLM", href: "/herramienta/notebooklm#evaluacion" },
      ],
    },
    {
      id: "preguntas",
      heading: "Preguntas frecuentes sobre ChatGPT y Claude para documentos",
      paragraphs: [],
      details: [
        { heading: "¿Sirve una misma instrucción para ambos servicios?", text: "Sí para comparar. Más adelante puedes adaptar la instrucción a cada interfaz. Guarda esa segunda ronda aparte para distinguir el rendimiento con el mismo encargo del rendimiento después de ajustar el flujo." },
        { heading: "¿Qué hago si uno no admite el archivo en mi cuenta?", text: "Prueba con el mismo fragmento numerado en ambas cuentas. Puedes anotar el rechazo del archivo como una diferencia operativa y seguir evaluando el resumen sobre material idéntico." },
        { heading: "¿Puede resumirse un PDF de forma fiable?", text: "Verifica primero que se ha leído el texto. Empieza por una muestra con respuestas conocidas. Después revisa citas, cifras y excepciones por sección. Para decisiones importantes, conserva la revisión humana y consulta el documento original." },
      ],
    },
  ],
};
