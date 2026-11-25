import { newsroom, type EditorialPost } from "@/data/editorial";
import { editorialImages } from "@/data/editorial-images";

import { newsImages } from "@/data/news-images";

export const news: EditorialPost[] = [
  {
    slug: "openai-gpt-6-2-chat",
    title: "OpenAI empieza a ofrecer GPT-6.2 en la pestaña Chat",
    seoTitle: "GPT-6.2 llega a ChatGPT: planes y qué cambia en Chat",
    excerpt: "El despliegue del 23 de noviembre empieza en Plus, Pro, Business y Enterprise. La actualización de la conversación es independiente de Work, Codex y la API.",
    author: newsroom.name,
    publishedAt: "2026-11-26",
    announcedAt: "2026-11-23",
    format: "noticia",
    topics: ["openai", "modelos"],
    image: {
      src: "/editorial/chatgpt-chat-nov26.webp", width: 1280, height: 720,
      alt: "Cuaderno y portátil sobre una mesa iluminada al atardecer",
      source: { title: "Yen Vu - 烟雨 / Unsplash", href: "https://unsplash.com/photos/notebook-and-laptop-sit-on-a-work-desk-TdgfSyDoWBE" },
    },
    sources: [{ title: "OpenAI · Notas de ChatGPT del 23 de noviembre", href: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" }],
    related: [
      { title: "Prueba cómo extrae acuerdos ChatGPT con dos archivos", href: "/herramienta/chatgpt" },
      { title: "Qué cambió en la API con GPT-6.2 Astra y Sol", href: "/noticias/openai-gpt-6-2-astra-sol-api" },
    ],
    content: [
      { id: "despliegue", heading: "Qué se actualiza y para qué cuentas", paragraphs: [
        "OpenAI inició el 23 de noviembre el despliegue de una versión de GPT-6.2 ajustada para la pestaña Chat. El anuncio incluye Plus, Pro, Business y Enterprise. Para las cuentas Enterprise la disponibilidad depende además de los ajustes de su organización.",
        "La nota identifica la versión como una variante de GPT-6.2 Sol para conversación y aclara que ese anuncio no cambia los modelos de Work ni Codex. La API tiene su propio registro de cambios y sus propias condiciones de acceso.",
      ] },
      { id: "ensayo", heading: "Una comprobación para instrucciones que no deben perderse", paragraphs: [
        "OpenAI destaca el seguimiento de instrucciones y la comprensión de imágenes en sus propias evaluaciones. Para probar el cambio en un flujo de trabajo, parte de una ficha con varios campos, uno ausente y otro condicional. Guarda una respuesta por versión y verifica primero si las restricciones permanecen en la salida.",
        "Mide también cuándo el asistente pide una aclaración. Si en la fuente falta la hora, que la respuesta deje ese campo vacío o pida confirmación puede resultar más útil que una frase completa. Es un criterio de evaluación de AIAtlas, sin resultado atribuido al producto.",
      ] },
    ],
  },
  {
    slug: "google-deepmind-humanitys-first-exam",
    title: "Google DeepMind abre una prueba de fiabilidad para preguntas cotidianas",
    seoTitle: "Humanity’s First Exam: qué mide la prueba de Google DeepMind",
    excerpt: "La iniciativa anunciada el 24 de noviembre busca preguntas corrientes que los modelos todavía responden mal. Google abrió una convocatoria en Kaggle.",
    author: newsroom.name,
    publishedAt: "2026-11-26",
    announcedAt: "2026-11-24",
    format: "noticia",
    topics: ["google", "modelos"],
    image: {
      src: "/editorial/google-evaluacion-nov26.webp", width: 1280, height: 720,
      alt: "Una persona estudia y toma notas frente a un portátil",
      source: { title: "Julio Lopez / Unsplash", href: "https://unsplash.com/photos/a-young-woman-studying-and-writing-notes-at-a-desk-Juj-Mi2b0DA" },
    },
    sources: [{ title: "Google DeepMind · Anuncio de Humanity’s First Exam", href: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/humanitys-first-exam/" }],
    related: [
      { title: "Aprende a valorar referencias en NotebookLM", href: "/herramienta/notebooklm" },
      { title: "Consulta las modalidades de Gemini", href: "/herramienta/gemini" },
    ],
    content: [
      { id: "convocatoria", heading: "Qué busca medir la iniciativa", paragraphs: [
        "Google DeepMind presentó el 24 de noviembre Humanity’s First Exam, una colección de preguntas cotidianas para estudiar la fiabilidad de los modelos. También abrió una convocatoria en Kaggle para recoger ejemplos que sigan causando errores. El anuncio fija el cierre de esa convocatoria el 15 de diciembre.",
        "La prueba se concentra en tareas sencillas de entender y con respuestas comprobables. Un buen resultado en problemas técnicos de un campo específico y un buen resultado al interpretar instrucciones corrientes miden capacidades distintas.",
      ] },
      { id: "aplicacion", heading: "Cómo trasladar la idea a una prueba breve", paragraphs: [
        "Antes de incorporar un asistente a un proceso, prepara preguntas que el equipo pueda corregir con una clave breve. Incluye una negación, una fecha condicional y una cifra sustituida. Comprueba si el asistente conserva esos detalles incluso cuando resume.",
        "Describe qué contexto recibió y qué versión evaluaste. Una respuesta equivocada en un ejemplo concreto sirve para mejorar el proceso de revisión. Para comparar herramientas, repite varios casos con la misma regla de aceptación y evita extrapolar un solo resultado a tareas distintas.",
      ] },
    ],
  },
  {
    slug: "openai-gpt-6-1-terra",
    title: "OpenAI empieza a desplegar GPT-6.1 Terra en su API, ChatGPT Work y Codex",
    seoTitle: "GPT-6.1 Terra de OpenAI: despliegue y precio de API",
    excerpt: "OpenAI incorporó Terra a su catálogo. Antes de cambiar de modelo, conviene comprobar el coste por tarea y cómo responde a las interfaces de tu equipo.",
    author: newsroom.name,
    publishedAt: "2026-11-25",
    announcedAt: "2026-11-24",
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
    announcedAt: "2026-11-16",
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
  {
    slug: "google-gemini-4-neon",
    title: "Google empieza a desplegar Gemini 4 Neon en AI Studio y sus planes de pago",
    seoTitle: "Gemini 4 Neon: dónde se puede usar el nuevo modelo",
    excerpt: "El modelo anunciado el 18 de noviembre se dirige a tareas de programación y trabajo con documentos. El acceso depende de la aplicación y el plan.",
    author: newsroom.name,
    publishedAt: "2026-11-25",
    announcedAt: "2026-11-18",
    format: "noticia",
    topics: ["google", "modelos"],
    image: newsImages.neon,
    sources: [{ title: "Google · Anuncio de Gemini 4 Neon", href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/" }],
    related: [
      { title: "Consulta modalidades y precios de la app de Gemini", href: "/herramienta/gemini" },
      { title: "Gemini 4 Hydrogen y los flujos con agentes", href: "/noticias/google-gemini-4-hydrogen" },
    ],
    content: [
      { id: "lanzamiento", heading: "Dónde empieza el despliegue", paragraphs: [
        "Google anunció Gemini 4 Neon el 18 de noviembre. Indicó un despliegue en la API de Gemini desde Google AI Studio y en Gemini para empresas. En Antigravity y en la aplicación Gemini, el anuncio menciona a los suscriptores de Google AI Pro y Ultra. Esto delimita dos decisiones distintas: activar el modelo en una aplicación para personas o incorporarlo a un producto que llama a la API.",
        "El proveedor presenta Neon para trabajos largos de ingeniería y análisis. Al igual que con los modelos anteriores, la posibilidad de seleccionarlo depende de la superficie y de la cuenta individual. Los resultados publicados por Google describen su evaluación. El rendimiento en datos y proyectos propios requiere una comprobación aparte.",
      ] },
      { id: "criterio", heading: "Qué medir antes de hacer un cambio", paragraphs: [
        "Elige una tarea ya resuelta, como corregir la validación de un formulario en un repositorio ficticio. Guarda el estado inicial y define qué pruebas tienen que pasar. Compara el tiempo hasta un cambio aceptable y cuántas rondas empleas en pedir correcciones. Si un modelo dura menos por turno pero necesita más turnos, el primer tiempo describe solo una parte de la diferencia.",
        "Para documentos de trabajo, prueba otra tarea con dos fuentes que coincidan y una que introduzca una excepción. Comprueba si el asistente conserva la excepción y dónde la cita. Ese resultado puede aportar más a una decisión de uso que un resultado general de programación.",
      ] },
    ],
  },
  {
    slug: "anthropic-claude-fable-mythos-5-2",
    title: "Anthropic actualiza Claude Fable y Mythos a 5.2 con distinto acceso",
    seoTitle: "Claude Fable y Mythos 5.2: acceso, API y uso en Claude Code",
    excerpt: "Anthropic actualizó sus modelos para tareas técnicas complejas. Fable y Mythos comparten base, con condiciones de acceso diferentes.",
    author: newsroom.name,
    publishedAt: "2026-11-25",
    announcedAt: "2026-11-09",
    format: "noticia",
    topics: ["anthropic", "modelos"],
    image: newsImages.fable,
    sources: [{ title: "Anthropic · Presentación de Claude Fable 5.2 y Mythos 5.2", href: "https://www.anthropic.com/claude-fable-and-mythos-5-2" }],
    related: [
      { title: "Ficha de Claude", href: "/herramienta/claude" },
      { title: "Calcula el coste de dos tarifas con una misma carga", href: "/recursos/calculadora-coste-tokens" },
    ],
    content: [
      { id: "acceso", heading: "Qué cambió en los modelos y en su acceso", paragraphs: [
        "Anthropic presentó las versiones 5.2 de Claude Fable y Mythos el 9 de noviembre. Los dos modelos comparten la base según el anuncio. Fable es la opción que la empresa ofrece de forma general con salvaguardas. Para Mythos, el proveedor dirige a determinadas organizaciones a sus programas de acceso verificado.",
        "La tarifa de referencia publicada para la API es de 8 USD por millón de tokens de entrada y 40 USD por millón de salida. El modo rápido se anunció aparte a 16 y 80 USD, respectivamente. Para un equipo que compara ambos modos, el precio de salida importa si el trabajo genera explicaciones extensas o varias versiones de un documento.",
      ] },
      { id: "claude-code", heading: "Dónde encaja Fable para un equipo que programa", paragraphs: [
        "Anthropic plantea Fable como opción para resolver los tramos difíciles de un encargo, incluso como asesor en Claude Code. Una migración segura se puede evaluar con un fragmento donde ya conozcas la salida esperada. Usa el mismo repositorio y los mismos permisos en ambos casos.",
        "Compara una ejecución directa con otra donde el modelo principal sólo delega una decisión difícil. Revisa si la decisión puede explicarse en el diff y si las pruebas pasan con la misma cobertura. Guarda el coste total de entrada y salida de todos los pasos para decidir si ese uso justifica un cambio de flujo.",
      ] },
    ],
  },
  {
    slug: "nvidia-resultados-tercer-trimestre-fiscal-2027",
    title: "Los centros de datos aportan 107.600 millones de dólares a NVIDIA en el trimestre",
    seoTitle: "NVIDIA: resultados del tercer trimestre fiscal de 2027",
    excerpt: "NVIDIA publicó el 17 de noviembre los resultados del trimestre cerrado en octubre. El peso de los centros de datos explica buena parte del crecimiento.",
    author: newsroom.name,
    publishedAt: "2026-11-25",
    announcedAt: "2026-11-17",
    format: "noticia",
    topics: ["nvidia", "negocios"],
    image: newsImages.nvidia,
    sources: [{ title: "NVIDIA · Resultados del tercer trimestre fiscal de 2027", href: "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027" }],
    related: [
      { title: "Calcula costes de una API por volumen", href: "/recursos/calculadora-coste-tokens" },
      { title: "Qué implica ejecutar un flujo local en ComfyUI", href: "/herramienta/comfyui" },
    ],
    content: [
      { id: "cifras", heading: "Qué publicó NVIDIA", paragraphs: [
        "NVIDIA informó el 17 de noviembre de ingresos totales de 115.800 millones de dólares en su tercer trimestre fiscal de 2027, cerrado el 25 de octubre de 2026. La compañía comunicó que sus ingresos subieron un 103 % frente al mismo trimestre del ejercicio anterior. La división de centros de datos alcanzó 107.600 millones, con un aumento interanual del 110 %.",
        "La fecha de cierre y el nombre del ejercicio fiscal se refieren a calendarios distintos. Para comparar el dato con otros resultados, usa el trimestre cerrado en octubre y especifica si miras el crecimiento frente al trimestre inmediatamente anterior o frente al año anterior.",
      ] },
      { id: "lectura", heading: "Cómo interpretar el peso de los centros de datos", paragraphs: [
        "Dividir la facturación del segmento por la de la compañía da aproximadamente un 93 %. Ese cálculo, hecho sobre las cifras del comunicado, ayuda a entender la escala de la actividad. El segmento agrupa la facturación de NVIDIA asociada a centros de datos. El porcentaje por sí solo no indica cuántas aplicaciones finales se utilizaron ni cuánto cuesta servir una solicitud.",
        "Para una organización que contrata cómputo, conviene separar la evolución de la infraestructura de su propio coste unitario. Observa horas de uso, rendimiento de tus tareas y precio del proveedor. Una cifra agregada del fabricante sirve para seguir el mercado, mientras que la decisión de capacidad requiere medidas de tu propia carga.",
      ] },
    ],
  },
  {
    slug: "microsoft-ignite-copilot-workspaces",
    title: "Microsoft presenta Copilot Workspaces y amplía sus conexiones en Ignite",
    seoTitle: "Microsoft Ignite 2026: qué cambia con Copilot Workspaces",
    excerpt: "El anuncio del 17 de noviembre reúne espacios compartidos, automatización prolongada y una integración con Salesforce que llega en vista previa.",
    author: newsroom.name,
    publishedAt: "2026-11-25",
    announcedAt: "2026-11-17",
    format: "noticia",
    topics: ["microsoft", "automatizacion"],
    image: newsImages.ignite,
    sources: [{ title: "Microsoft · Anuncios de Ignite 2026", href: "https://news.microsoft.com/source/2026/11/17/microsoft-ignite-2026-empowering-human-ambition-intelligence-and-trust/" }],
    related: [
      { title: "Prueba el control de decisiones con n8n", href: "/herramienta/n8n" },
      { title: "Selección de IA para el trabajo", href: "/rankings/trabajo" },
    ],
    content: [
      { id: "anuncio", heading: "Qué presentó Microsoft", paragraphs: [
        "El anuncio de Ignite del 17 de noviembre presenta Copilot Workspaces como un espacio para que las personas y los agentes colaboren. Microsoft sitúa Autopilot en tareas que continúan durante varios pasos y Copilot Code en la construcción de herramientas internas como paneles y registros. Son funciones distintas dentro de la propuesta para equipos.",
        "La compañía anunció también una integración con Salesforce en vista previa. Esa etiqueta es importante para quien depende de la disponibilidad de un conector o de una modalidad de cuenta. Antes de diseñar un proceso con una integración, revisa la disponibilidad de tu organización y qué operaciones autoriza el administrador.",
      ] },
      { id: "criterios", heading: "Qué debería probar un equipo primero", paragraphs: [
        "Un primer caso puede consistir en revisar solicitudes ficticias y preparar una lista de acciones para aprobación humana. Configura funciones que puedan confirmar dos cosas: qué información entró al espacio compartido y qué cambios dejó cada paso. Cuando otro usuario abra el espacio, comprueba que pueda seguir el estado de las tareas sin acceder a material ajeno.",
        "Para probar una integración, usa un entorno de demostración con registros inventados y verifica si el mismo encargo puede pasar de lectura a modificación. Describe qué estado debe conservarse si un paso falla y quién autoriza el siguiente intento. La utilidad del espacio depende de que el equipo pueda explicar esos cambios cuando llegue el momento de usar un proceso diario.",
      ] },
    ],
  },
  {
    slug: "openai-gpt-6-2-astra-sol-api",
    title: "OpenAI añade GPT-6.2 Astra y Sol a la API",
    seoTitle: "GPT-6.2 Astra y Sol: qué cambia para usar la API de OpenAI",
    excerpt: "Los modelos se incorporaron el 17 de noviembre. El cambio de modelo y la elección de API tienen implicaciones distintas para quienes usan herramientas.",
    author: newsroom.name,
    publishedAt: "2026-11-25",
    announcedAt: "2026-11-17",
    format: "noticia",
    topics: ["openai", "modelos"],
    image: newsImages.astra,
    sources: [
      { title: "OpenAI · Notas de lanzamiento del 17 de noviembre", href: "https://help.openai.com/en/articles/9624314-model-release-notes" },
      { title: "OpenAI · Registro de cambios de la API", href: "https://developers.openai.com/api/docs/changelog" },
    ],
    related: [
      { title: "Qué cambió con GPT-6.1 Terra en API y Codex", href: "/noticias/openai-gpt-6-1-terra" },
      { title: "Estima el coste de un volumen de solicitudes", href: "/recursos/calculadora-coste-tokens" },
    ],
    content: [
      { id: "modelos", heading: "Qué llega a la API", paragraphs: [
        "OpenAI registró el 17 de noviembre la llegada de GPT-6.2 Astra y GPT-6.2 Sol a su API. Presenta Astra para tareas exigentes de razonamiento y programación y Sol para trabajo habitual y flujos con agentes. El registro incluye los identificadores gpt-6.2-astra y gpt-6.2-sol.",
        "El proveedor indica que ambos pueden usarse con Responses y Chat Completions. Para llamadas a herramientas en estos modelos, el registro dirige a Responses. Si un producto ya usa una de esas superficies, revisa qué parte de su lógica permanece válida y qué pruebas de integración debe repetir al cambiar de modelo.",
      ] },
      { id: "migracion", heading: "Un ensayo corto antes de migrar", paragraphs: [
        "Escoge una llamada que ya funcione y cuya salida puedas validar sin consultar datos reales, como clasificar tres solicitudes ficticias. Mide si mantiene los campos esperados y reconoce cuándo falta información. Repite con una llamada que requiera una herramienta de prueba y verifica quién autoriza el paso y qué respuesta recibe la aplicación si falla.",
        "Calcula el coste hasta una salida utilizable y conserva los registros de intentos descartados. Compara por separado la fiabilidad del formato y el tiempo de respuesta. Para una tarea que requiere escalar a un modelo más capaz, registra el encargo exacto que provocó ese cambio. Así podrás revisar la regla cuando se actualice un modelo.",
      ] },
    ],
  },
];
