export const editorialTopics = {
  openai: "OpenAI",
  anthropic: "Anthropic y Claude",
  nvidia: "NVIDIA",
  google: "Google y Gemini",
  modelos: "Modelos de IA",
  herramientas: "Herramientas",
  gratis: "IA gratuita",
  negocios: "IA en negocios",
  estudio: "Estudio",
};

type EditorialFormat = "noticia" | "guia" | "comparativa" | "tutorial";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  format: EditorialFormat;
  topics: (keyof typeof editorialTopics)[];
  sources?: { title: string; url: string }[];
  related: { title: string; href: string }[];
  content: { heading: string; paragraphs: string[] }[];
};

export const formatLabels: Record<EditorialFormat, string> = {
  noticia: "Noticia",
  guia: "Guía",
  comparativa: "Comparativa",
  tutorial: "Tutorial",
};

export const blogPosts: BlogPost[] = [
  {
    slug: "mejor-ia-para-estudiar",
    title: "Cómo estudiar con IA a partir de tus apuntes",
    excerpt: "Convierte un texto en preguntas, comprueba las respuestas y detecta qué necesitas repasar.",
    author: "AIAtlas",
    publishedAt: "2026-07-27",
    updatedAt: "2026-11-25",
    format: "tutorial",
    topics: ["estudio", "openai", "anthropic", "google"],
    related: [
      { title: "Selección de herramientas para estudiar", href: "/rankings/estudiar" },
      { title: "ChatGPT frente a Claude para resumir documentos", href: "/comparativas/chatgpt-vs-claude" },
    ],
    content: [
      {
        heading: "Prepara el material",
        paragraphs: [
          "Escoge dos páginas de tus apuntes o un capítulo de acceso público. Numera los párrafos, marca el objetivo que quieres aprender y quita nombres y otros datos personales. Conserva una copia para comprobar las respuestas.",
          "Si dudas entre asistentes, usa exactamente el mismo texto y el mismo encargo en cada uno. Empieza por el que admita tu material en el formato que ya tienes. Un fragmento de texto corto basta para la primera sesión.",
        ],
      },
      {
        heading: "Copia este encargo y responde primero",
        paragraphs: [
          "«Con los párrafos que pego abajo, escribe tres preguntas de recuerdo, dos de aplicación y una que no se pueda contestar con el texto. Muéstrame solo las preguntas. Cuando responda, indica el número de párrafo que respalda cada corrección y señala qué debo repasar».",
          "Responde sin mirar los apuntes. Para una pregunta de aplicación, pide un caso distinto del ejemplo del texto y explica qué regla aplicaste. Si el asistente responde a la pregunta sin apoyo, anota el fallo.",
        ],
      },
      {
        heading: "Comprueba las correcciones",
        paragraphs: [
          "En una hoja, anota la pregunta, tu respuesta, el párrafo citado y si ese párrafo demuestra lo que dice el asistente. Si la referencia falla, marca la pregunta para buscarla en el material original o consultarla con el profesorado.",
          "Para la siguiente sesión, vuelve a responder las preguntas dudosas y sustituye las que ya dominas por casos en los que tengas que explicar por qué una alternativa es incorrecta.",
        ],
      },
    ],
  },
  {
    slug: "mejores-ia-gratis",
    title: "Cómo elegir una IA gratis y comprobar sus límites",
    excerpt: "Una prueba corta para saber si un plan gratuito cubre tu tarea y cuándo merece la pena cambiar de herramienta.",
    author: "AIAtlas",
    publishedAt: "2026-07-29",
    updatedAt: "2026-11-25",
    format: "guia",
    topics: ["gratis", "herramientas", "negocios"],
    related: [
      { title: "Directorio de herramientas de IA", href: "/herramientas" },
      { title: "Compara ChatGPT y Gemini con una tabla", href: "/comparativas/chatgpt-vs-gemini" },
    ],
    content: [
      {
        heading: "Define qué necesitas entregar",
        paragraphs: [
          "Escribe una tarea que se repita en tu semana y el formato que necesitas al terminar. Por ejemplo, convertir un correo ficticio de un cliente en un borrador de respuesta con tres preguntas para aclarar el encargo.",
          "Prepara un ejemplo que puedas compartir. Si tu tarea habitual usa presupuestos, nombres de clientes o informes internos, crea una versión ficticia que conserve el formato.",
        ],
      },
      {
        heading: "Mide el trabajo que queda por hacer",
        paragraphs: [
          "Prueba el mismo encargo en dos herramientas. Anota si pudiste introducir el material, obtener el formato deseado y copiar o exportar el resultado. Apunta cada corrección que tendrías que hacer a mano.",
          "Para texto, comprueba que los datos coinciden con el material de entrada. Para imágenes, revisa resolución, marca de agua y derechos de uso. Para un resultado con código, ejecuta tus pruebas habituales.",
        ],
      },
      {
        heading: "Comprueba el plan antes de depender de él",
        paragraphs: [
          "Abre la página oficial de precios y anota la fecha, tu país y las funciones que necesitas. Distingue acceso gratuito, créditos de bienvenida y periodo de prueba. Confirma si debes introducir un medio de pago y cuándo se renuevan los límites.",
          "Si necesitas usar el resultado para clientes, revisa las condiciones de uso comercial y el tratamiento de los datos. Si el plan bloquea la exportación o un paso diario, evalúa primero otra opción con el mismo ejemplo.",
        ],
      },
    ],
  },
];

export function formatEditorialDate(value: string) {
  return new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeZone: "UTC" }).format(new Date(value));
}
