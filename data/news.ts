import { newsroom, type EditorialPost } from "@/data/editorial";
import { editorialImages } from "@/data/editorial-images";

export const news: EditorialPost[] = [
  {
    slug: "openai-gpt-6-1-terra",
    title: "OpenAI empieza a desplegar GPT-6.1 Terra en su API, ChatGPT Work y Codex",
    seoTitle: "GPT-6.1 Terra de OpenAI: despliegue y precio de API",
    excerpt: "OpenAI incorporó Terra a su catálogo. Antes de cambiar de modelo, conviene comprobar el coste por tarea y cómo responde a las interfaces de tu equipo.",
    author: newsroom.name,
    publishedAt: "2026-11-25",
    format: "noticia",
    topics: ["openai", "modelos", "automatizacion"],
    image: editorialImages.terra,
    sources: [
      { title: "OpenAI · Notas de lanzamiento del 24 de noviembre", href: "https://help.openai.com/en/articles/9624314-model-release-notes" },
      { title: "OpenAI · Ficha de GPT-6.1 Terra", href: "https://developers.openai.com/api/docs/models/gpt-6.1-terra" },
      { title: "OpenAI · Precios de la API", href: "https://developers.openai.com/api/docs/pricing" },
    ],
    related: [
      { title: "Google presenta Gemini 4 Hydrogen", href: "/noticias/google-gemini-4-hydrogen" },
      { title: "Calcula el coste de una tarea en la API", href: "/recursos/calculadora-coste-tokens" },
    ],
    content: [
      {
        id: "anuncio",
        heading: "Qué ha anunciado OpenAI",
        paragraphs: [
          "Las notas del 24 de noviembre sitúan el comienzo del despliegue de GPT-6.1 Terra en la API de OpenAI, ChatGPT Work y Codex. En la API, el identificador que figura en la ficha oficial es gpt-6.1-terra. OpenAI presenta el modelo para tareas de razonamiento visual, interacción con interfaces y escritura.",
          "La página oficial de precios indica 1 dólar por millón de tokens de entrada y 5 dólares por millón de salida en modalidad estándar y contexto corto. La tabla distingue contextos y modalidades. Consulta el tramo de tu carga antes de trasladar estas tarifas a una estimación.",
        ],
      },
      {
        id: "contexto",
        heading: "Qué cambia para quien ya usa otra versión",
        paragraphs: [
          "La incorporación amplía las opciones para quien alterna tareas de texto y capturas de pantalla. Un proyecto que ya usa otro modelo puede evaluar Terra en paralelo sobre una muestra de su flujo, con el mismo material y los mismos criterios. La disponibilidad concreta depende de la superficie en la que se utilice.",
          "También merece la pena separar el coste de un intento del coste de resolver una tarea. Una salida más larga o una secuencia con varios reintentos puede cambiar el resultado económico incluso con una tarifa de entrada menor.",
        ],
      },
      {
        id: "analisis",
        heading: "Qué comprobar antes de cambiar",
        paragraphs: [
          "Para un flujo visual, elige una pantalla de prueba que no contenga datos personales. Pide identificar una acción y explicar de qué elementos de la imagen se ha valido. Cambia después el orden de los botones o reduce la ventana y comprueba si la respuesta conserva la misma precisión.",
          "Para escritura, compara cuánto trabajo queda después del borrador. Cuenta correcciones de hechos, cambios de estilo y pasos manuales. Son observaciones que cada equipo puede recoger con su propio material. AIAtlas basa esta noticia en la documentación del proveedor.",
        ],
        links: [{ title: "Estima entrada, salida y volumen mensual en la calculadora", href: "/recursos/calculadora-coste-tokens" }],
      },
    ],
  },
  {
    slug: "google-gemini-4-hydrogen",
    title: "Google presenta Gemini 4 Hydrogen para programación y flujos de trabajo con agentes",
    seoTitle: "Gemini 4 Hydrogen: qué ofrece y cómo evaluarlo",
    excerpt: "El modelo busca equilibrar velocidad y razonamiento. Google lo presenta en su ecosistema y documenta cómo acceder desde AI Studio.",
    author: newsroom.name,
    publishedAt: "2026-11-25",
    format: "noticia",
    topics: ["google", "modelos"],
    image: editorialImages.hydrogen,
    sources: [
      { title: "Google · Anuncio de Gemini 4 Hydrogen, 16 de noviembre", href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/" },
      { title: "Google AI Studio · Ficha del modelo", href: "https://aistudio.google.com/docs/models/gemini-4-hydrogen" },
      { title: "Google AI Studio · Precios y modalidades", href: "https://aistudio.google.com/docs/pricing#gemini-4-hydrogen" },
    ],
    related: [
      { title: "OpenAI empieza a desplegar GPT-6.1 Terra", href: "/noticias/openai-gpt-6-1-terra" },
      { title: "Ficha de Gemini en el directorio", href: "/herramienta/gemini" },
    ],
    content: [
      {
        id: "anuncio",
        heading: "Qué presentó Google",
        paragraphs: [
          "Google presentó Gemini 4 Hydrogen el 16 de noviembre. El anuncio lo sitúa dentro de Gemini 4 como una opción pensada para tareas frecuentes de programación y flujos con agentes. Google describe niveles de razonamiento que permiten ajustar el esfuerzo según la dificultad del encargo.",
          "En su anuncio, Google describe usos en la aplicación Gemini y en la Búsqueda. Para proyectos que llaman al modelo desde una aplicación propia, la documentación de AI Studio ofrece la ficha del modelo y las modalidades de API. Cada superficie tiene su propio punto de acceso.",
        ],
      },
      {
        id: "contexto",
        heading: "Dónde encaja Hydrogen",
        paragraphs: [
          "El ejemplo más claro es una cadena de trabajo con piezas pequeñas: localizar un archivo, proponer un cambio concreto y explicar qué prueba lo cubre. El tiempo total puede depender tanto de lo que tarda el modelo en cada turno como de cuántos turnos necesita para completar el encargo.",
          "Google distingue Hydrogen de Carbon y Argon en su presentación. Para elegir entre ellos, resulta más útil observar si una tarea real acaba bien dentro del tiempo y presupuesto del equipo que dar por universal una descripción del proveedor.",
        ],
      },
      {
        id: "analisis",
        heading: "Una forma de decidir si merece una prueba",
        paragraphs: [
          "Toma un cambio pequeño en un proyecto de ejemplo y registra la versión de partida. Pide al modelo una modificación que puedas revisar en un diff y fija de antemano qué archivos puede tocar. Ejecuta después tus propias pruebas y anota las rondas extra de corrección.",
          "Si vas a comparar facturas, conserva el tamaño de entrada, salida y modalidad en cada intento. El material comercial del lanzamiento describe la propuesta de Google. El comportamiento en tu repositorio y la factura real requieren una prueba propia.",
        ],
        links: [{ title: "Compara dos tarifas con la misma carga de trabajo", href: "/recursos/calculadora-coste-tokens" }],
      },
    ],
  },
];
