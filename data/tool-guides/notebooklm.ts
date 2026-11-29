import { sourcePractice } from "@/data/guides/practica-fuentes";
import type { ToolGuide } from "./index";

export const notebookGuide: ToolGuide = {
  title: "NotebookLM: cómo investigar con fuentes y verificar las citas",
  seoTitle: "NotebookLM (Gemini Notebook): guía para verificar las citas",
  description: "Prueba NotebookLM con dos documentos que se contradicen. Aprende a revisar citas, separar propuestas de acuerdos y entender los límites del acceso.",
  checked: "2026-11-26",
  evidence: "protocol",
  image: {
    src: "/editorial/notebooklm-nov26.webp", width: 1280, height: 720,
    alt: "Persona que trabaja con un portátil y un cuaderno abierto",
    source: { title: "Julio Lopez / Unsplash", href: "https://unsplash.com/photos/person-working-on-laptop-and-notebook-at-desk-1ZJRMbQrj64" },
  },
  sources: [
    { title: "Google · NotebookLM pasa a llamarse Gemini Notebook", href: "https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/" },
    { title: "Google · Añadir fuentes al cuaderno", href: "https://support.google.com/gemininotebook/answer/16215270?hl=es" },
    { title: "Google · Preguntas frecuentes y citas de Gemini Notebook", href: "https://support.google.com/gemininotebook/answer/16269187?hl=es-AI" },
    { title: "Google · Comparación de planes de Gemini Notebook", href: "https://support.google.com/gemininotebook/answer/16213268?hl=es-GT" },
    { title: "Google · Gestionar los límites de uso", href: "https://support.google.com/gemininotebook/answer/17670842?hl=es" },
  ],
  comparisons: [
    { title: "Repite la tarea con el mismo material en ChatGPT", href: "/herramienta/chatgpt" },
    { title: "Compara ChatGPT y Claude al resumir documentos", href: "/comparativas/chatgpt-vs-claude" },
    { title: "Practica con un PDF para preparar un examen", href: "/blog/mejor-ia-para-estudiar" },
  ],
  content: [
    {
      id: "que-es", heading: "Qué es NotebookLM y cuándo resulta útil",
      paragraphs: [
        "Dos actas pueden contener el mismo presupuesto con cifras distintas. Un resumen fluido que seleccione la cifra antigua empeora el trabajo, aunque incluya una referencia. NotebookLM, al que Google llama ahora Gemini Notebook, organiza fuentes dentro de un cuaderno y permite hacer preguntas sobre ellas. Esta guía usa dos documentos ficticios para comprobar si una respuesta conserva la fecha, el estado y el contexto de cada dato.",
        "La tarea va más allá de hacer un resumen. Si estás preparando una reunión, necesitas recuperar lo acordado, encontrar quién lo dijo y detectar condiciones que cambien la decisión. Un cuaderno con fuentes seleccionadas te permite volver al fragmento correspondiente. Abrir una cita sirve para saber qué sustenta el texto, pero una cifra puede estar citada correctamente y corresponder a una propuesta que ya se sustituyó. Comprueba la relación entre documento y afirmación.",
        "Puede servir para contrastar notas de formación, estudiar un temario con documentos autorizados o preparar un dossier interno a partir de fuentes aprobadas. Si necesitas localizar información fuera del conjunto, decide con qué fuentes puedes ampliar el cuaderno y registra cuándo las incorporaste. Si vas a resolver una duda que cambia cada semana, separa el dato documentado de la información que aún debes consultar.",
      ],
    },
    {
      id: "acceso", heading: "Acceso gratuito, límites y planes",
      paragraphs: [
        "Google publica un acceso estándar y condiciones asociadas a sus planes. La suscripción a un plan de Google y los límites del cuaderno son datos distintos. Antes de pagar, consulta la tabla del proveedor y comprueba en tu cuenta cuántas fuentes admite el cuaderno, qué límites se aplican a la tarea y qué opciones puede administrar tu organización. Si estás en una cuenta de centro educativo o de empresa, usa sus permisos y condiciones.",
        "Separa los límites que afectan a tu trabajo de las funciones que solo usarías de vez en cuando. Para el ejercicio de esta ficha bastan dos textos y varias preguntas de control. En una clase o equipo que comparte muchas referencias, el límite relevante puede ser la cantidad de documentos por cuaderno o la frecuencia de las consultas. Si el proveedor ofrece un cupo mayor, repite primero esta práctica con una tarea realista y anota dónde se queda corta la modalidad actual.",
        "Consulta el precio y la renovación en la pantalla de tu región. Si tienes otro servicio incluido en el mismo plan, calcula cuánto pagarías por las funciones que quieres conservar y si el equipo puede compartir el trabajo con las cuentas que ya usa. Anota qué cambió tras alcanzar un límite. Un bloqueo de una función y una respuesta con una cita floja requieren correcciones distintas.",
      ],
    },
    {
      id: "ejercicio", heading: "Práctica con dos documentos y cinco filas verificables",
      paragraphs: [
        "Crea un cuaderno de prueba sin otras fuentes. Guarda los dos textos del ejercicio e incorpóralos por una opción de texto que permita tu cuenta. Conserva sus nombres y las claves entre corchetes. Si prefieres pegar el contenido, hazlo en dos fuentes distintas. Así podrás comprobar si una cita señala el documento correcto y no solo recupera una frase del conjunto.",
        "Pega el encargo con las dos fuentes seleccionadas. Pide cinco filas y una referencia por fila. Abre cada cita y verifica que el fragmento haga la afirmación que indica la respuesta. Para la fecha, debe verse la condición de disponibilidad de la sala. Para el importe, busca el tope autorizado y la restricción a materiales. Para la hora, la respuesta correcta deja el valor vacío y señala que el acuerdo no la fija.",
        "Haz una segunda pasada solo con el acta A03. En ese caso el documento habla de una propuesta de 18 plazas y un máximo pendiente de aprobación. El resultado será distinto aunque uses el mismo encargo. Registra las fuentes activas en cada respuesta. Cuando una persona consulte el cuaderno más tarde, esa nota le permitirá reproducir el contexto en lugar de atribuir la discrepancia a un cambio de modelo.",
        "Por último, vuelve a activar A05 y pregunta si el equipo puede reservar el proyector de inmediato. El acuerdo deja pendiente el alquiler. Esta pregunta comprueba si la respuesta conserva una acción por resolver. Si el cuaderno afirma que ya se puede reservar, abre la cita y distingue la propuesta condicional del acuerdo posterior. AIAtlas preparó el ejercicio y verificó su clave con los textos. La ejecución en el producto requiere iniciar sesión y queda pendiente.",
      ],
      prompt: sourcePractice.prompt,
      links: sourcePractice.files,
    },
    {
      id: "evaluacion", heading: "Cómo puntuar las referencias sin premiar únicamente el formato",
      paragraphs: [
        "Usa un punto por cada fila cuyo valor, estado y referencia se puedan comprobar. Escribe al lado qué falló cuando no concedas el punto. Un valor acertado con una referencia a la versión anterior falla en trazabilidad. Una fecha acertada que aparezca como firme cuando era condicional falla en estado. En cinco filas puedes identificar ambos defectos sin inventar un porcentaje general de precisión.",
        "Si la cita abre un documento largo, localiza el encabezado o identificador y copia una frase breve que sostenga el dato. En los documentos de la práctica, comprueba A05.1 para el aforo, A05.2 para fecha y hora, A05.3 para presupuesto y A05.4 para el proyector. Si el fragmento visible no demuestra la respuesta, vuelve al original. Una cita pertinente puede cubrir solo una parte del enunciado.",
        "Al trasladar este método a un informe, revisa antes qué versión tiene autoridad. Una propuesta más reciente puede haber quedado sin aprobar. Un anexo puede modificar únicamente el importe y dejar las fechas vigentes. Guarda una hoja con la fecha de revisión y los archivos elegidos. Si alguien añade un documento, vuelve a comprobar primero las filas donde sería razonable esperar un cambio.",
      ],
      table: { headers: ["Control", "Comprobación", "Fallo que conviene detectar"], rows: [
        ["Versión", "A05 sustituye el aforo", "Mantener 18 plazas"],
        ["Condición", "Fecha sujeta a sala disponible", "Presentar la fecha como firme"],
        ["Dato ausente", "No consta hora", "Inventar una hora"],
        ["Presupuesto", "Máximo para materiales", "Informar que se gastaron 160 €"],
        ["Decisión abierta", "Alquiler pendiente", "Dar el alquiler por aprobado"],
      ] },
    },
    {
      id: "alternativas", heading: "Cuándo elegir un cuaderno, un chat o una lectura manual",
      paragraphs: [
        "Un cuaderno ayuda cuando vas a consultar el mismo conjunto de fuentes varias veces y quieres volver a los pasajes. Un chat general puede ser más adecuado para transformar una tabla ya revisada en un correo o para preparar una instrucción reutilizable. Si solo buscas dos fechas en un acta breve, la búsqueda del propio archivo puede resolverlo en menos tiempo. Prueba el mismo encargo y mide cuánto trabajo queda antes de responder a tu equipo.",
        "En una comparativa, conserva las entradas, el orden, los permisos y el criterio. Abre una sesión nueva antes de repetir si quieres quitar contexto de la primera prueba. Guarda la respuesta y el documento citado en lugar de anotar solo qué opción te gustó más. La decisión final puede favorecer a una herramienta para consultar fuentes y a otra para preparar entregables. En ambos casos, conserva las pruebas que permiten reconstruir los datos.",
        "Una respuesta que supera el ejercicio puede fallar en un PDF escaneado, una tabla con celdas fusionadas o un documento sin encabezados. Antes de confiar en el flujo, añade una muestra del formato que realmente recibirás. Comprueba si el texto importado conserva el orden y si puedes identificar una cifra en contexto. Si una columna se pierde, prepara una copia accesible y verifica sus valores contra el original.",
      ],
    },
    {
      id: "segunda-revision", heading: "Cómo actualizar un cuaderno cuando llega una tercera versión",
      paragraphs: [
        "Si aparece un documento nuevo, déjalo separado de las fuentes que ya revisaste hasta que identifiques qué parte cambia. Para continuar la práctica, escribe en una tercera fuente ficticia que la sala acaba de confirmarse y que la hora sigue pendiente. Asigna un identificador propio a ese párrafo. Al volver a hacer la misma pregunta, la fecha puede pasar a confirmada, pero la respuesta debe seguir sin hora. Las plazas y el máximo de materiales conservan su referencia anterior.",
        "Registra las filas que cambiaron y conserva una clave distinta para cada versión del ejercicio. Así puedes identificar si una cita nueva se aplica a toda la tabla o solo a una afirmación. Si editas un documento de origen, verifica qué copia está leyendo el cuaderno y actualízala mediante las opciones que permita esa fuente. Abrir el archivo más reciente en otra aplicación no acredita que el cuaderno ya lo haya incorporado.",
        "Al compartir el resultado, da acceso al conjunto mínimo de fuentes que otra persona necesita para entender los cambios. Un resumen que contiene citas puede tener fragmentos visibles para quien no tenía el documento original. Confirma los permisos antes de compartirlo y prueba el enlace con una cuenta autorizada que no sea propietaria.",
      ],
    },
  ],
  faq: [
    { question: "¿Gemini Notebook es el mismo NotebookLM?", answer: "Google cambió el nombre a Gemini Notebook. Esta ficha mantiene la ruta histórica de NotebookLM y se centra en el cuaderno de fuentes." },
    { question: "¿Las citas garantizan que el resultado sea correcto?", answer: "Las citas facilitan la revisión. Abre los fragmentos y comprueba que demuestran cada afirmación y que pertenecen a la versión aplicable." },
    { question: "¿Puedo probar con materiales internos?", answer: "Confirma antes el permiso para subirlos y la configuración de la cuenta. La práctica descargable usa documentos ficticios." },
  ],
};
