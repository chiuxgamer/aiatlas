import { newsroom, type EditorialPost } from "@/data/editorial";
import { editorialImages } from "@/data/editorial-images";

export const studyGuide: EditorialPost = {
  slug: "mejor-ia-para-estudiar",
  title: "Cómo usar IA para estudiar con tus apuntes y preparar un examen",
  seoTitle: "Cómo usar IA para estudiar con tus apuntes: guía y prompts",
  excerpt: "Un método para convertir apuntes en preguntas, corregirlas con citas y saber qué repasar. Incluye un ejercicio completo y prompts que puedes adaptar.",
  author: newsroom.name,
  publishedAt: "2026-07-27",
  updatedAt: "2026-11-25",
  format: "tutorial",
  topics: ["estudio", "openai", "anthropic", "google"],
  image: editorialImages.estudiar,
  sources: [
    { title: "Karpicke y Roediger · Estudio en Science, copia en Marshall University (PDF)", href: "https://www.marshall.edu/wp-content/uploads/sites/38/2012/06/Retrieval-and-Learning.pdf" },
    { title: "OpenAI · Qué incluye ChatGPT Free", href: "https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq" },
    { title: "Anthropic · Cómo adjuntar archivos en Claude", href: "https://support.claude.com/en/articles/8241126-upload-files-to-claude" },
    { title: "Google · Límites y disponibilidad de Gemini", href: "https://support.google.com/gemini/answer/16275805?hl=es" },
  ],
  related: [
    { title: "Elige una IA gratis para una tarea real", href: "/blog/mejores-ia-gratis" },
    { title: "Selecciona herramientas para estudiar", href: "/rankings/estudiar" },
    { title: "Compara ChatGPT y Claude con el mismo documento", href: "/comparativas/chatgpt-vs-claude" },
  ],
  content: [
    {
      id: "objetivo",
      heading: "Empieza por una pregunta que podrías ver en el examen",
      paragraphs: [
        "Abre el temario y elige qué deberías saber hacer al terminar la sesión. «Estudiar economía» deja demasiadas decisiones al asistente. «Calcular el coste de oportunidad y explicar qué alternativa he descartado» marca una tarea observable. Conserva el enunciado mientras preparas el material. Te ayudará a rechazar preguntas vistosas que se alejan de lo que necesitas dominar.",
        "Trabaja con una unidad que puedas leer de una sentada. Numera los párrafos o conserva los encabezados de los apuntes. Si el material contiene una imagen, resume tú mismo la leyenda y conserva los valores relevantes. Un lector puede abrir el archivo para verificar una cita. Un asistente que trabaja con un documento mal escaneado puede saltarse justo la fila que necesitas.",
        "Elimina nombres, evaluaciones privadas y otros datos innecesarios antes de compartir texto. Si te han dado un documento con restricciones de uso, utiliza extractos permitidos o escribe un ejemplo equivalente con tus propias palabras. Basta con el contenido imprescindible para formular y corregir las preguntas.",
      ],
    },
    {
      id: "elegir-asistente",
      heading: "Elige el asistente con una prueba corta",
      paragraphs: [
        "Entra en el servicio con la cuenta que vas a usar para estudiar. Pega tres párrafos breves y pide una pregunta con respuesta, seguida del párrafo que la respalda. Repite con una pregunta cuya respuesta no aparezca en los apuntes. La segunda parte muestra si el sistema distingue entre lo que sabe en general y lo que puede demostrar a partir del material.",
        "ChatGPT, Claude y Gemini ofrecen formas de trabajar con texto o archivos, según la modalidad y los límites del servicio. Comprueba qué puedes hacer con tu cuenta y con el tamaño de documento real. La alternativa más fácil de revisar suele ser pegar texto numerado. También funciona cuando una carga de archivos falla en mitad de una sesión.",
        "Si puedes dedicar solo unos minutos a la prueba, compara dos resultados cortos. Lee la referencia y pregunta si te habría permitido corregir la respuesta sin adivinar. Una explicación elegante vale poco si sitúa un dato en un párrafo que dice otra cosa. Elige la herramienta que te permita corregir con menos pasos.",
      ],
      table: {
        headers: ["Material", "Primera prueba", "Comprobación"],
        rows: [
          ["Apuntes en texto", "Pegar un fragmento numerado", "Encontrar cada cita en un párrafo"],
          ["PDF con tablas", "Adjuntar una página y preguntar por una celda", "Confirmar fila, columna y unidad"],
          ["Diapositivas", "Pedir un ejemplo de aplicación con referencia", "Distinguir contenido de ejemplo añadido"],
        ],
      },
      links: [
        { title: "Consulta la selección de herramientas para estudiar", href: "/rankings/estudiar" },
        { title: "Google Gemini: acceso gratuito y cómo trabajar con un PDF", href: "/herramienta/gemini#tutorial-pdf" },
      ],
    },
    {
      id: "prompt",
      heading: "Usa un prompt que te obligue a responder primero",
      paragraphs: [
        "Pide preguntas de recuerdo, aplicación y detección de información ausente. Las primeras comprueban vocabulario. Las siguientes prueban si puedes usar una regla en una situación nueva. La última expone si el asistente rellena los huecos. Pide que se guarden las soluciones hasta que hayas intentado responder y que muestren las referencias cuando llegue la corrección.",
        "Si la primera tanda es demasiado fácil, cambia el tipo de ejercicio. Pide elegir entre dos explicaciones razonables y justificar la diferencia. Si es demasiado compleja, reduce los conceptos o proporciona un ejemplo resuelto que el asistente pueda usar como modelo. Conserva el enunciado original, tu intento y la corrección para revisar de dónde salió el error.",
      ],
      prompt: "Objetivo: [lo que debo saber hacer]. Usa los párrafos numerados que pego al final. Prepara dos preguntas de recuerdo, dos de aplicación y una que no pueda contestarse con estos apuntes. Muéstrame solo las preguntas. Cuando responda, marca cada intento como correcto, incompleto o incorrecto. Cita el número de párrafo y una frase breve que lo apoye. Si una respuesta requiere información externa, señala qué falta. Apuntes: [pega aquí el fragmento].",
      links: [{ title: "Adapta el encargo con el generador de prompts", href: "/recursos/generador-prompts" }],
    },
    {
      id: "ejemplo",
      heading: "Ejemplo completo con tres párrafos sobre coste de oportunidad",
      paragraphs: [
        "Usa este material ficticio en una sesión de prueba. Párrafo 1. El coste de oportunidad de una decisión es el valor de la mejor alternativa descartada. Párrafo 2. Si dos alternativas son incompatibles, se compara lo que aporta cada una bajo el mismo criterio. Párrafo 3. El beneficio de la opción elegida y el valor de la alternativa descartada son cantidades distintas.",
        "Una pregunta de aplicación podría plantear que solo puedes asistir a una de tres actividades y que tu escala de valor marca 8, 6 y 5. Si eliges la de 8, explica qué valor queda fuera de la decisión. Una confusión frecuente en este ejercicio sería sumar 6 y 5. Puedes comprobar en el primer párrafo que se pide la mejor alternativa descartada, que vale 6.",
        "Para la pregunta de información ausente, pide determinar cuántos euros cuestan las actividades. Los párrafos no aportan importes. Si la corrección añade una cifra, puedes detectar el fallo sin conocimientos adicionales. Repite con una frase ambigua de tus propios apuntes y comprueba si el asistente reconoce que no puede decidir sin otra fuente.",
      ],
    },
    {
      id: "corregir",
      heading: "Corrige la respuesta y su referencia por separado",
      paragraphs: [
        "Crea una fila por pregunta con cuatro celdas: tu respuesta, el veredicto del asistente, el fragmento citado y tu evaluación de la cita. Abre los apuntes después de responder. Marca «suficiente» si el fragmento prueba la afirmación. Usa «parcial» si explica parte de la respuesta y «ausente» si trata otra cuestión. Así podrás distinguir un error propio de una mala corrección.",
        "Cuando una explicación te parezca convincente, prueba si también se aplica al ejemplo anterior o a una excepción del temario. Si detectas una contradicción, solicita que el asistente señale las dos frases que interpreta de manera diferente y describe tú la diferencia. Para un examen, confirma las dudas de interpretación con el material oficial o con el profesorado.",
        "Si dos asistentes dan respuestas diferentes, revisa el párrafo y la fórmula originales antes de pedir una tercera opinión. Un empate en la cantidad de respuestas de cada tipo no resuelve una discrepancia. Tu objetivo es poder explicar por qué una idea se sigue del material, con o sin ayuda del asistente.",
      ],
    },
    {
      id: "repaso",
      heading: "Convierte los errores en una segunda sesión de repaso",
      paragraphs: [
        "Agrupa tus errores por causa. Un término olvidado se repasa con una pregunta breve. Una regla que confundes con otra necesita un par de ejemplos próximos. Un fallo de cálculo conviene repetirlo con números nuevos y conservar el procedimiento. Esa clasificación ayuda a elegir el siguiente ejercicio sin releer todo el tema.",
        "En la sesión siguiente resuelve primero las preguntas que fallaste. Deja las respuestas cerradas mientras lo intentas. El trabajo de Karpicke y Roediger enlazado en las fuentes estudia el valor de recuperar información en contextos de aprendizaje. Aquí la IA cumple un papel pequeño: propone ejercicios y organiza el repaso. La recuperación la haces tú cuando respondes de memoria.",
        "Antes de dar por terminado el tema, prueba un ejercicio con el orden invertido. En el caso de coste de oportunidad, pide que te den el valor descartado junto a otras opciones y explica qué puedes deducir de la elección. El cambio de formato ayuda a descubrir cuándo solo recuerdas la respuesta de un caso concreto.",
        "Puedes cerrar con una ficha de dos caras. En la primera escribe una decisión nueva y el criterio de comparación. En la segunda apunta el resultado, el porqué y el párrafo de referencia. Añade un ejemplo en el que el criterio cambie, como tener menos tiempo en vez de buscar mayor beneficio. Si respondes bien al cambiar de criterio, puedes explicar cómo aplicaste la regla fuera del caso que viste primero.",
        "Si estudias con otras personas, intercambia solo las preguntas y la clave que hayas revisado. Quien reciba la ficha puede proponer una respuesta alternativa razonable que luego examinéis juntos. Esta revisión entre compañeros ayuda a detectar enunciados con dos interpretaciones antes de convertirlos en material de repaso.",
      ],
    },
    {
      id: "preguntas",
      heading: "Preguntas frecuentes al estudiar con un asistente",
      paragraphs: [
        "Empieza con el método que te permita revisar cada afirmación. Para apuntes cortos, eso suele significar trabajar en el propio documento y organizar los ejercicios aparte. Una vez que tengas preguntas correctas, puedes guardarlas en el sistema de repaso que uses habitualmente.",
      ],
      details: [
        { heading: "¿Qué hago si el asistente da citas inexistentes?", text: "Pídele que use solo identificadores de párrafo que figuren en el material y copie un fragmento breve. Si vuelve a fallar, reduce el texto o prepara las referencias manualmente. Mantén el ejercicio si puedes corregirlo por tu cuenta." },
        { heading: "¿Puedo estudiar sin subir el libro completo?", text: "Sí. Pega un extracto permitido o escribe un resumen propio y delimita los objetivos. Puedes generar preguntas por tema y reunirlas al final. Los fragmentos más breves suelen facilitar que encuentres la fuente durante la corrección." },
        { heading: "¿Sirve para asignaturas con problemas numéricos?", text: "Sí, si preparas una solución de referencia. Pide un ejercicio gemelo, cambia datos y resuélvelo sin mostrarle la respuesta. Verifica las unidades, los signos y los pasos intermedios con un método independiente antes de incorporar el ejercicio a tu repaso." },
      ],
    },
  ],
};
