// Catálogo de herramientas. Los textos son descriptivos y neutrales: sin superlativos, valoraciones ni puntuaciones.
// Los hechos con fuente (precios, límites, licencias) viven en tool-facts.ts, tool-profiles.ts, tool-reviews.ts y subscription-plans.ts.
export type Tool = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  pricing: string;
  website: string;
  logo: string;
  useCases: string[];
  similarTech: string[];
  relatedTools: string[];
  features?: string[];
  bestFor?: string[];
  company?: string;
  launchYear?: string;
  platforms?: string;
  api?: string;
  freePlan?: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
};

export const tools: Tool[] = [
  {
    "id": "chatgpt",
    "slug": "chatgpt",
    "name": "ChatGPT",
    "tagline": "El asistente de IA de OpenAI",
    "category": "Chatbots",
    "description": "ChatGPT es el asistente de inteligencia artificial desarrollado por OpenAI. Permite responder preguntas, generar textos, programar, resumir documentos, traducir contenido, analizar imágenes y automatizar tareas. Es una de las herramientas de IA más utilizadas del mundo tanto por estudiantes como por empresas.",
    "pricing": "Freemium",
    "website": "https://chatgpt.com",
    "logo": "GPT",
    "company": "OpenAI",
    "launchYear": "2022",
    "platforms": "Web, Windows, macOS, iOS y Android",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "GPT-5",
      "Modo voz",
      "Análisis de imágenes",
      "Generación de texto",
      "Programación",
      "Carga de documentos"
    ],
    "useCases": [
      "Redacción de contenido",
      "Programación",
      "Estudio",
      "Marketing",
      "Automatización"
    ],
    "bestFor": [
      "estudiar",
      "programar",
      "escribir",
      "trabajo"
    ],
    "similarTech": [
      "Claude",
      "Gemini",
      "DeepSeek",
      "Perplexity"
    ],
    "relatedTools": [
      "claude",
      "gemini",
      "perplexity",
      "deepseek"
    ],
    "seoTitle": "ChatGPT: análisis, precio, funciones y alternativas (2026)",
    "seoDescription": "Descubre ChatGPT de OpenAI. Analizamos sus funciones, precio, ventajas, inconvenientes y las mejores alternativas disponibles.",
    "keywords": [
      "chatgpt",
      "chatgpt gratis",
      "chatgpt precio",
      "chatgpt opiniones",
      "openai"
    ]
  },
  {
    "id": "claude",
    "slug": "claude",
    "name": "Claude",
    "tagline": "La IA de Anthropic especializada en razonamiento y escritura",
    "category": "Chatbots",
    "description": "Claude es el asistente de inteligencia artificial de Anthropic. Sirve para conversar, redactar, analizar documentos y escribir código. Anthropic ofrece un plan gratuito, planes de pago y una API.",
    "pricing": "Freemium",
    "website": "https://claude.ai",
    "logo": "CL",
    "company": "Anthropic",
    "launchYear": "2023",
    "platforms": "Web, iOS y Android",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Claude 4",
      "Contexto largo",
      "Análisis de documentos",
      "Programación",
      "Escritura profesional",
      "API"
    ],
    "useCases": [
      "Programación",
      "Análisis de documentos",
      "Redacción profesional",
      "Investigación"
    ],
    "bestFor": [
      "programar",
      "escribir",
      "estudiar",
      "empresas"
    ],
    "similarTech": [
      "ChatGPT",
      "Gemini",
      "DeepSeek",
      "Perplexity"
    ],
    "relatedTools": [
      "chatgpt",
      "gemini",
      "deepseek",
      "perplexity"
    ],
    "seoTitle": "Claude AI: análisis, precio, funciones y alternativas (2026)",
    "seoDescription": "Conoce Claude AI de Anthropic. Descubre sus funciones, ventajas, precio, opiniones y las mejores alternativas a ChatGPT.",
    "keywords": [
      "claude",
      "claude ai",
      "anthropic",
      "claude precio",
      "claude opiniones"
    ]
  },
  {
    "id": "gemini",
    "slug": "gemini",
    "name": "Gemini",
    "tagline": "La inteligencia artificial multimodal de Google",
    "category": "Chatbots",
    "description": "Gemini es el asistente de inteligencia artificial desarrollado por Google. Gracias a sus capacidades multimodales puede comprender texto, imágenes, audio y documentos, además de integrarse con Gmail, Google Docs, Drive y el resto del ecosistema Google.",
    "pricing": "Freemium",
    "website": "https://gemini.google.com",
    "logo": "GM",
    "company": "Google",
    "launchYear": "2023",
    "platforms": "Web, Android, iOS",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Asistente multimodal",
      "Análisis de imágenes",
      "Google Workspace",
      "Carga de documentos",
      "Programación",
      "API"
    ],
    "useCases": [
      "Estudiar",
      "Productividad",
      "Análisis de documentos",
      "Investigación",
      "Automatización"
    ],
    "bestFor": [
      "estudiar",
      "trabajo",
      "google workspace",
      "investigación"
    ],
    "similarTech": [
      "ChatGPT",
      "Claude",
      "DeepSeek",
      "Perplexity"
    ],
    "relatedTools": [
      "notebooklm",
      "chatgpt",
      "claude",
      "perplexity",
      "deepseek"
    ],
    "seoTitle": "Gemini AI: análisis, precio, funciones y opiniones (2026)",
    "seoDescription": "Descubre Gemini de Google. Analizamos sus funciones, ventajas, precio, opiniones y alternativas.",
    "keywords": [
      "gemini",
      "google gemini",
      "gemini ai",
      "gemini precio",
      "gemini opiniones"
    ]
  },
  {
    "id": "perplexity",
    "slug": "perplexity",
    "name": "Perplexity",
    "tagline": "Buscador y asistente de investigación con IA y citas",
    "category": "Investigación",
    "description": "La documentación oficial presenta una plataforma de API con siete interfaces que comparten una clave y un host, orientadas a búsqueda web, respuestas con modelos, embeddings y monitorización.",
    "pricing": "Freemium",
    "website": "https://www.perplexity.ai",
    "logo": "PX",
    "company": "Perplexity AI",
    "launchYear": "2022",
    "platforms": "Web, iOS y Android",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Búsqueda web",
      "Fuentes verificadas",
      "Investigación",
      "Modo Pro",
      "API"
    ],
    "useCases": [
      "Investigación",
      "Verificación de información",
      "Estudio",
      "Noticias",
      "Investigación de mercado"
    ],
    "bestFor": [
      "investigar",
      "estudiar",
      "periodismo",
      "empresas"
    ],
    "similarTech": [
      "ChatGPT",
      "Gemini",
      "Claude",
      "DeepSeek"
    ],
    "relatedTools": [
      "chatgpt",
      "gemini",
      "claude",
      "deepseek"
    ],
    "seoTitle": "Perplexity AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Perplexity AI, el buscador con inteligencia artificial que responde utilizando fuentes verificadas.",
    "keywords": [
      "perplexity",
      "perplexity ai",
      "buscador ia",
      "perplexity opiniones",
      "perplexity precio"
    ]
  },
  {
    "id": "cursor",
    "slug": "cursor",
    "name": "Cursor",
    "tagline": "Editor de código con agentes de IA",
    "category": "Programación",
    "description": "Cursor se presenta como un agente de programación que se usa en escritorio, terminal, Slack y GitHub para entender una base de código, planificar y revisar cambios. Su pie de página lo atribuye a Anysphere, Inc.",
    "pricing": "Freemium",
    "website": "https://cursor.com",
    "logo": "CR",
    "company": "Cursor",
    "launchYear": "2023",
    "platforms": "Windows, macOS y Linux",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Autocompletado",
      "Agentes IA",
      "Edición de múltiples archivos",
      "Chat integrado",
      "Refactorización"
    ],
    "useCases": [
      "Desarrollo web",
      "Aplicaciones móviles",
      "Refactorización",
      "Debugging",
      "Programación diaria"
    ],
    "bestFor": [
      "programadores",
      "desarrolladores",
      "startups",
      "empresas"
    ],
    "similarTech": [
      "GitHub Copilot",
      "ChatGPT",
      "Claude",
      "Windsurf"
    ],
    "relatedTools": [
      "github-copilot",
      "chatgpt",
      "claude",
      "deepseek"
    ],
    "seoTitle": "Cursor AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Cursor AI, uno de los mejores editores de código con inteligencia artificial para programadores.",
    "keywords": [
      "cursor ai",
      "cursor editor",
      "cursor ia",
      "cursor opiniones",
      "cursor precio"
    ]
  },
  {
    "id": "runway",
    "slug": "runway",
    "name": "Runway",
    "tagline": "Plataforma para generar y editar vídeo con IA",
    "category": "Vídeo",
    "description": "Runway es una plataforma para generar y editar vídeo con inteligencia artificial, pensada para creadores y equipos audiovisuales. Tiene plan gratuito y planes de pago por usuario.",
    "pricing": "Freemium",
    "website": "https://runwayml.com",
    "logo": "RW",
    "company": "Runway",
    "launchYear": "2018",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Texto a vídeo",
      "Imagen a vídeo",
      "Edición IA",
      "Eliminación de fondos",
      "Motion Tracking"
    ],
    "useCases": [
      "YouTube",
      "TikTok",
      "Publicidad",
      "Cine",
      "Marketing"
    ],
    "bestFor": [
      "creadores de contenido",
      "empresas",
      "agencias",
      "marketing"
    ],
    "similarTech": [
      "Kling AI",
      "Pika",
      "Luma AI",
      "Canva AI"
    ],
    "relatedTools": [
      "kling",
      "pika",
      "luma-ai",
      "canva-ai"
    ],
    "seoTitle": "Runway AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Runway AI, una de las mejores plataformas para crear y editar vídeos con inteligencia artificial.",
    "keywords": [
      "runway",
      "runway ai",
      "video ia",
      "texto a video",
      "runway precio"
    ]
  },
  {
    "id": "elevenlabs",
    "slug": "elevenlabs",
    "name": "ElevenLabs",
    "tagline": "Plataforma de voz con IA: texto a voz, clonación y doblaje",
    "category": "Audio",
    "description": "ElevenLabs es una plataforma de voz con IA: texto a voz, clonación de voz, doblaje y API. El plan gratuito incluye 10.000 créditos al mes; los planes de pago añaden licencia comercial.",
    "pricing": "Freemium",
    "website": "https://elevenlabs.io",
    "logo": "EL",
    "company": "ElevenLabs",
    "launchYear": "2022",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Texto a voz",
      "Clonación de voz",
      "Doblaje IA",
      "Más de 30 idiomas",
      "API"
    ],
    "useCases": [
      "YouTube",
      "Podcasts",
      "Audiolibros",
      "Narraciones",
      "Asistentes virtuales"
    ],
    "bestFor": [
      "creadores de contenido",
      "podcasters",
      "empresas",
      "youtube"
    ],
    "similarTech": [
      "Murf AI",
      "PlayHT",
      "Speechify",
      "Google AI Studio"
    ],
    "relatedTools": [
      "murf-ai",
      "playht",
      "speechify",
      "runway"
    ],
    "seoTitle": "ElevenLabs: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre ElevenLabs, la plataforma líder para generar voces con inteligencia artificial y clonación de voz.",
    "keywords": [
      "elevenlabs",
      "texto a voz",
      "voz ia",
      "clonar voz",
      "elevenlabs opiniones"
    ]
  },
  {
    "id": "grok",
    "slug": "grok",
    "name": "Grok",
    "tagline": "La inteligencia artificial de xAI con información en tiempo real",
    "category": "Chatbots",
    "description": "Grok es el asistente de xAI. La documentación oficial describe una API con modelos de texto, voz, imagen y vídeo.",
    "pricing": "Freemium",
    "website": "https://grok.com",
    "logo": "GK",
    "company": "xAI",
    "launchYear": "2023",
    "platforms": "Web, iOS y Android",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Búsqueda web",
      "Programación",
      "Análisis de documentos",
      "IA conversacional",
      "API"
    ],
    "useCases": [
      "Noticias",
      "Investigación",
      "Programación",
      "Creación de contenido"
    ],
    "bestFor": [
      "investigar",
      "programar",
      "trabajo",
      "actualidad"
    ],
    "similarTech": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "DeepSeek"
    ],
    "relatedTools": [
      "chatgpt",
      "claude",
      "gemini",
      "deepseek"
    ],
    "seoTitle": "Grok AI: análisis, precio, funciones y opiniones (2026)",
    "seoDescription": "Descubre Grok, la inteligencia artificial de xAI. Analizamos sus funciones, ventajas, precio y alternativas.",
    "keywords": [
      "grok",
      "grok ai",
      "xai",
      "grok chat",
      "grok opiniones"
    ]
  },
  {
    "id": "microsoft-copilot",
    "slug": "microsoft-copilot",
    "name": "Microsoft Copilot",
    "tagline": "El asistente de IA integrado en Microsoft 365 y Windows",
    "category": "Productividad",
    "description": "Microsoft Copilot es el asistente de IA de Microsoft, integrado en Windows, Edge y aplicaciones de Microsoft 365. Sus funciones y límites dependen del plan de Microsoft 365 contratado.",
    "pricing": "Freemium",
    "website": "https://copilot.com/",
    "logo": "MC",
    "company": "Microsoft",
    "launchYear": "2023",
    "platforms": "Web, Windows, iOS y Android",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Microsoft 365",
      "Word",
      "Excel",
      "PowerPoint",
      "IA conversacional",
      "API"
    ],
    "useCases": [
      "Trabajo de oficina",
      "Presentaciones",
      "Análisis de datos",
      "Productividad"
    ],
    "bestFor": [
      "empresas",
      "trabajo",
      "oficina",
      "productividad"
    ],
    "similarTech": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Notion AI"
    ],
    "relatedTools": [
      "chatgpt",
      "claude",
      "gemini",
      "notion-ai"
    ],
    "seoTitle": "Microsoft Copilot: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Microsoft Copilot, el asistente de inteligencia artificial integrado en Windows y Microsoft 365.",
    "keywords": [
      "microsoft copilot",
      "copilot",
      "copilot microsoft",
      "windows copilot",
      "microsoft ia"
    ]
  },
  {
    "id": "poe",
    "slug": "poe",
    "name": "Poe",
    "tagline": "Consulta y compara bots de varios proveedores",
    "category": "Chatbots",
    "description": "Poe reúne bots de distintos proveedores y usa puntos de cómputo. El coste y las funciones dependen del bot y del encargo.",
    "pricing": "Freemium",
    "website": "https://poe.com",
    "logo": "PO",
    "company": "Quora",
    "launchYear": "2022",
    "platforms": "Web, iOS y Android",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Múltiples modelos",
      "Bots personalizados",
      "Comparación de respuestas",
      "Chat IA"
    ],
    "useCases": [
      "Comparar modelos",
      "Programación",
      "Estudio",
      "Creación de contenido"
    ],
    "bestFor": [
      "estudiar",
      "programar",
      "comparar modelos",
      "escribir"
    ],
    "similarTech": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Grok"
    ],
    "relatedTools": [
      "chatgpt",
      "claude",
      "gemini",
      "grok"
    ],
    "seoTitle": "Poe AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Poe AI, la plataforma que permite utilizar ChatGPT, Claude, Gemini, Grok y muchos otros modelos desde un único lugar.",
    "keywords": [
      "poe ai",
      "poe",
      "quora poe",
      "chatbots ia",
      "poe opiniones"
    ]
  },
  {
    "id": "adobe-firefly",
    "slug": "adobe-firefly",
    "name": "Adobe Firefly",
    "tagline": "Retoca imágenes y explora funciones generativas de Adobe",
    "category": "Diseño",
    "description": "Adobe Firefly agrupa modelos y herramientas generativas. La aplicación ofrece retoque por selección y funciones de imagen, audio y vídeo según el plan.",
    "pricing": "Freemium",
    "website": "https://firefly.adobe.com",
    "logo": "AF",
    "company": "Adobe",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Texto a imagen",
      "Relleno generativo",
      "Edición IA",
      "Photoshop",
      "Illustrator",
      "API"
    ],
    "useCases": [
      "Diseño gráfico",
      "Marketing",
      "Fotografía",
      "Publicidad"
    ],
    "bestFor": [
      "diseñadores",
      "empresas",
      "marketing",
      "fotografía"
    ],
    "similarTech": [
      "Midjourney",
      "Leonardo AI",
      "Ideogram",
      "Canva AI"
    ],
    "relatedTools": [
      "midjourney",
      "leonardo",
      "ideogram",
      "canva-ai"
    ],
    "seoTitle": "Adobe Firefly: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Adobe Firefly, la plataforma de inteligencia artificial generativa integrada en Photoshop e Illustrator.",
    "keywords": [
      "adobe firefly",
      "firefly ai",
      "photoshop ia",
      "adobe inteligencia artificial",
      "firefly opiniones"
    ]
  },
  {
    "id": "flux",
    "slug": "flux",
    "name": "Flux",
    "tagline": "Familia de modelos de imagen y vídeo de Black Forest Labs",
    "category": "Diseño",
    "description": "FLUX es la familia de modelos generativos de Black Forest Labs. Su página principal presenta FLUX 3 como un modelo multimodal de imagen, vídeo, audio y acciones para robótica.",
    "pricing": "Freemium",
    "website": "https://bfl.ai/",
    "logo": "FX",
    "company": "Black Forest Labs",
    "launchYear": "2024",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Texto a imagen",
      "Alta resolución",
      "Generación rápida",
      "API"
    ],
    "useCases": [
      "Diseño gráfico",
      "Publicidad",
      "Concept Art",
      "Marketing"
    ],
    "bestFor": [
      "diseñadores",
      "marketing",
      "creadores",
      "publicidad"
    ],
    "similarTech": [
      "Midjourney",
      "Leonardo AI",
      "Stable Diffusion",
      "Ideogram"
    ],
    "relatedTools": [
      "midjourney",
      "stable-diffusion",
      "leonardo",
      "ideogram"
    ],
    "seoTitle": "Flux AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Flux, uno de los modelos de inteligencia artificial más avanzados para generar imágenes realistas.",
    "keywords": [
      "flux ai",
      "black forest labs",
      "generador imágenes ia",
      "flux opiniones"
    ]
  },
  {
    "id": "stable-diffusion",
    "slug": "stable-diffusion",
    "name": "Stable Diffusion",
    "tagline": "Modelos de imagen de Stability AI con licencia comunitaria",
    "category": "Diseño",
    "description": "Stable Diffusion es la línea de modelos de imagen de Stability AI. La página oficial presenta Stable Diffusion 3.5 en tres variantes.",
    "pricing": "Gratis",
    "website": "https://stability.ai",
    "logo": "SD",
    "company": "Stability AI",
    "launchYear": "2022",
    "platforms": "Web, Windows, macOS y Linux",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Texto a imagen",
      "Modelos personalizados",
      "Open Source",
      "API"
    ],
    "useCases": [
      "Concept Art",
      "Marketing",
      "Diseño",
      "Videojuegos"
    ],
    "bestFor": [
      "desarrolladores",
      "artistas",
      "diseñadores",
      "usuarios avanzados"
    ],
    "similarTech": [
      "Flux",
      "Midjourney",
      "Leonardo AI",
      "Ideogram"
    ],
    "relatedTools": [
      "flux",
      "midjourney",
      "leonardo",
      "ideogram"
    ],
    "seoTitle": "Stable Diffusion: análisis, funciones y opiniones (2026)",
    "seoDescription": "Descubre Stable Diffusion, el modelo open source más utilizado para generar imágenes con inteligencia artificial.",
    "keywords": [
      "stable diffusion",
      "stability ai",
      "ia imágenes",
      "stable diffusion opiniones"
    ]
  },
  {
    "id": "pika",
    "slug": "pika",
    "name": "Pika",
    "tagline": "Crea vídeos con inteligencia artificial en cuestión de segundos",
    "category": "Vídeo",
    "description": "Pika es una plataforma creativa para crear y editar vídeo, imagen y audio con IA.",
    "pricing": "Freemium",
    "website": "https://pika.art",
    "logo": "PK",
    "company": "Pika Labs",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Texto a vídeo",
      "Imagen a vídeo",
      "Animaciones IA",
      "Efectos visuales"
    ],
    "useCases": [
      "TikTok",
      "Instagram",
      "Publicidad",
      "Marketing"
    ],
    "bestFor": [
      "creadores de contenido",
      "redes sociales",
      "marketing",
      "vídeo"
    ],
    "similarTech": [
      "Runway",
      "Kling AI",
      "Luma AI",
      "Sora"
    ],
    "relatedTools": [
      "runway",
      "kling",
      "luma-ai"
    ],
    "seoTitle": "Pika AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Pika AI, una plataforma para crear vídeos mediante inteligencia artificial de forma rápida y sencilla.",
    "keywords": [
      "pika ai",
      "pika labs",
      "texto a vídeo",
      "pika opiniones"
    ]
  },
  {
    "id": "udio",
    "slug": "udio",
    "name": "Udio",
    "tagline": "Generador de música con IA",
    "category": "Audio",
    "description": "Udio es un servicio de generación de música con IA a partir de texto. Su blog oficial recoge funciones como Remix, Extend, Styles, Sessions y Voices.",
    "pricing": "Freemium",
    "website": "https://udio.com",
    "logo": "UD",
    "useCases": [
      "Música",
      "Publicidad",
      "Contenido"
    ],
    "similarTech": [
      "Suno"
    ],
    "relatedTools": [
      "suno",
      "elevenlabs"
    ],
    "company": "Udio",
    "launchYear": "2024",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "bestFor": [
      "audio"
    ]
  },
  {
    "id": "grammarly",
    "slug": "grammarly",
    "name": "Grammarly",
    "tagline": "Asistente de escritura con IA para corregir y reescribir",
    "category": "Escritura",
    "description": "Grammarly es un asistente de escritura con IA para corregir, ajustar el tono, reescribir y revisar texto. Su página principal indica que ahora forma parte de Superhuman.",
    "pricing": "Freemium",
    "website": "https://grammarly.com",
    "logo": "GR",
    "useCases": [
      "Emails",
      "Trabajo",
      "Universidad"
    ],
    "similarTech": [
      "ChatGPT"
    ],
    "relatedTools": [
      "chatgpt",
      "claude"
    ],
    "company": "Grammarly",
    "launchYear": "2009",
    "platforms": "Web, Windows, macOS",
    "api": "No",
    "freePlan": "Sí",
    "bestFor": [
      "escribir",
      "trabajo"
    ]
  },
  {
    "id": "gamma",
    "slug": "gamma",
    "name": "Gamma",
    "tagline": "Crea presentaciones por tarjetas y comprueba su exportación",
    "category": "Productividad",
    "description": "Gamma permite preparar presentaciones, documentos y páginas. Admite borradores a partir de instrucciones o contenido propio.",
    "pricing": "Freemium",
    "website": "https://gamma.app",
    "logo": "GA",
    "useCases": [
      "Presentaciones",
      "Trabajo",
      "Ventas"
    ],
    "similarTech": [
      "Canva AI"
    ],
    "relatedTools": [
      "canva-ai",
      "chatgpt"
    ],
    "company": "Gamma",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "bestFor": [
      "trabajo",
      "escribir"
    ]
  },
  {
    "id": "bolt-new",
    "slug": "bolt-new",
    "name": "Bolt.new",
    "tagline": "Crea aplicaciones completas con IA",
    "category": "Programación",
    "description": "Bolt.new es una plataforma para crear sitios web, aplicaciones y prototipos conversando con una IA.",
    "pricing": "Freemium",
    "website": "https://bolt.new",
    "logo": "BO",
    "useCases": [
      "SaaS",
      "Next.js",
      "React",
      "MVP"
    ],
    "similarTech": [
      "Cursor",
      "GitHub Copilot"
    ],
    "relatedTools": [
      "cursor",
      "github-copilot",
      "chatgpt"
    ],
    "company": "StackBlitz",
    "launchYear": "2024",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "bestFor": [
      "programar"
    ]
  },
  {
    "id": "deepseek",
    "slug": "deepseek",
    "name": "DeepSeek",
    "tagline": "Asistente y API de modelos de lenguaje de DeepSeek",
    "category": "Conversación",
    "description": "DeepSeek ofrece modelos de IA con chat, API y aplicación. Su pie de página identifica como titular a una sociedad con sede en Hangzhou.",
    "pricing": "Gratis",
    "website": "https://www.deepseek.com",
    "logo": "DS",
    "useCases": [
      "Programación",
      "Estudiar",
      "Investigación",
      "Matemáticas"
    ],
    "similarTech": [
      "ChatGPT",
      "Claude"
    ],
    "relatedTools": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "company": "DeepSeek AI",
    "launchYear": "2024",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "bestFor": [
      "programar"
    ]
  },
  {
    "id": "pi-ai",
    "slug": "pi-ai",
    "name": "Pi AI",
    "tagline": "Asistente conversacional centrado en conversaciones naturales",
    "category": "Conversación",
    "description": "Pi es un asistente conversacional de Inflection AI, que se describe como una Public Benefit Corporation con sede en Estados Unidos. La empresa lo presenta como un «compañero de inteligencia personal».",
    "pricing": "Gratis",
    "website": "https://pi.ai",
    "logo": "PI",
    "useCases": [
      "Conversaciones",
      "Estudiar",
      "Ideas"
    ],
    "similarTech": [
      "ChatGPT",
      "Claude"
    ],
    "relatedTools": [
      "chatgpt",
      "claude"
    ],
    "company": "Inflection AI",
    "launchYear": "2023",
    "platforms": "Web, iOS",
    "api": "No",
    "freePlan": "Sí",
    "bestFor": [
      "chat"
    ]
  },
  {
    "id": "windsurf",
    "slug": "windsurf",
    "name": "Windsurf",
    "tagline": "Editor de código con IA, hoy Devin Desktop",
    "category": "Programación",
    "description": "Windsurf ha cambiado de nombre. La web oficial indica: «Devin Desktop is the new name for Windsurf». Es un IDE con IA y centro de comandos para gestionar agentes, vinculado a Cognition.",
    "pricing": "Freemium",
    "website": "https://windsurf.com",
    "logo": "WS",
    "useCases": [
      "React",
      "Next.js",
      "Python",
      "Desarrollo web"
    ],
    "similarTech": [
      "Cursor",
      "Bolt.new"
    ],
    "relatedTools": [
      "cursor",
      "bolt-new",
      "github-copilot"
    ],
    "company": "Codeium",
    "launchYear": "2024",
    "platforms": "Windows, macOS, Linux",
    "api": "No",
    "freePlan": "Sí",
    "bestFor": [
      "programar"
    ]
  },
  {
    "id": "lovable",
    "slug": "lovable",
    "name": "Lovable",
    "tagline": "Crea aplicaciones completas mediante IA",
    "category": "Programación",
    "description": "Lovable es una plataforma que crea aplicaciones web completas a partir de lenguaje natural: interfaz, servidor, base de datos, autenticación e integraciones.",
    "pricing": "Freemium",
    "website": "https://lovable.dev",
    "logo": "LV",
    "useCases": [
      "SaaS",
      "MVP",
      "React",
      "Next.js"
    ],
    "similarTech": [
      "Bolt.new",
      "Cursor"
    ],
    "relatedTools": [
      "bolt-new",
      "cursor"
    ],
    "company": "Lovable",
    "launchYear": "2024",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "bestFor": [
      "programar"
    ]
  },
  {
    "id": "replit-ai",
    "slug": "replit-ai",
    "name": "Replit AI",
    "tagline": "Programa desde el navegador con IA",
    "category": "Programación",
    "description": "Replit es una plataforma para describir, crear y publicar aplicaciones y sitios con lenguaje natural. Su IA es Replit Agent.",
    "pricing": "Freemium",
    "website": "https://replit.com",
    "logo": "RP",
    "useCases": [
      "Python",
      "JavaScript",
      "Web",
      "Educación"
    ],
    "similarTech": [
      "Cursor",
      "Codeium"
    ],
    "relatedTools": [
      "cursor",
      "codeium"
    ],
    "company": "Replit",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "bestFor": [
      "programar"
    ]
  },
  {
    "id": "codeium",
    "slug": "codeium",
    "name": "Codeium",
    "tagline": "Nombre anterior del asistente de código que hoy es Devin Desktop",
    "category": "Programación",
    "description": "Codeium no aparece como nombre de producto en la web oficial a la que enlaza esta ficha. El producto vigente es Devin Desktop, antes Windsurf. El nombre Codeium solo se conserva en dominios técnicos y en la ruta de configuración antigua.",
    "pricing": "Freemium",
    "website": "https://windsurf.com/",
    "logo": "CD",
    "useCases": [
      "VS Code",
      "Python",
      "Java",
      "C++"
    ],
    "similarTech": [
      "GitHub Copilot",
      "Cursor"
    ],
    "relatedTools": [
      "github-copilot",
      "cursor"
    ],
    "company": "Codeium",
    "launchYear": "2022",
    "platforms": "Windows, macOS, Linux",
    "api": "Sí",
    "freePlan": "Sí",
    "bestFor": [
      "programar"
    ]
  },
  {
    "id": "ideogram",
    "slug": "ideogram",
    "name": "Ideogram",
    "tagline": "Genera imágenes y texto con IA",
    "category": "Diseño",
    "description": "Ideogram es una plataforma de generación y edición de imágenes con IA. La web destaca imágenes con texto legible y gráficos vectoriales editables.",
    "pricing": "Freemium",
    "website": "https://ideogram.ai",
    "logo": "IG",
    "useCases": [
      "Logotipos",
      "Carteles",
      "Marketing",
      "Redes sociales"
    ],
    "similarTech": [
      "Midjourney",
      "FLUX"
    ],
    "relatedTools": [
      "midjourney",
      "flux"
    ],
    "company": "Ideogram",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "bestFor": [
      "imagenes"
    ]
  },
  {
    "id": "canva-ai",
    "slug": "canva-ai",
    "name": "Canva AI",
    "tagline": "Diseño inteligente para todos",
    "category": "Diseño",
    "description": "Canva es una plataforma de diseño en línea con modelo freemium, desarrollada por Canva Pty Ltd, empresa australiana. Esta ficha recoge solo el contexto de sus funciones de IA que se ha podido contrastar.",
    "pricing": "Freemium",
    "website": "https://www.canva.com",
    "logo": "CV",
    "useCases": [
      "Presentaciones",
      "Redes sociales",
      "Marketing"
    ],
    "similarTech": [
      "Adobe Firefly",
      "Ideogram"
    ],
    "relatedTools": [
      "adobe-firefly",
      "ideogram"
    ],
    "company": "Canva",
    "launchYear": "2023",
    "platforms": "Web, iOS, Android",
    "api": "No",
    "freePlan": "Sí",
    "bestFor": [
      "diseño"
    ]
  },
  {
    "id": "luma-ai",
    "slug": "luma-ai",
    "name": "Luma AI",
    "tagline": "Generación de vídeos y modelos 3D con inteligencia artificial",
    "category": "Vídeo",
    "description": "La web de Luma presenta «Luma Agents», un espacio creativo con un agente que coordina modelos de imagen, vídeo, audio y texto en un lienzo. Luma desarrolla además sus propios modelos de vídeo, entre ellos Ray3.2.",
    "pricing": "Freemium",
    "website": "https://lumalabs.ai",
    "logo": "LU",
    "company": "Luma Labs",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Texto a vídeo",
      "Escenas 3D",
      "Imagen a vídeo",
      "API"
    ],
    "useCases": [
      "Cine",
      "Publicidad",
      "Modelado 3D",
      "Marketing"
    ],
    "bestFor": [
      "cine",
      "empresas",
      "vídeo",
      "3d"
    ],
    "similarTech": [
      "Runway",
      "Kling AI",
      "Pika",
      "Sora"
    ],
    "relatedTools": [
      "runway",
      "kling",
      "pika"
    ],
    "seoTitle": "Luma AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Luma AI, una de las plataformas más avanzadas para generar vídeos y escenas 3D con inteligencia artificial.",
    "keywords": [
      "luma ai",
      "luma labs",
      "vídeo ia",
      "3d ia"
    ]
  },
  {
    "id": "synthesia",
    "slug": "synthesia",
    "name": "Synthesia",
    "tagline": "Vídeos con avatares de IA",
    "category": "Vídeo",
    "description": "Synthesia es una plataforma de vídeo con IA para empresas. Crea vídeos con avatares, voz en off y gráficos a partir de texto, documentos, PowerPoint o enlaces. La desarrolla Synthesia Limited, de Londres.",
    "pricing": "De pago",
    "website": "https://www.synthesia.io",
    "logo": "SY",
    "company": "Synthesia",
    "launchYear": "2019",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "No",
    "features": [
      "Avatares IA",
      "Texto a vídeo",
      "Doblaje",
      "API"
    ],
    "useCases": [
      "Formación",
      "Presentaciones",
      "Marketing",
      "Empresas"
    ],
    "bestFor": [
      "empresas",
      "formación",
      "marketing",
      "presentaciones"
    ],
    "similarTech": [
      "HeyGen",
      "Runway",
      "Pika",
      "Luma AI"
    ],
    "relatedTools": [
      "runway",
      "pika",
      "luma-ai"
    ],
    "seoTitle": "Synthesia: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Synthesia, la plataforma líder para crear vídeos con avatares de inteligencia artificial.",
    "keywords": [
      "synthesia",
      "avatares ia",
      "video ia",
      "synthesia opiniones"
    ]
  },
  {
    "id": "suno",
    "slug": "suno",
    "name": "Suno",
    "tagline": "Genera canciones completas con inteligencia artificial",
    "category": "Audio",
    "description": "Suno es un generador de música con IA: a partir de un texto o una letra crea canciones con voces, instrumentación y producción.",
    "pricing": "Freemium",
    "website": "https://suno.com",
    "logo": "SU",
    "company": "Suno",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Generación de canciones",
      "Letra automática",
      "Voces IA",
      "Música instrumental"
    ],
    "useCases": [
      "Música",
      "YouTube",
      "TikTok",
      "Publicidad"
    ],
    "bestFor": [
      "músicos",
      "creadores de contenido",
      "youtube",
      "marketing"
    ],
    "similarTech": [
      "Udio",
      "ElevenLabs",
      "AIVA",
      "Soundraw"
    ],
    "relatedTools": [
      "elevenlabs"
    ],
    "seoTitle": "Suno AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Suno AI, una de las mejores herramientas para generar canciones con inteligencia artificial.",
    "keywords": [
      "suno ai",
      "generar canciones ia",
      "música ia",
      "suno opiniones"
    ]
  },
  {
    "id": "descript",
    "slug": "descript",
    "name": "Descript",
    "tagline": "Edita audio y vídeo como si editaras un documento",
    "category": "Audio",
    "description": "Descript es un editor de vídeo y audio basado en texto: se edita el contenido modificando su transcripción.",
    "pricing": "Freemium",
    "website": "https://www.descript.com",
    "logo": "DE",
    "company": "Descript",
    "launchYear": "2019",
    "platforms": "Windows y macOS",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Transcripción automática",
      "Edición mediante texto",
      "Clonación de voz",
      "Eliminación de muletillas",
      "API"
    ],
    "useCases": [
      "Podcasts",
      "YouTube",
      "Entrevistas",
      "Edición de vídeo"
    ],
    "bestFor": [
      "podcasters",
      "creadores de contenido",
      "youtube",
      "edición"
    ],
    "similarTech": [
      "ElevenLabs",
      "Adobe Podcast",
      "CapCut",
      "Audacity"
    ],
    "relatedTools": [
      "elevenlabs"
    ],
    "seoTitle": "Descript: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Descript, una de las mejores herramientas para editar audio y vídeo mediante inteligencia artificial.",
    "keywords": [
      "descript",
      "descript ai",
      "editar podcast",
      "transcripción ia",
      "descript opiniones"
    ]
  },
  {
    "id": "heygen",
    "slug": "heygen",
    "name": "HeyGen",
    "tagline": "Crea vídeos con avatares realistas mediante inteligencia artificial",
    "category": "Vídeo",
    "description": "HeyGen es una plataforma de vídeo con IA centrada en avatares y presentadores generados a partir de un guion o de archivos.",
    "pricing": "Freemium",
    "website": "https://www.heygen.com",
    "logo": "HG",
    "company": "HeyGen",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Avatares IA",
      "Texto a vídeo",
      "Traducción automática",
      "Clonación de voz",
      "API"
    ],
    "useCases": [
      "Marketing",
      "Empresas",
      "Formación",
      "Presentaciones"
    ],
    "bestFor": [
      "empresas",
      "marketing",
      "formación",
      "presentaciones"
    ],
    "similarTech": [
      "Synthesia",
      "Runway",
      "Pika",
      "Luma AI"
    ],
    "relatedTools": [
      "synthesia",
      "runway",
      "pika"
    ],
    "seoTitle": "HeyGen: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos HeyGen, una de las plataformas más populares para crear vídeos con avatares mediante inteligencia artificial.",
    "keywords": [
      "heygen",
      "heygen ai",
      "avatares ia",
      "video ia",
      "heygen opiniones"
    ]
  },
  {
    "id": "kling",
    "slug": "kling",
    "name": "Kling AI",
    "tagline": "Genera y anima planos de vídeo desde texto o una referencia visual",
    "category": "Vídeo",
    "description": "Kling AI genera clips a partir de texto o imágenes y ofrece controles que dependen del modelo y la modalidad.",
    "pricing": "Freemium",
    "website": "https://kling.ai/",
    "logo": "KL",
    "company": "Kuaishou",
    "launchYear": "2024",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Texto a vídeo",
      "Imagen a vídeo",
      "Movimiento cinematográfico",
      "Alta resolución",
      "Generación IA"
    ],
    "useCases": [
      "Marketing",
      "Redes sociales",
      "Publicidad",
      "Creadores de contenido"
    ],
    "bestFor": [
      "creadores",
      "marketing",
      "vídeo",
      "redes sociales"
    ],
    "similarTech": [
      "Runway",
      "Pika",
      "Luma AI",
      "Veo"
    ],
    "relatedTools": [
      "pika",
      "luma",
      "heygen"
    ],
    "seoTitle": "Kling AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Kling AI, una de las mejores inteligencias artificiales para crear vídeos realistas a partir de texto e imágenes.",
    "keywords": [
      "kling ai",
      "kling",
      "video ia",
      "ia para videos",
      "kling opiniones"
    ]
  },
  {
    "id": "luma",
    "slug": "luma",
    "name": "Luma Dream Machine",
    "tagline": "Genera vídeos cinematográficos mediante inteligencia artificial",
    "category": "Vídeo",
    "description": "Dream Machine es el generador de vídeo de Luma, lanzado en junio de 2024. La documentación de la API sigue llamándose «Dream Machine API», pero la página lumalabs.ai/dream-machine ya presenta Luma Agents y no menciona Dream Machine.",
    "pricing": "Freemium",
    "website": "https://dream-machine.lumalabs.ai",
    "logo": "LU",
    "company": "Luma AI",
    "launchYear": "2024",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Texto a vídeo",
      "Imagen a vídeo",
      "Movimiento cinematográfico",
      "Alta resolución",
      "API"
    ],
    "useCases": [
      "Marketing",
      "Publicidad",
      "Redes sociales",
      "Creadores de contenido"
    ],
    "bestFor": [
      "creadores",
      "marketing",
      "publicidad",
      "vídeo"
    ],
    "similarTech": [
      "Kling AI",
      "Pika",
      "Google Veo",
      "HeyGen"
    ],
    "relatedTools": [
      "kling",
      "pika",
      "heygen"
    ],
    "seoTitle": "Luma Dream Machine: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Luma Dream Machine, una de las mejores inteligencias artificiales para crear vídeos realistas a partir de texto e imágenes.",
    "keywords": [
      "luma ai",
      "dream machine",
      "luma dream machine",
      "video ia",
      "crear videos con ia"
    ]
  },
  {
    "id": "veo",
    "slug": "veo",
    "name": "Google Veo",
    "tagline": "Crea vídeos cinematográficos con la inteligencia artificial de Google",
    "category": "Vídeo",
    "description": "Veo es el modelo de generación de vídeo de Google DeepMind. Según su página, genera vídeo con audio nativo, y la versión que muestra es Veo 3.1.",
    "pricing": "Freemium",
    "website": "https://deepmind.google/models/veo",
    "logo": "GV",
    "company": "Google DeepMind",
    "launchYear": "2025",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Texto a vídeo",
      "Imagen a vídeo",
      "Vídeo en alta resolución",
      "Comprensión avanzada de escenas",
      "API"
    ],
    "useCases": [
      "Marketing",
      "Publicidad",
      "Cine",
      "Creadores de contenido"
    ],
    "bestFor": [
      "creadores",
      "marketing",
      "vídeo",
      "cine"
    ],
    "similarTech": [
      "Kling AI",
      "Luma Dream Machine",
      "Pika",
      "HeyGen"
    ],
    "relatedTools": [
      "kling",
      "luma",
      "pika"
    ],
    "seoTitle": "Google Veo: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Google Veo, la inteligencia artificial de Google DeepMind para crear vídeos realistas a partir de texto e imágenes.",
    "keywords": [
      "google veo",
      "veo ai",
      "google deepmind veo",
      "video ia",
      "crear videos con ia"
    ]
  },
  {
    "id": "higgsfield",
    "slug": "higgsfield",
    "name": "Higgsfield AI",
    "tagline": "Genera planos con controles de movimiento de cámara",
    "category": "Vídeo",
    "description": "Higgsfield reúne herramientas de imagen y vídeo. Los controles de cámara y las condiciones de generación dependen del modelo y del plan.",
    "pricing": "Freemium",
    "website": "https://higgsfield.ai",
    "logo": "HF",
    "company": "Higgsfield",
    "launchYear": "2024",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Texto a vídeo",
      "Imagen a vídeo",
      "Movimientos de cámara IA",
      "Vídeos cinematográficos",
      "Alta resolución"
    ],
    "useCases": [
      "Marketing",
      "Publicidad",
      "TikTok",
      "Creadores de contenido"
    ],
    "bestFor": [
      "creadores",
      "marketing",
      "publicidad",
      "vídeo"
    ],
    "similarTech": [
      "Google Veo",
      "Kling AI",
      "Luma Dream Machine",
      "Pika"
    ],
    "relatedTools": [
      "veo",
      "kling",
      "luma"
    ],
    "seoTitle": "Higgsfield AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Higgsfield AI, una plataforma de inteligencia artificial para crear vídeos cinematográficos con movimientos de cámara realistas.",
    "keywords": [
      "higgsfield ai",
      "higgsfield",
      "video ia",
      "crear videos con ia",
      "higgsfield opiniones"
    ]
  },
  {
    "id": "midjourney",
    "slug": "midjourney",
    "name": "Midjourney",
    "tagline": "Genera imágenes hiperrealistas y artísticas mediante inteligencia artificial",
    "category": "Imagen",
    "description": "Midjourney es un servicio de generación de imágenes a partir de descripciones en lenguaje natural, creado y alojado por Midjourney, Inc., con sede en San Francisco. Su fundador es David Holz y la beta abierta comenzó el 12 de julio de 2022.",
    "pricing": "De pago",
    "website": "https://www.midjourney.com",
    "logo": "MJ",
    "company": "Midjourney",
    "launchYear": "2022",
    "platforms": "Web, Discord",
    "api": "No",
    "freePlan": "No",
    "features": [
      "Texto a imagen",
      "Imágenes hiperrealistas",
      "Arte digital",
      "Variaciones automáticas",
      "Escalado de imágenes"
    ],
    "useCases": [
      "Diseño gráfico",
      "Marketing",
      "Publicidad",
      "Concept art"
    ],
    "bestFor": [
      "diseñadores",
      "artistas",
      "marketing",
      "creadores"
    ],
    "similarTech": [
      "FLUX.1",
      "Ideogram",
      "Leonardo AI",
      "Recraft"
    ],
    "relatedTools": [
      "flux",
      "ideogram",
      "leonardo"
    ],
    "seoTitle": "Midjourney: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Midjourney, una de las mejores inteligencias artificiales para crear imágenes profesionales a partir de texto.",
    "keywords": [
      "midjourney",
      "midjourney ai",
      "crear imágenes con ia",
      "generador de imágenes ia",
      "midjourney opiniones"
    ]
  },
  {
    "id": "notebooklm",
    "slug": "notebooklm",
    "name": "NotebookLM",
    "tagline": "Investiga con fuentes y revisa sus citas en Gemini Notebook",
    "category": "Investigación",
    "description": "NotebookLM, ahora Gemini Notebook, organiza documentos y permite consultarlos desde un cuaderno. Las citas ayudan a verificar qué fragmentos respaldan cada respuesta.",
    "pricing": "Freemium",
    "website": "https://notebook.google.com/",
    "logo": "NL",
    "company": "Google",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Análisis de PDF",
      "Resumen automático",
      "Chat con documentos",
      "Investigación mediante IA",
      "Audio Overview"
    ],
    "useCases": [
      "Estudio",
      "Investigación",
      "Empresas",
      "Productividad"
    ],
    "bestFor": [
      "estudiantes",
      "investigadores",
      "empresas",
      "productividad"
    ],
    "similarTech": [
      "Perplexity",
      "ChatGPT",
      "Claude",
      "DeepSeek"
    ],
    "relatedTools": [
      "perplexity",
      "chatgpt",
      "claude"
    ],
    "seoTitle": "NotebookLM: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos NotebookLM, la inteligencia artificial de Google para estudiar, investigar y trabajar con documentos.",
    "keywords": [
      "notebooklm",
      "google notebooklm",
      "notebook lm",
      "ia para estudiar",
      "google ai"
    ]
  },
  {
    "id": "manus",
    "slug": "manus",
    "name": "Manus AI",
    "tagline": "El agente de inteligencia artificial capaz de completar tareas de forma autónoma",
    "category": "Agentes IA",
    "description": "Según su documentación, Manus es un agente de IA general y autónomo que trabaja en un entorno aislado con su propio ordenador, acceso a internet y sistema de archivos persistente.",
    "pricing": "Freemium",
    "website": "https://manus.im",
    "logo": "MN",
    "company": "Monica",
    "launchYear": "2025",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Agente IA",
      "Automatización",
      "Investigación",
      "Navegación web",
      "Generación de documentos"
    ],
    "useCases": [
      "Empresas",
      "Productividad",
      "Investigación",
      "Automatización"
    ],
    "bestFor": [
      "empresas",
      "productividad",
      "automatización",
      "investigadores"
    ],
    "similarTech": [
      "ChatGPT",
      "Claude",
      "DeepSeek",
      "Perplexity"
    ],
    "relatedTools": [
      "chatgpt",
      "claude",
      "perplexity"
    ],
    "seoTitle": "Manus AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Manus AI, uno de los agentes de inteligencia artificial más avanzados para automatizar tareas complejas.",
    "keywords": [
      "manus ai",
      "manus",
      "agente ia",
      "automatizacion ia",
      "manus opiniones"
    ]
  },
  {
    "id": "n8n",
    "slug": "n8n",
    "name": "n8n",
    "tagline": "Conecta aplicaciones y automatiza tareas con un editor visual",
    "category": "Automatización",
    "description": "n8n conecta aplicaciones y aplica reglas a los datos de un flujo. Ofrece una edición autohospedada sujeta a su licencia y planes Cloud gestionados por el proveedor.",
    "pricing": "Freemium",
    "website": "https://n8n.io",
    "logo": "N8",
    "company": "n8n",
    "launchYear": "2019",
    "platforms": "Web, Windows, macOS, Linux",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Automatización de flujos",
      "Integraciones",
      "Agentes IA",
      "API",
      "Self-hosting"
    ],
    "useCases": [
      "Empresas",
      "Automatización",
      "Productividad",
      "Desarrollo"
    ],
    "bestFor": [
      "empresas",
      "automatización",
      "desarrolladores",
      "productividad"
    ],
    "similarTech": [
      "Zapier",
      "Make",
      "Manus AI",
      "OpenAI"
    ],
    "relatedTools": [
      "manus"
    ],
    "seoTitle": "n8n: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos n8n, una de las mejores plataformas para crear automatizaciones y agentes con inteligencia artificial.",
    "keywords": [
      "n8n",
      "automatizacion",
      "workflow",
      "agentes ia",
      "n8n ai"
    ]
  },
  {
    "id": "comfyui",
    "slug": "comfyui",
    "name": "ComfyUI",
    "tagline": "Encadena operaciones de imagen y vídeo por nodos",
    "category": "Imagen",
    "description": "ComfyUI es un motor y editor por nodos disponible en local y en la nube. Permite guardar y repetir flujos de imagen y vídeo.",
    "pricing": "Gratis",
    "website": "https://www.comfy.org",
    "logo": "CU",
    "company": "ComfyUI",
    "launchYear": "2023",
    "platforms": "Windows, macOS, Linux",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Interfaz por nodos",
      "Stable Diffusion",
      "FLUX",
      "Workflows",
      "Open Source"
    ],
    "useCases": [
      "Diseño gráfico",
      "Arte digital",
      "Ilustración",
      "IA generativa"
    ],
    "bestFor": [
      "diseñadores",
      "artistas",
      "desarrolladores",
      "usuarios avanzados"
    ],
    "similarTech": [
      "Stable Diffusion",
      "FLUX",
      "Leonardo AI",
      "Automatic1111"
    ],
    "relatedTools": [
      "flux",
      "stable-diffusion"
    ],
    "seoTitle": "ComfyUI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre ComfyUI, una de las herramientas más potentes para crear imágenes con Stable Diffusion y FLUX mediante nodos.",
    "keywords": [
      "comfyui",
      "stable diffusion",
      "flux",
      "ia imagen",
      "comfyui tutorial"
    ]
  },
  {
    "id": "leonardo",
    "slug": "leonardo",
    "name": "Leonardo AI",
    "tagline": "Plataforma de generación de imágenes con IA",
    "category": "Imagen",
    "description": "La documentación oficial describe Leonardo.Ai como una plataforma de generación de imágenes, vídeo, audio y 3D mediante una API REST v2 y un servidor MCP.",
    "pricing": "Freemium",
    "website": "https://leonardo.ai",
    "logo": "LA",
    "company": "Leonardo AI",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Texto a imagen",
      "Edición mediante IA",
      "Generación de texturas",
      "Modelos personalizados",
      "API"
    ],
    "useCases": [
      "Diseño gráfico",
      "Videojuegos",
      "Marketing",
      "Concept Art"
    ],
    "bestFor": [
      "diseñadores",
      "artistas",
      "videojuegos",
      "marketing"
    ],
    "similarTech": [
      "Midjourney",
      "FLUX",
      "Ideogram",
      "Recraft"
    ],
    "relatedTools": [
      "midjourney",
      "flux",
      "ideogram"
    ],
    "seoTitle": "Leonardo AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Leonardo AI, una de las mejores plataformas para generar imágenes mediante inteligencia artificial.",
    "keywords": [
      "leonardo ai",
      "leonardo",
      "crear imagenes ia",
      "generador de imagenes",
      "leonardo ai opiniones"
    ]
  },
  {
    "id": "recraft",
    "slug": "recraft",
    "name": "Recraft",
    "tagline": "Crea ilustraciones, iconos y diseños vectoriales con inteligencia artificial",
    "category": "Imagen",
    "description": "Recraft es una plataforma para generar y editar imágenes, vectores y maquetas con modelos propios y de terceros.",
    "pricing": "Freemium",
    "website": "https://www.recraft.ai",
    "logo": "RC",
    "company": "Recraft",
    "launchYear": "2022",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Vector AI",
      "Ilustraciones",
      "Iconos",
      "Logotipos",
      "Edición IA"
    ],
    "useCases": [
      "Diseño gráfico",
      "Marketing",
      "Branding",
      "UI/UX"
    ],
    "bestFor": [
      "diseñadores",
      "empresas",
      "marketing",
      "creadores"
    ],
    "similarTech": [
      "Canva AI",
      "Adobe Firefly",
      "Ideogram"
    ],
    "relatedTools": [
      "canva-ai",
      "adobe-firefly",
      "ideogram"
    ],
    "seoTitle": "Recraft: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Recraft, la IA para crear ilustraciones, iconos y diseños vectoriales.",
    "keywords": [
      "recraft",
      "vector ai",
      "crear iconos ia",
      "recraft ai"
    ]
  },
  {
    "id": "hailuo",
    "slug": "hailuo",
    "name": "Hailuo AI",
    "tagline": "Genera vídeos realistas a partir de texto con inteligencia artificial",
    "category": "Vídeo",
    "description": "Hailuo es el producto de generación de vídeo e imagen de MiniMax. Las páginas de la aplicación enlazan a dominios de MiniMax, aunque ninguna lo declara en una frase explícita.",
    "pricing": "Freemium",
    "website": "https://hailuoai.video",
    "logo": "HL",
    "company": "MiniMax",
    "launchYear": "2024",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Texto a vídeo",
      "Animaciones",
      "IA generativa",
      "Alta resolución",
      "Prompt AI"
    ],
    "useCases": [
      "Marketing",
      "Redes sociales",
      "Publicidad",
      "Creadores"
    ],
    "bestFor": [
      "creadores",
      "marketing",
      "empresas",
      "video"
    ],
    "similarTech": [
      "Runway",
      "Pika",
      "Kling AI",
      "Google Veo"
    ],
    "relatedTools": [
      "runway",
      "pika",
      "kling",
      "veo"
    ],
    "seoTitle": "Hailuo AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Hailuo AI, uno de los mejores generadores de vídeo mediante inteligencia artificial.",
    "keywords": [
      "hailuo ai",
      "video ia",
      "texto a video",
      "minimax ai"
    ]
  },
  {
    "id": "browser-use",
    "slug": "browser-use",
    "name": "Browser Use",
    "tagline": "Permite que los agentes de IA controlen un navegador web de forma autónoma",
    "category": "Desarrollo",
    "description": "Browser Use es un agente de navegador de código abierto (biblioteca de Python) y una plataforma en la nube. El agente escribe código que controla el navegador mediante el protocolo CDP.",
    "pricing": "Gratis",
    "website": "https://browser-use.com",
    "logo": "BU",
    "company": "Browser Use",
    "launchYear": "2025",
    "platforms": "Python",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Automatización web",
      "Agentes IA",
      "Python",
      "Navegador",
      "Open Source"
    ],
    "useCases": [
      "Desarrollo",
      "Automatización",
      "Investigación",
      "IA"
    ],
    "bestFor": [
      "desarrolladores",
      "automatización",
      "empresas",
      "ia"
    ],
    "similarTech": [
      "n8n",
      "Playwright",
      "OpenAI"
    ],
    "relatedTools": [
      "n8n"
    ],
    "seoTitle": "Browser Use: análisis y opiniones (2026)",
    "seoDescription": "Descubre Browser Use, la herramienta para que agentes de IA controlen un navegador web.",
    "keywords": [
      "browser use",
      "ai browser",
      "web agent",
      "browser automation"
    ]
  },
  {
    "id": "tavily",
    "slug": "tavily",
    "name": "Tavily",
    "tagline": "El buscador diseñado para agentes de inteligencia artificial",
    "category": "Desarrollo",
    "description": "Tavily es una capa de acceso web para agentes de IA: búsqueda en tiempo real, extracción de contenido, rastreo, mapeo de sitios e investigación con citas. La desarrolla Tavily Inc.",
    "pricing": "Freemium",
    "website": "https://tavily.com",
    "logo": "TV",
    "company": "Tavily",
    "launchYear": "2023",
    "platforms": "API, Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "AI Search",
      "API",
      "Web Search",
      "RAG",
      "LLMs"
    ],
    "useCases": [
      "Desarrollo",
      "Agentes IA",
      "Automatización",
      "Investigación"
    ],
    "bestFor": [
      "desarrolladores",
      "empresas",
      "automatización",
      "ia"
    ],
    "similarTech": [
      "Perplexity",
      "Browser Use",
      "OpenAI"
    ],
    "relatedTools": [
      "browser-use",
      "perplexity"
    ],
    "seoTitle": "Tavily: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Tavily, el buscador especializado para agentes de inteligencia artificial.",
    "keywords": [
      "tavily",
      "tavily api",
      "ai search",
      "rag api"
    ]
  },
  {
    "id": "anythingllm",
    "slug": "anythingllm",
    "name": "AnythingLLM",
    "tagline": "Crea tu propio ChatGPT privado con tus documentos",
    "category": "Productividad",
    "description": "AnythingLLM es una aplicación de IA privada que se ejecuta en tu equipo, con versiones para Android, nube y autoalojamiento con Docker. La desarrolla Mintplex Labs.",
    "pricing": "Gratis",
    "website": "https://anythingllm.com",
    "logo": "AL",
    "company": "Mintplex Labs",
    "launchYear": "2023",
    "platforms": "Windows, macOS, Linux",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Chat con documentos",
      "RAG",
      "Modelos locales",
      "Open Source",
      "API"
    ],
    "useCases": [
      "Empresas",
      "Productividad",
      "Investigación",
      "Documentación"
    ],
    "bestFor": [
      "empresas",
      "desarrolladores",
      "productividad",
      "privacidad"
    ],
    "similarTech": [
      "NotebookLM",
      "Open WebUI",
      "ChatGPT"
    ],
    "relatedTools": [
      "notebooklm"
    ],
    "seoTitle": "AnythingLLM: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos AnythingLLM, la plataforma para crear asistentes privados con inteligencia artificial.",
    "keywords": [
      "anythingllm",
      "rag",
      "llm local",
      "chat con documentos"
    ]
  },
  {
    "id": "open-webui",
    "slug": "open-webui",
    "name": "Open WebUI",
    "tagline": "Interfaz open source para utilizar modelos de inteligencia artificial",
    "category": "Desarrollo",
    "description": "Open WebUI es una plataforma de IA autoalojada que se ejecuta en tu equipo o servidor y se conecta a modelos locales o en la nube.",
    "pricing": "Gratis",
    "website": "https://openwebui.com",
    "logo": "OW",
    "company": "Open WebUI",
    "launchYear": "2023",
    "platforms": "Web, Docker",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Chat IA",
      "Modelos locales",
      "Open Source",
      "Docker",
      "API"
    ],
    "useCases": [
      "Desarrollo",
      "Empresas",
      "Laboratorios IA",
      "Productividad"
    ],
    "bestFor": [
      "desarrolladores",
      "empresas",
      "usuarios avanzados",
      "privacidad"
    ],
    "similarTech": [
      "AnythingLLM",
      "Ollama",
      "ChatGPT"
    ],
    "relatedTools": [
      "anythingllm"
    ],
    "seoTitle": "Open WebUI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Open WebUI, la interfaz open source para utilizar modelos de inteligencia artificial.",
    "keywords": [
      "open webui",
      "ollama",
      "llm",
      "open source ai"
    ]
  },
  {
    "id": "ollama",
    "slug": "ollama",
    "name": "Ollama",
    "tagline": "Ejecuta modelos de IA de forma local en tu ordenador",
    "category": "Desarrollo",
    "description": "Ollama es una herramienta para ejecutar modelos de lenguaje abiertos en local y también en la nube.",
    "pricing": "Gratis",
    "website": "https://ollama.com",
    "logo": "OL",
    "company": "Ollama",
    "launchYear": "2023",
    "platforms": "Windows, macOS, Linux",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "LLMs locales",
      "API",
      "Open Source",
      "CLI",
      "Modelos personalizados"
    ],
    "useCases": [
      "Desarrollo",
      "Privacidad",
      "Empresas",
      "IA local"
    ],
    "bestFor": [
      "desarrolladores",
      "empresas",
      "usuarios avanzados",
      "privacidad"
    ],
    "similarTech": [
      "Open WebUI",
      "LM Studio",
      "AnythingLLM"
    ],
    "relatedTools": [
      "open-webui",
      "anythingllm"
    ],
    "seoTitle": "Ollama: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Ollama, la plataforma más popular para ejecutar modelos de IA localmente.",
    "keywords": [
      "ollama",
      "llama local",
      "ollama ai",
      "modelos locales"
    ]
  },
  {
    "id": "lm-studio",
    "slug": "lm-studio",
    "name": "LM Studio",
    "tagline": "Descarga y ejecuta modelos de lenguaje en tu ordenador sin conocimientos técnicos",
    "category": "Desarrollo",
    "description": "LM Studio es una aplicación para descargar y ejecutar modelos de lenguaje en tu equipo, con chat, consulta de documentos y servidor local.",
    "pricing": "Gratis",
    "website": "https://lmstudio.ai",
    "logo": "LM",
    "company": "Element Labs",
    "launchYear": "2023",
    "platforms": "Windows, macOS, Linux",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Modelos locales",
      "Chat IA",
      "API",
      "Descarga automática",
      "GGUF"
    ],
    "useCases": [
      "Desarrollo",
      "Privacidad",
      "Investigación",
      "IA local"
    ],
    "bestFor": [
      "desarrolladores",
      "estudiantes",
      "usuarios avanzados",
      "privacidad"
    ],
    "similarTech": [
      "Ollama",
      "Open WebUI",
      "AnythingLLM"
    ],
    "relatedTools": [
      "ollama",
      "open-webui"
    ],
    "seoTitle": "LM Studio: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos LM Studio, la herramienta para ejecutar modelos de IA de forma local mediante una interfaz gráfica.",
    "keywords": [
      "lm studio",
      "llm local",
      "gguf",
      "modelos ia"
    ]
  },
  {
    "id": "v0",
    "slug": "v0",
    "name": "v0",
    "tagline": "Genera interfaces web con IA a partir de instrucciones en lenguaje natural",
    "category": "Desarrollo",
    "description": "La documentación describe v0 como un agente de IA que ayuda a crear código real y aplicaciones completas. Su despliegue usa la infraestructura de Vercel.",
    "pricing": "Freemium",
    "website": "https://v0.app/",
    "logo": "V0",
    "company": "Vercel",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Generación de UI",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Componentes"
    ],
    "useCases": [
      "Desarrollo web",
      "Frontend",
      "Startups",
      "Prototipos"
    ],
    "bestFor": [
      "desarrolladores",
      "startups",
      "frontend",
      "productividad"
    ],
    "similarTech": [
      "Bolt.new",
      "Lovable",
      "Cursor"
    ],
    "relatedTools": [
      "bolt-new",
      "lovable",
      "cursor"
    ],
    "seoTitle": "v0: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre v0 de Vercel, la IA para crear interfaces web con React y Next.js.",
    "keywords": [
      "v0",
      "v0 dev",
      "vercel ai",
      "react ai",
      "nextjs ai"
    ]
  },
  {
    "id": "cline",
    "slug": "cline",
    "name": "Cline",
    "tagline": "Asistente de programación con IA para Visual Studio Code",
    "category": "Desarrollo",
    "description": "Cline es un agente de programación con IA de código abierto que funciona en el editor y en la terminal. Puede leer y escribir archivos, ejecutar comandos y usar un navegador, con aprobación del usuario en cada acción.",
    "pricing": "Gratis",
    "website": "https://cline.bot",
    "logo": "CL",
    "company": "Cline",
    "launchYear": "2024",
    "platforms": "VS Code",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Edición de código",
      "Agente IA",
      "Terminal",
      "Análisis de proyectos",
      "Open Source"
    ],
    "useCases": [
      "Programación",
      "Desarrollo web",
      "Automatización",
      "Productividad"
    ],
    "bestFor": [
      "desarrolladores",
      "startups",
      "empresas",
      "programadores"
    ],
    "similarTech": [
      "Cursor",
      "Windsurf",
      "Codeium"
    ],
    "relatedTools": [
      "cursor",
      "windsurf",
      "codeium"
    ],
    "seoTitle": "Cline: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Cline, uno de los mejores asistentes de programación con inteligencia artificial para VS Code.",
    "keywords": [
      "cline",
      "cline ai",
      "vs code ai",
      "coding assistant"
    ]
  },
  {
    "id": "openrouter",
    "slug": "openrouter",
    "name": "OpenRouter",
    "tagline": "Accede a cientos de modelos de IA desde una única API",
    "category": "Desarrollo",
    "description": "OpenRouter es una pasarela de IA con una API compatible con OpenAI que da acceso a cientos de modelos de muchos proveedores con una sola clave.",
    "pricing": "Pago por uso",
    "website": "https://openrouter.ai",
    "logo": "OR",
    "company": "OpenRouter",
    "launchYear": "2023",
    "platforms": "API, Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "API",
      "LLMs",
      "Model Routing",
      "OpenAI Compatible",
      "Playground"
    ],
    "useCases": [
      "Desarrollo",
      "Startups",
      "Aplicaciones IA",
      "Empresas"
    ],
    "bestFor": [
      "desarrolladores",
      "empresas",
      "startups",
      "ia"
    ],
    "similarTech": [
      "OpenAI",
      "Anthropic",
      "Mistral AI"
    ],
    "relatedTools": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "seoTitle": "OpenRouter: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos OpenRouter, la plataforma para acceder a cientos de modelos de IA desde una única API.",
    "keywords": [
      "openrouter",
      "llm api",
      "ai api",
      "openrouter ai"
    ]
  },
  {
    "id": "fal-ai",
    "slug": "fal-ai",
    "name": "Fal.ai",
    "tagline": "Ejecuta modelos de IA generativa mediante APIs ultrarrápidas",
    "category": "Desarrollo",
    "description": "fal es una plataforma generativa para desarrolladores, con APIs de imagen, vídeo, audio, música, voz y 3D, además de GPU sin servidor para modelos propios.",
    "pricing": "Pago por uso",
    "website": "https://fal.ai",
    "logo": "FA",
    "company": "Fal.ai",
    "launchYear": "2023",
    "platforms": "API, Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "APIs IA",
      "Imagen",
      "Vídeo",
      "Audio",
      "Inferencia"
    ],
    "useCases": [
      "Startups",
      "Empresas",
      "Aplicaciones IA",
      "Desarrollo"
    ],
    "bestFor": [
      "desarrolladores",
      "startups",
      "empresas",
      "ia"
    ],
    "similarTech": [
      "Replicate",
      "OpenRouter",
      "Hugging Face"
    ],
    "relatedTools": [
      "openrouter"
    ],
    "seoTitle": "Fal.ai: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Fal.ai, la plataforma para ejecutar modelos de IA mediante APIs de alto rendimiento.",
    "keywords": [
      "fal ai",
      "fal.ai",
      "api ia",
      "model inference"
    ]
  },
  {
    "id": "replicate",
    "slug": "replicate",
    "name": "Replicate",
    "tagline": "Ejecuta miles de modelos de IA mediante una API sencilla",
    "category": "Desarrollo",
    "description": "Replicate es una plataforma para ejecutar modelos de IA mediante una API en la nube, sin gestionar infraestructura, y para desplegar modelos propios.",
    "pricing": "Pago por uso",
    "website": "https://replicate.com",
    "logo": "RP",
    "company": "Replicate",
    "launchYear": "2020",
    "platforms": "Web, API",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Modelos IA",
      "API",
      "Imagen",
      "Vídeo",
      "Audio"
    ],
    "useCases": [
      "Desarrollo",
      "Startups",
      "Aplicaciones IA",
      "Empresas"
    ],
    "bestFor": [
      "desarrolladores",
      "startups",
      "empresas",
      "ia"
    ],
    "similarTech": [
      "Fal.ai",
      "OpenRouter",
      "Hugging Face"
    ],
    "relatedTools": [
      "fal-ai",
      "openrouter"
    ],
    "seoTitle": "Replicate: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Replicate, la plataforma para ejecutar miles de modelos de inteligencia artificial mediante API.",
    "keywords": [
      "replicate",
      "replicate ai",
      "ai api",
      "modelos ia"
    ]
  },
  {
    "id": "mistral-ai",
    "slug": "mistral-ai",
    "name": "Mistral AI",
    "tagline": "Modelos de lenguaje abiertos desarrollados en Europa",
    "category": "Chatbots",
    "description": "Mistral AI desarrolla modelos de lenguaje y ofrece el asistente Le Chat y una API. Le Chat tiene un nivel gratuito con mensajes, búsquedas web y sesiones de código limitados.",
    "pricing": "Freemium",
    "website": "https://mistral.ai",
    "logo": "MS",
    "company": "Mistral AI",
    "launchYear": "2023",
    "platforms": "Web, API",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Chat IA",
      "LLMs",
      "API",
      "Modelos abiertos",
      "Programación"
    ],
    "useCases": [
      "Empresas",
      "Programación",
      "Investigación",
      "Productividad"
    ],
    "bestFor": [
      "desarrolladores",
      "empresas",
      "programadores",
      "ia"
    ],
    "similarTech": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "DeepSeek"
    ],
    "relatedTools": [
      "chatgpt",
      "claude",
      "deepseek",
      "gemini"
    ],
    "seoTitle": "Mistral AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Mistral AI, la empresa europea detrás de algunos de los modelos de lenguaje más avanzados.",
    "keywords": [
      "mistral ai",
      "mistral",
      "llm",
      "chat ia"
    ]
  },
  {
    "id": "genspark",
    "slug": "genspark",
    "name": "Genspark",
    "tagline": "Buscador con inteligencia artificial que crea páginas de resultados dinámicas",
    "category": "Investigación",
    "description": "Según sus términos oficiales, el servicio lo prestan MainFunc Inc. o sus filiales, incluida Genspark Inc., y reúne herramientas para mejorar la productividad. Wikipedia, que no es fuente oficial, lo describe como un buscador con IA lanzado en junio de 2024.",
    "pricing": "Freemium",
    "website": "https://www.genspark.ai",
    "logo": "GS",
    "company": "Genspark",
    "launchYear": "2024",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Buscador IA",
      "Investigación",
      "Resúmenes",
      "Sparkpages",
      "Fuentes web"
    ],
    "useCases": [
      "Investigación",
      "Estudiantes",
      "Empresas",
      "Productividad"
    ],
    "bestFor": [
      "estudiantes",
      "investigadores",
      "empresas",
      "productividad"
    ],
    "similarTech": [
      "Perplexity",
      "NotebookLM",
      "Tavily"
    ],
    "relatedTools": [
      "perplexity",
      "notebooklm",
      "tavily"
    ],
    "seoTitle": "Genspark: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Genspark, el buscador con inteligencia artificial que organiza automáticamente la información.",
    "keywords": [
      "genspark",
      "genspark ai",
      "buscador ia",
      "sparkpages"
    ]
  },
  {
    "id": "llamaindex",
    "slug": "llamaindex",
    "name": "LlamaIndex",
    "tagline": "Framework para conectar modelos de IA con tus datos",
    "category": "Desarrollo",
    "description": "LlamaIndex es un laboratorio de IA aplicada que ofrece herramientas para convertir documentos en contexto utilizable por modelos, además de un framework de Python para agentes sobre datos propios.",
    "pricing": "Freemium",
    "website": "https://www.llamaindex.ai",
    "logo": "LI",
    "company": "LlamaIndex",
    "launchYear": "2023",
    "platforms": "Python",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "RAG",
      "Documentos",
      "Vector DB",
      "API",
      "Open Source"
    ],
    "useCases": [
      "Empresas",
      "Chatbots",
      "Investigación",
      "Desarrollo"
    ],
    "bestFor": [
      "desarrolladores",
      "empresas",
      "ia",
      "automatización"
    ],
    "similarTech": [
      "LangChain",
      "AnythingLLM",
      "NotebookLM"
    ],
    "relatedTools": [
      "anythingllm",
      "notebooklm"
    ],
    "seoTitle": "LlamaIndex: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre LlamaIndex, uno de los frameworks más utilizados para crear aplicaciones con inteligencia artificial.",
    "keywords": [
      "llamaindex",
      "rag",
      "python ai",
      "llm framework"
    ]
  },
  {
    "id": "langflow",
    "slug": "langflow",
    "name": "Langflow",
    "tagline": "Diseña aplicaciones de IA mediante una interfaz visual basada en nodos",
    "category": "Desarrollo",
    "description": "Langflow es un framework de código abierto en Python para construir aplicaciones de IA con un editor visual de flujos, agentes y MCP.",
    "pricing": "Gratis",
    "website": "https://www.langflow.org",
    "logo": "LF",
    "company": "Langflow",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Flujos IA",
      "RAG",
      "Drag & Drop",
      "API",
      "Open Source"
    ],
    "useCases": [
      "Automatización",
      "Empresas",
      "Chatbots",
      "Desarrollo"
    ],
    "bestFor": [
      "desarrolladores",
      "empresas",
      "automatización",
      "startups"
    ],
    "similarTech": [
      "n8n",
      "LlamaIndex",
      "LangChain"
    ],
    "relatedTools": [
      "n8n",
      "llamaindex"
    ],
    "seoTitle": "Langflow: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Langflow, la plataforma visual para crear aplicaciones de inteligencia artificial.",
    "keywords": [
      "langflow",
      "langflow ai",
      "rag",
      "workflow ia"
    ]
  },
  {
    "id": "continue",
    "slug": "continue",
    "name": "Continue",
    "tagline": "Asistente open source para programar con inteligencia artificial",
    "category": "Desarrollo",
    "description": "Continue es un asistente de código con IA de código abierto para VS Code y JetBrains. Su web indica que Continue se ha unido a Cursor y que el código abierto sigue disponible.",
    "pricing": "Gratis",
    "website": "https://www.continue.dev",
    "logo": "CT",
    "company": "Continue",
    "launchYear": "2023",
    "platforms": "VS Code, JetBrains",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Autocompletado",
      "Chat IA",
      "Refactorización",
      "Programación",
      "Open Source"
    ],
    "useCases": [
      "Desarrollo",
      "Programación",
      "Empresas",
      "Productividad"
    ],
    "bestFor": [
      "desarrolladores",
      "programadores",
      "startups",
      "empresas"
    ],
    "similarTech": [
      "Cursor",
      "Cline",
      "Codeium"
    ],
    "relatedTools": [
      "cursor",
      "cline",
      "codeium"
    ],
    "seoTitle": "Continue: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Continue, el asistente open source para programar con inteligencia artificial.",
    "keywords": [
      "continue dev",
      "continue ai",
      "vs code ai",
      "coding assistant"
    ]
  },
  {
    "id": "groq",
    "slug": "groq",
    "name": "Groq",
    "tagline": "Ejecuta modelos de IA con una velocidad de inferencia excepcional",
    "category": "Chatbots",
    "description": "Groq se presenta como una plataforma de inferencia de IA rápida, con una API compatible con OpenAI.",
    "pricing": "Freemium",
    "website": "https://groq.com",
    "logo": "GQ",
    "company": "Groq",
    "launchYear": "2024",
    "platforms": "Web, API",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Chat IA",
      "API",
      "LLMs",
      "Inferencia rápida",
      "Modelos abiertos"
    ],
    "useCases": [
      "Programación",
      "Empresas",
      "Aplicaciones IA",
      "Productividad"
    ],
    "bestFor": [
      "desarrolladores",
      "empresas",
      "startups",
      "programadores"
    ],
    "similarTech": [
      "OpenRouter",
      "Mistral AI",
      "ChatGPT"
    ],
    "relatedTools": [
      "openrouter",
      "mistral-ai",
      "chatgpt"
    ],
    "seoTitle": "Groq: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Groq, la plataforma de IA conocida por su increíble velocidad de respuesta.",
    "keywords": [
      "groq",
      "groq ai",
      "groq api",
      "llm"
    ]
  },
  {
    "id": "pinecone",
    "slug": "pinecone",
    "name": "Pinecone",
    "tagline": "Base de datos vectorial para aplicaciones con inteligencia artificial",
    "category": "Desarrollo",
    "description": "Pinecone ofrece una base de datos vectorial y servicios de conocimiento para IA. Según su web, la fundó Edo Liberty en 2019 y tiene sede en Nueva York.",
    "pricing": "Freemium",
    "website": "https://www.pinecone.io",
    "logo": "PC",
    "company": "Pinecone",
    "launchYear": "2021",
    "platforms": "API, Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Vector Database",
      "Embeddings",
      "API",
      "RAG",
      "Búsqueda semántica"
    ],
    "useCases": [
      "Empresas",
      "Chatbots",
      "Buscadores",
      "Desarrollo"
    ],
    "bestFor": [
      "desarrolladores",
      "empresas",
      "ia",
      "startups"
    ],
    "similarTech": [
      "LlamaIndex",
      "Weaviate",
      "Chroma"
    ],
    "relatedTools": [
      "llamaindex"
    ],
    "seoTitle": "Pinecone: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Pinecone, una de las bases de datos vectoriales más utilizadas para inteligencia artificial.",
    "keywords": [
      "pinecone",
      "vector database",
      "rag",
      "embeddings"
    ]
  },
  {
    "id": "cohere",
    "slug": "cohere",
    "name": "Cohere",
    "tagline": "Modelos de lenguaje y búsqueda empresarial con inteligencia artificial",
    "category": "Chatbots",
    "description": "Cohere es una empresa de IA para empresas. Su web presenta North (plataforma de agentes), Compass (búsqueda) y Model Vault (inferencia dedicada), además de modelos propios.",
    "pricing": "Freemium",
    "website": "https://cohere.com",
    "logo": "CH",
    "company": "Cohere",
    "launchYear": "2019",
    "platforms": "Web, API",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "LLMs",
      "API",
      "Generación de texto",
      "Embeddings",
      "Búsqueda semántica"
    ],
    "useCases": [
      "Empresas",
      "Chatbots",
      "Automatización",
      "Análisis de texto"
    ],
    "bestFor": [
      "empresas",
      "desarrolladores",
      "automatización",
      "ia"
    ],
    "similarTech": [
      "OpenAI",
      "Mistral AI",
      "Anthropic"
    ],
    "relatedTools": [
      "chatgpt",
      "mistral-ai",
      "claude"
    ],
    "seoTitle": "Cohere: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Cohere, una de las principales empresas de inteligencia artificial para organizaciones.",
    "keywords": [
      "cohere",
      "cohere ai",
      "llm",
      "embeddings"
    ]
  },
  {
    "id": "assemblyai",
    "slug": "assemblyai",
    "name": "AssemblyAI",
    "tagline": "Convierte voz en texto mediante inteligencia artificial",
    "category": "Audio",
    "description": "AssemblyAI ofrece una infraestructura de voz con IA para desarrolladores: transcripción, comprensión del habla y agentes de voz.",
    "pricing": "Freemium",
    "website": "https://www.assemblyai.com",
    "logo": "AA",
    "company": "AssemblyAI",
    "launchYear": "2017",
    "platforms": "Web, API",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Speech to Text",
      "API",
      "Resumen IA",
      "Detección de hablantes",
      "Análisis de audio"
    ],
    "useCases": [
      "Podcast",
      "Empresas",
      "Subtítulos",
      "Automatización"
    ],
    "bestFor": [
      "empresas",
      "desarrolladores",
      "creadores",
      "podcasters"
    ],
    "similarTech": [
      "ElevenLabs",
      "Whisper",
      "Deepgram"
    ],
    "relatedTools": [
      "elevenlabs"
    ],
    "seoTitle": "AssemblyAI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre AssemblyAI, una de las mejores plataformas para transcribir audio mediante inteligencia artificial.",
    "keywords": [
      "assemblyai",
      "speech to text",
      "transcripcion ia",
      "assembly ai"
    ]
  },
  {
    "id": "weights-biases",
    "slug": "weights-biases",
    "name": "Weights & Biases",
    "tagline": "Plataforma para entrenar, monitorizar y evaluar modelos de IA",
    "category": "Desarrollo",
    "description": "Weights & Biases es una plataforma para entrenar, evaluar y poner en producción modelos y aplicaciones de IA. Su web indica que ahora forma parte de CoreWeave Forge.",
    "pricing": "Freemium",
    "website": "https://wandb.ai",
    "logo": "WB",
    "company": "Weights & Biases",
    "launchYear": "2018",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Machine Learning",
      "Experimentos",
      "Visualización",
      "API",
      "MLOps"
    ],
    "useCases": [
      "Empresas",
      "Machine Learning",
      "Investigación",
      "Desarrollo"
    ],
    "bestFor": [
      "cientificos de datos",
      "desarrolladores",
      "empresas",
      "machine learning"
    ],
    "similarTech": [
      "MLflow",
      "TensorBoard",
      "Hugging Face"
    ],
    "relatedTools": [],
    "seoTitle": "Weights & Biases: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Weights & Biases, la plataforma líder para entrenar y monitorizar modelos de inteligencia artificial.",
    "keywords": [
      "weights and biases",
      "wandb",
      "machine learning",
      "mlops"
    ]
  },
  {
    "id": "weaviate",
    "slug": "weaviate",
    "name": "Weaviate",
    "tagline": "Base de datos vectorial open source para aplicaciones con IA",
    "category": "Desarrollo",
    "description": "Weaviate es una base de datos vectorial de código abierto para almacenar y buscar objetos y embeddings, con búsqueda semántica e híbrida.",
    "pricing": "Freemium",
    "website": "https://weaviate.io",
    "logo": "WV",
    "company": "Weaviate",
    "launchYear": "2019",
    "platforms": "Web, Docker",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Vector Database",
      "Embeddings",
      "Open Source",
      "API",
      "Búsqueda semántica"
    ],
    "useCases": [
      "Empresas",
      "Chatbots",
      "RAG",
      "Desarrollo"
    ],
    "bestFor": [
      "desarrolladores",
      "empresas",
      "machine learning",
      "ia"
    ],
    "similarTech": [
      "Pinecone",
      "Chroma",
      "LlamaIndex"
    ],
    "relatedTools": [
      "pinecone",
      "llamaindex"
    ],
    "seoTitle": "Weaviate: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Weaviate, una de las bases de datos vectoriales open source más utilizadas para inteligencia artificial.",
    "keywords": [
      "weaviate",
      "vector database",
      "rag",
      "embeddings"
    ]
  },
  {
    "id": "whisper",
    "slug": "whisper",
    "name": "Whisper",
    "tagline": "El modelo de OpenAI para transcribir audio con inteligencia artificial",
    "category": "Audio",
    "description": "Whisper es un modelo de reconocimiento de voz de OpenAI, entrenado con un gran conjunto de audio, que transcribe, traduce voz y detecta el idioma.",
    "pricing": "Gratis",
    "website": "https://github.com/openai/whisper",
    "logo": "WH",
    "company": "OpenAI",
    "launchYear": "2022",
    "platforms": "API, Python",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Speech to Text",
      "Traducción",
      "Detección de idioma",
      "Subtítulos",
      "Open Source"
    ],
    "useCases": [
      "Podcast",
      "Vídeo",
      "Subtítulos",
      "Empresas"
    ],
    "bestFor": [
      "creadores",
      "empresas",
      "desarrolladores",
      "podcasters"
    ],
    "similarTech": [
      "AssemblyAI",
      "Deepgram",
      "ElevenLabs"
    ],
    "relatedTools": [
      "assemblyai",
      "elevenlabs"
    ],
    "seoTitle": "Whisper de OpenAI: análisis y opiniones (2026)",
    "seoDescription": "Descubre Whisper, el modelo de OpenAI para convertir voz en texto mediante inteligencia artificial.",
    "keywords": [
      "whisper",
      "openai whisper",
      "speech to text",
      "transcribir audio"
    ]
  },
  {
    "id": "deepgram",
    "slug": "deepgram",
    "name": "Deepgram",
    "tagline": "API de voz para transcripción y comprensión de audio mediante IA",
    "category": "Audio",
    "description": "Deepgram es una plataforma de voz con IA que ofrece reconocimiento de voz, síntesis y una API de agentes de voz.",
    "pricing": "Freemium",
    "website": "https://deepgram.com",
    "logo": "DG",
    "company": "Deepgram",
    "launchYear": "2015",
    "platforms": "API, Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Speech to Text",
      "API",
      "Detección de hablantes",
      "Análisis de audio",
      "Tiempo real"
    ],
    "useCases": [
      "Call Centers",
      "Podcast",
      "Empresas",
      "Automatización"
    ],
    "bestFor": [
      "empresas",
      "desarrolladores",
      "podcasters",
      "automatización"
    ],
    "similarTech": [
      "Whisper",
      "AssemblyAI",
      "ElevenLabs"
    ],
    "relatedTools": [
      "whisper",
      "assemblyai"
    ],
    "seoTitle": "Deepgram: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Deepgram, una de las APIs de reconocimiento de voz más utilizadas del mercado.",
    "keywords": [
      "deepgram",
      "speech to text",
      "transcripcion ia",
      "deepgram api"
    ]
  },
  {
    "id": "invideo-ai",
    "slug": "invideo-ai",
    "name": "InVideo AI",
    "tagline": "Genera vídeos completos con inteligencia artificial en minutos",
    "category": "Vídeo",
    "description": "invideo es un editor de vídeo con agentes de IA: se describe la edición en lenguaje natural sobre una línea de tiempo multipista y se genera contenido con modelos de imagen, vídeo y audio.",
    "pricing": "Freemium",
    "website": "https://invideo.io",
    "logo": "IV",
    "company": "InVideo",
    "launchYear": "2024",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Texto a vídeo",
      "Narración IA",
      "Edición automática",
      "Plantillas",
      "Vídeos para redes sociales"
    ],
    "useCases": [
      "YouTube",
      "TikTok",
      "Marketing",
      "Empresas"
    ],
    "bestFor": [
      "creadores",
      "empresas",
      "marketing",
      "youtube"
    ],
    "similarTech": [
      "Runway",
      "Pika",
      "HeyGen",
      "Synthesia"
    ],
    "relatedTools": [
      "runway",
      "pika",
      "heygen",
      "synthesia"
    ],
    "seoTitle": "InVideo AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre InVideo AI, la plataforma para crear vídeos completos con inteligencia artificial.",
    "keywords": [
      "invideo ai",
      "invideo",
      "crear videos ia",
      "texto a video"
    ]
  },
  {
    "id": "opus-clip",
    "slug": "opus-clip",
    "name": "Opus Clip",
    "tagline": "Convierte vídeos largos en Shorts, Reels y TikToks automáticamente",
    "category": "Vídeo",
    "description": "OpusClip convierte vídeos largos en clips cortos para redes sociales, con subtítulos automáticos.",
    "pricing": "Freemium",
    "website": "https://www.opus.pro",
    "logo": "OC",
    "company": "Opus Clip",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Clips automáticos",
      "Subtítulos IA",
      "Detección de momentos virales",
      "Formato vertical",
      "Edición automática"
    ],
    "useCases": [
      "TikTok",
      "YouTube Shorts",
      "Instagram Reels",
      "Marketing"
    ],
    "bestFor": [
      "creadores",
      "youtube",
      "marketing",
      "empresas"
    ],
    "similarTech": [
      "Descript",
      "CapCut",
      "InVideo AI"
    ],
    "relatedTools": [
      "descript",
      "invideo-ai"
    ],
    "seoTitle": "Opus Clip: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Opus Clip, la IA que convierte vídeos largos en Shorts, Reels y TikToks automáticamente.",
    "keywords": [
      "opus clip",
      "opus ai",
      "youtube shorts ai",
      "clips ia"
    ]
  },
  {
    "id": "fireflies-ai",
    "slug": "fireflies-ai",
    "name": "Fireflies.ai",
    "tagline": "Graba, transcribe y resume reuniones automáticamente",
    "category": "Productividad",
    "description": "Fireflies.ai es un asistente de IA para reuniones: graba, transcribe y resume conversaciones y automatiza las tareas posteriores.",
    "pricing": "Freemium",
    "website": "https://fireflies.ai",
    "logo": "FF",
    "company": "Fireflies.ai",
    "launchYear": "2019",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Transcripción",
      "Resumen IA",
      "Notas",
      "Integraciones",
      "Búsqueda"
    ],
    "useCases": [
      "Empresas",
      "Ventas",
      "Reuniones",
      "Productividad"
    ],
    "bestFor": [
      "empresas",
      "equipos",
      "ventas",
      "productividad"
    ],
    "similarTech": [
      "Otter.ai",
      "AssemblyAI",
      "Whisper"
    ],
    "relatedTools": [
      "otter-ai",
      "assemblyai",
      "whisper"
    ],
    "seoTitle": "Fireflies.ai: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Fireflies.ai, el asistente para grabar, transcribir y resumir reuniones automáticamente.",
    "keywords": [
      "fireflies ai",
      "transcribir reuniones",
      "meeting ai",
      "fireflies"
    ]
  },
  {
    "id": "otter-ai",
    "slug": "otter-ai",
    "name": "Otter.ai",
    "tagline": "Toma notas automáticas y transcribe reuniones con IA",
    "category": "Productividad",
    "description": "Otter.ai es un asistente de reuniones que transcribe, resume y extrae tareas de conversaciones en directo o grabadas.",
    "pricing": "Freemium",
    "website": "https://otter.ai",
    "logo": "OT",
    "company": "Otter.ai",
    "launchYear": "2016",
    "platforms": "Web, Android, iOS",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Transcripción",
      "Notas IA",
      "Resumen",
      "Reconocimiento de hablantes",
      "Sincronización"
    ],
    "useCases": [
      "Empresas",
      "Estudiantes",
      "Reuniones",
      "Productividad"
    ],
    "bestFor": [
      "estudiantes",
      "empresas",
      "equipos",
      "productividad"
    ],
    "similarTech": [
      "Fireflies.ai",
      "Whisper",
      "AssemblyAI"
    ],
    "relatedTools": [
      "fireflies-ai",
      "whisper",
      "assemblyai"
    ],
    "seoTitle": "Otter.ai: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Otter.ai, una de las mejores herramientas para transcribir reuniones y generar notas automáticamente.",
    "keywords": [
      "otter ai",
      "otter",
      "transcribir reuniones",
      "notas ia"
    ]
  },
  {
    "id": "capcut-ai",
    "slug": "capcut-ai",
    "name": "CapCut AI",
    "tagline": "Edita vídeo y corrige subtítulos automáticos",
    "category": "Vídeo",
    "description": "CapCut reúne un editor de vídeo y herramientas asistidas. El acceso a funciones y recursos depende de la plataforma y el plan.",
    "pricing": "Freemium",
    "website": "https://www.capcut.com",
    "logo": "CC",
    "company": "ByteDance",
    "launchYear": "2023",
    "platforms": "Web, Windows, macOS, Android, iOS",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Subtítulos automáticos",
      "Eliminación de fondo",
      "Avatares IA",
      "Texto a voz",
      "Edición automática"
    ],
    "useCases": [
      "TikTok",
      "YouTube",
      "Instagram",
      "Marketing"
    ],
    "bestFor": [
      "creadores",
      "marketing",
      "youtube",
      "redes sociales"
    ],
    "similarTech": [
      "InVideo AI",
      "Descript",
      "Opus Clip"
    ],
    "relatedTools": [
      "invideo-ai",
      "descript",
      "opus-clip"
    ],
    "seoTitle": "CapCut AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre todas las funciones de inteligencia artificial de CapCut para editar vídeos automáticamente.",
    "keywords": [
      "capcut ai",
      "capcut inteligencia artificial",
      "editar videos ia",
      "capcut"
    ]
  },
  {
    "id": "beautiful-ai",
    "slug": "beautiful-ai",
    "name": "Beautiful.ai",
    "tagline": "Creación de presentaciones con IA",
    "category": "Productividad",
    "description": "Beautiful.ai es una plataforma de presentaciones con diapositivas que se alinean automáticamente y un flujo asistido por IA. El sitio corresponde a Beautiful Slides, Inc.",
    "pricing": "Freemium",
    "website": "https://www.beautiful.ai",
    "logo": "BA",
    "company": "Beautiful.ai",
    "launchYear": "2018",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Presentaciones",
      "Plantillas",
      "Diseño automático",
      "IA generativa",
      "Colaboración"
    ],
    "useCases": [
      "Empresas",
      "Educación",
      "Ventas",
      "Marketing"
    ],
    "bestFor": [
      "empresas",
      "estudiantes",
      "marketing",
      "ventas"
    ],
    "similarTech": [
      "Gamma",
      "Canva AI",
      "Microsoft Copilot"
    ],
    "relatedTools": [
      "gamma",
      "canva-ai",
      "microsoft-copilot"
    ],
    "seoTitle": "Beautiful.ai: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Beautiful.ai, una plataforma para crear presentaciones con inteligencia artificial.",
    "keywords": [
      "beautiful ai",
      "presentaciones ia",
      "beautiful.ai",
      "powerpoint ia"
    ]
  },
  {
    "id": "magicschool",
    "slug": "magicschool",
    "name": "MagicSchool AI",
    "tagline": "La plataforma de inteligencia artificial diseñada para docentes",
    "category": "Educación",
    "description": "MagicSchool es una plataforma de IA para educación con herramientas para docentes y estudiantes, de Magic School, Inc.",
    "pricing": "Freemium",
    "website": "https://www.magicschool.ai",
    "logo": "MS",
    "company": "MagicSchool",
    "launchYear": "2023",
    "platforms": "Web",
    "api": "No",
    "freePlan": "Sí",
    "features": [
      "Planes de clase",
      "Exámenes",
      "Rúbricas",
      "Corrección",
      "Material educativo"
    ],
    "useCases": [
      "Educación",
      "Profesores",
      "Escuelas",
      "Universidades"
    ],
    "bestFor": [
      "profesores",
      "centros educativos",
      "universidades",
      "educación"
    ],
    "similarTech": [
      "ChatGPT",
      "NotebookLM",
      "Gemini"
    ],
    "relatedTools": [
      "chatgpt",
      "notebooklm",
      "gemini"
    ],
    "seoTitle": "MagicSchool AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre MagicSchool AI, la plataforma de inteligencia artificial para profesores y centros educativos.",
    "keywords": [
      "magicschool ai",
      "ia para profesores",
      "educacion ia",
      "magicschool"
    ]
  },
  {
    "id": "jasper-ai",
    "slug": "jasper-ai",
    "name": "Jasper AI",
    "tagline": "Genera contenido para marketing, blogs y redes sociales con IA",
    "category": "Escritura",
    "description": "Jasper es una plataforma de IA para marketing con agentes, contexto de marca y flujos de contenido para equipos, de Jasper AI, Inc.",
    "pricing": "De pago",
    "website": "https://www.jasper.ai",
    "logo": "JA",
    "company": "Jasper",
    "launchYear": "2021",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "No",
    "features": [
      "Redacción IA",
      "Marketing",
      "SEO",
      "Emails",
      "Blogs"
    ],
    "useCases": [
      "Marketing",
      "Empresas",
      "Copywriting",
      "SEO"
    ],
    "bestFor": [
      "marketers",
      "empresas",
      "copywriters",
      "agencias"
    ],
    "similarTech": [
      "Copy.ai",
      "Writesonic",
      "ChatGPT"
    ],
    "relatedTools": [
      "chatgpt"
    ],
    "seoTitle": "Jasper AI: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Jasper AI, una de las plataformas más populares para crear contenido con inteligencia artificial.",
    "keywords": [
      "jasper ai",
      "jasper",
      "copywriting ia",
      "marketing ia"
    ]
  },
  {
    "id": "copy-ai",
    "slug": "copy-ai",
    "name": "Copy.ai",
    "tagline": "Automatiza la creación de contenido y tareas de ventas mediante IA",
    "category": "Escritura",
    "description": "Copy.ai se presenta como una plataforma de «GTM AI» (ventas, marketing y operaciones) que combina flujos de trabajo, agentes y datos.",
    "pricing": "Freemium",
    "website": "https://www.copy.ai",
    "logo": "CP",
    "company": "Copy.ai",
    "launchYear": "2020",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "Copywriting",
      "Emails",
      "Marketing",
      "Automatización",
      "Ventas"
    ],
    "useCases": [
      "Marketing",
      "Empresas",
      "SEO",
      "Ventas"
    ],
    "bestFor": [
      "empresas",
      "marketers",
      "copywriters",
      "startups"
    ],
    "similarTech": [
      "Jasper AI",
      "Writesonic",
      "ChatGPT"
    ],
    "relatedTools": [
      "jasper-ai",
      "chatgpt"
    ],
    "seoTitle": "Copy.ai: análisis, precio y opiniones (2026)",
    "seoDescription": "Analizamos Copy.ai, una plataforma para generar contenido y automatizar tareas mediante inteligencia artificial.",
    "keywords": [
      "copy ai",
      "copy.ai",
      "copywriting",
      "marketing ai"
    ]
  },
  {
    "id": "writesonic",
    "slug": "writesonic",
    "name": "Writesonic",
    "tagline": "Crea artículos, anuncios y contenido SEO con inteligencia artificial",
    "category": "Escritura",
    "description": "La web actual de Writesonic se presenta como una plataforma de visibilidad en buscadores con IA (GEO y AEO): mide cómo aparecen una marca y sus competidores en las respuestas de la IA y propone acciones.",
    "pricing": "Freemium",
    "website": "https://writesonic.com",
    "logo": "WS",
    "company": "Writesonic",
    "launchYear": "2021",
    "platforms": "Web",
    "api": "Sí",
    "freePlan": "Sí",
    "features": [
      "SEO",
      "Artículos",
      "Blogs",
      "Copywriting",
      "Chat IA"
    ],
    "useCases": [
      "SEO",
      "Marketing",
      "Empresas",
      "Blogs"
    ],
    "bestFor": [
      "bloggers",
      "marketers",
      "empresas",
      "seo"
    ],
    "similarTech": [
      "Jasper AI",
      "Copy.ai",
      "ChatGPT"
    ],
    "relatedTools": [
      "jasper-ai",
      "copy-ai",
      "chatgpt"
    ],
    "seoTitle": "Writesonic: análisis, precio y opiniones (2026)",
    "seoDescription": "Descubre Writesonic, una plataforma para generar contenido SEO mediante inteligencia artificial.",
    "keywords": [
      "writesonic",
      "seo ai",
      "escribir con ia",
      "copywriting"
    ]
  },
  {
    "id": "github-copilot",
    "slug": "github-copilot",
    "name": "GitHub Copilot",
    "tagline": "Asistente de programación de GitHub para el editor y el flujo de pull requests",
    "category": "Programación",
    "description": "GitHub Copilot ofrece chat, agentes, autocompletado, revisión de código y un agente en la nube que propone pull requests. Tiene plan gratuito, planes individuales y planes para equipos y empresas.",
    "pricing": "Freemium",
    "website": "https://github.com/features/copilot",
    "logo": "GH",
    "useCases": [
      "Autocompletar código y pruebas",
      "Explicar y refactorizar fragmentos",
      "Delegar tareas a un agente que abre pull requests",
      "Revisar cambios antes de la revisión humana"
    ],
    "similarTech": [
      "Cursor",
      "Windsurf",
      "Cline",
      "Continue"
    ],
    "relatedTools": [
      "cursor",
      "windsurf",
      "cline",
      "continue"
    ],
    "features": [
      "Chat y agentes",
      "Autocompletado y sugerencias de edición",
      "Revisión de código",
      "Agente en la nube",
      "CLI y aplicación de escritorio"
    ],
    "bestFor": [
      "programar",
      "programadores",
      "desarrolladores",
      "estudiantes"
    ],
    "company": "GitHub (Microsoft)",
    "platforms": "VS Code, Visual Studio, JetBrains, Xcode, Vim, Neovim, Zed, Eclipse, CLI y web",
    "api": "No consta",
    "freePlan": "Sí"
  }
];
