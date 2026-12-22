// Fichas de decisión. Todo procede de páginas oficiales leídas el 3 de diciembre de 2026.
// Análisis documental: AIAtlas no ha probado estas herramientas con una cuenta propia.
// «No consta» significa que la página leída no lo indica, no que no exista.
/** supplied: URL oficial aportada por el titular del sitio que AIAtlas no pudo leer (el sitio rechazó la lectura). */
export type ProfileSource = { title: string; href: string; supplied?: true };
export type ProfilePlan = { name: string; usd?: number; eur?: number; period?: string; note?: string };
export type ProfileSpecific = { label: string; value: string };
export type ToolProfile = {
  slug: string;
  kind?: string;
  specifics?: ProfileSpecific[];
  checked: string;
  /** Corrección parcial posterior (fecha y qué se revisó), sin implicar que se releyó todo el perfil. */
  corrected?: { date: string; scope: string };
  /** Datos tomados de fuentes aportadas y no leídas. all: ningún dato de la ficha se ha podido comprobar. */
  supplied?: { date: string; note: string; all?: true };
  /** Intento de revalidar los precios que no pudo confirmarlos: se avisa y se conserva la fecha de lectura original. */
  notRechecked?: { date: string; reason: string };
  does: string;
  forWho: string[];
  notFor: string[];
  useCases: string[];
  plans: ProfilePlan[];
  priceNote: string;
  free: string[];
  paid: string[];
  spanish: string;
  platforms: string;
  privacy: string[];
  commercial: string[];
  strengths: string[];
  limits: string[];
  alternatives: { slug: string; why: string }[];
  verdict: string;
  pending: string[];
  sources: ProfileSource[];
};

const checked = "2026-12-03";
const s = (title: string, href: string): ProfileSource => ({ title, href });

const baseProfiles: Record<string, ToolProfile> = {
  "github-copilot": {
    slug: "github-copilot", checked,
    does: "Asistente de programación de GitHub. Ofrece chat, agentes, autocompletado y sugerencias de la siguiente edición dentro del editor, revisión de código, un agente en la nube que abre pull requests, línea de comandos y aplicación de escritorio.",
    forWho: ["Desarrolladores individuales que ya trabajan con GitHub o con editores como VS Code, JetBrains o Xcode", "Equipos que necesitan administración central, políticas y, en Business y Enterprise, indemnización de propiedad intelectual", "Estudiantes, docentes y mantenedores de código abierto verificados, que acceden gratis"],
    notFor: ["Quien necesite trabajar sin conexión a Internet: Business y Enterprise requieren conexión activa", "Quien use GitHub Enterprise Server: no está disponible", "Quien espere sustituir a un desarrollador: GitHub lo presenta como apoyo, no como reemplazo"],
    useCases: ["Autocompletar funciones y pruebas mientras escribes", "Pedir al chat que explique o refactorice un fragmento", "Delegar una tarea a un agente en la nube que propone un pull request", "Revisar los cambios de un pull request antes de pedir revisión humana"],
    plans: [
      { name: "Free", usd: 0 },
      { name: "Student", usd: 0, note: "Estudiantes verificados; se revalida cada mes" },
      { name: "Pro", usd: 10, period: "por usuario y mes" },
      { name: "Pro+", usd: 39, period: "por usuario y mes" },
      { name: "Max", usd: 100, period: "al mes" },
      { name: "Business", usd: 19, period: "por puesto y mes" },
      { name: "Enterprise", usd: 39, period: "por puesto y mes" },
    ],
    priceNote: "Importes en dólares estadounidenses. Las páginas leídas no indican impuestos ni precio en euros.",
    free: ["2.000 completados al mes", "Uso limitado de chat y de agente, sin cifra publicada", "La documentación indica solo selección automática de modelos; la web comercial habla de modelos «de nivel de entrada». Las dos páginas no coinciden del todo", "No hace falta tarjeta de crédito"],
    paid: ["Pro: 1.500 créditos de IA al mes (1.000 base y 500 flexibles), completados y sugerencias de edición sin límite", "Pro+: 7.000 créditos al mes", "Max: 20.000 créditos al mes", "Business: 1.900 créditos por usuario y mes; Enterprise: 3.900", "Un crédito vale 0,01 USD. Los créditos base no se acumulan y se reinician el día 1 de cada mes a las 00:00 UTC", "Al agotarlos en un plan individual se puede subir de plan, pagar uso adicional con presupuesto o esperar al siguiente ciclo"],
    spanish: "No consta soporte oficial. GitHub avisa de que Copilot funcionará probablemente peor con instrucciones que no estén en inglés o con errores gramaticales.",
    platforms: "VS Code, Visual Studio, JetBrains, Xcode, Vim, Neovim, Zed y Eclipse; también CLI, github.com, GitHub Mobile, aplicación de escritorio, Slack y Teams. No está en GitHub Enterprise Server.",
    privacy: ["Planes individuales (Free, Pro, Pro+, Max): GitHub puede usar prompts, sugerencias y fragmentos de la sesión para entrenar modelos; se puede desactivar en los ajustes de Copilot", "Business y Enterprise: GitHub indica que no usa esos datos para entrenar", "En Business y Enterprise las entradas y salidas no se retienen por defecto; los datos de uso se guardan dos años", "Cifrado TLS en tránsito y cifrado en reposo; GitHub declara cumplimiento del RGPD mediante acuerdo de protección de datos"],
    commercial: ["GitHub dice que no reclama la propiedad de las salidas", "Business y Enterprise incluyen indemnización de propiedad intelectual con condiciones (filtro de duplicados activado)", "Free, Pro, Pro+ y Max: la tabla oficial marca la indemnización como no incluida"],
    strengths: ["Integración con muchos editores y con el flujo de GitHub", "Plan gratuito sin tarjeta y acceso gratuito para estudiantes, docentes y mantenedores", "Opción de desactivar el entrenamiento en planes individuales", "Indemnización documentada en los planes de empresa"],
    limits: ["Los créditos de IA se agotan según el modelo que uses y no se acumulan", "Sin soporte oficial de español", "Precios solo en dólares y sin impuestos en las páginas leídas", "El plan gratuito tiene cuota de chat y agente sin cifra pública"],
    alternatives: [{ slug: "cursor", why: "Editor propio con agentes; sus precios no se pudieron verificar (ver su ficha)" }, { slug: "windsurf", why: "Editor con IA, hoy Devin Desktop, con plan gratuito" }, { slug: "cline", why: "Agente de código abierto que se integra en el editor" }, { slug: "continue", why: "Asistente de código abierto para VS Code y JetBrains" }],
    verdict: "Si ya vives en GitHub y buscas un asistente que funcione dentro de tu editor, el plan Free permite probarlo sin tarjeta y Pro (10 USD) es el siguiente paso. Si eres estudiante o docente, solicita el acceso gratuito antes de pagar. Para uso profesional con código de clientes, compara Business: es el único nivel donde GitHub documenta que no entrena con tus datos y ofrece indemnización.",
    pending: ["No se leyeron los términos de servicio de GitHub", "La nomenclatura de «solicitudes premium» del modelo anterior no aparece ya en la documentación actual", "No consta el impuesto aplicado en España"],
    sources: [s("GitHub Copilot · Funciones", "https://github.com/features/copilot"), s("GitHub Copilot · Planes", "https://github.com/features/copilot/plans"), s("Documentación · Planes", "https://docs.github.com/en/copilot/get-started/plans"), s("Documentación · Facturación individual", "https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing"), s("Centro de confianza · Preguntas frecuentes", "https://copilot.github.trust.page/faq"), s("Acceso para estudiantes", "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students"), s("Acceso para docentes y mantenedores", "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-teachers-and-os-maintainers")],
  },

  suno: {
    slug: "suno", checked, corrected: { date: "2026-12-21", scope: "precios, descargas y derechos comerciales revalidados en la página de precios, en las condiciones (revisión del 10 de agosto de 2026, vigentes desde el 3 de septiembre de 2026) y en la ayuda" },
    does: "Genera canciones a partir de una descripción o de una letra. Según sus páginas oficiales incluye Suno Studio (planes Premier y Platinum), separación de pistas, remezclas, voces y modelos personalizados.",
    forWho: ["Creadores que necesitan música de fondo propia para vídeos o podcasts y tienen un plan de pago con derechos comerciales", "Aficionados que quieren experimentar con canciones sin publicarlas"],
    notFor: ["Quien quiera monetizar canciones creadas en el plan gratuito: Suno las limita a uso personal y no comercial", "Quien quiera evitar que su contenido se use para mejorar modelos: la política indica ese uso y no describe una opción de exclusión", "Quien necesite control detallado de mezcla: Suno genera piezas, no sustituye a una estación de audio digital"],
    useCases: ["Música instrumental para un vídeo propio", "Maquetas de canciones a partir de una letra", "Separar pistas de una canción generada para editarlas"],
    plans: [
      { name: "Free", usd: 0 },
      { name: "Pro", usd: 10, period: "al mes (8 USD al mes con pago anual de 96 USD)" },
      { name: "Premier", usd: 30, period: "al mes (24 USD al mes con pago anual de 288 USD)" },
      { name: "Platinum", usd: 120, period: "al mes (100 USD al mes con pago anual de 1.200 USD)" },
    ],
    priceNote: "La página muestra «$» sin código de moneda; se trata como dólares. Indica que los impuestos se calculan al pagar y que los planes de pago se renuevan solos.",
    free: ["50 créditos de canción al día", "Sin descargas mensuales; la ayuda menciona hasta 7 descargas de prueba en total, solo para uso personal", "Subida de audio de hasta 8 minutos", "Cola compartida de 4 canciones", "Uso comercial no incluido"],
    paid: ["Pro: 2.500 créditos al mes, 20 descargas al mes, cola prioritaria de 10", "Premier: 10.000 créditos, 60 descargas, subida de hasta 30 minutos", "Platinum: 15.000 créditos de canción y 20.000 de visuales, 120 descargas", "Los créditos de suscripción no se acumulan entre días ni meses; los créditos comprados no caducan pero exigen suscripción activa"],
    spanish: "No consta. La ayuda y la política de privacidad están en inglés.",
    platforms: "Web. Sus páginas enlazan aplicaciones para iOS y Android y mencionan Discord, además de MCP y Bridge en versión beta.",
    privacy: ["Suno dice que no vende tu información", "Declara usar datos para entrenar y mejorar los modelos que alimentan el servicio; no consta una opción de exclusión", "Conservas la titularidad de lo que envías, pero concedes una licencia amplia, mundial y sublicenciable", "La información biométrica de voces se conserva como máximo tres años", "Política actualizada el 23 de junio de 2026"],
    commercial: ["Plan Free: solo uso personal y no comercial; las canciones no pueden monetizarse", "Planes de pago: uso comercial solo con una descarga permitida por tu plan; según la ayuda, lo creado en el plan gratuito sigue sin uso comercial. Comprueba el plan con el que creaste la canción y la descarga", "Suscribirte después no concede licencia comercial retroactiva sobre lo creado en el plan gratuito", "Según las condiciones, los derechos comerciales de una descarga permitida se mantienen al cancelar o bajar de plan; las nuevas descargas pasan a los límites gratuitos", "Las remezclas de canciones de otros usuarios solo admiten uso personal y no comercial", "La licencia comercial no es derecho de autor: Suno cede sus derechos sobre lo generado en Pro y Premier, pero no garantiza que exista copyright", "Las condiciones vigentes son las de 3 de septiembre de 2026"],
    strengths: ["Plan gratuito con créditos diarios para probar", "Derechos comerciales claros por plan en su página de precios", "Precio anual con descuento publicado"],
    limits: ["Descargas limitadas por mes incluso en planes de pago", "El plan gratuito no sirve para publicar", "Sin opción de exclusión del entrenamiento documentada", "Prohibido crear un modelo de la voz de otra persona o presentar una canción como si fuera de otro artista", "Sin español documentado"],
    alternatives: [{ slug: "udio", why: "Otro generador de música; desde febrero de 2026 tiene desactivada la descarga de audio, así que solo sirve para crear y compartir dentro de udio.com" }],
    verdict: "Prueba el plan gratuito solo para valorar si el resultado te sirve. Si vas a publicar la música, necesitas crear las canciones con un plan de pago y descargarlas dentro de las descargas permitidas. Antes de subir voces o material propio, lee la política de privacidad: Suno declara usar datos para entrenar y no documenta cómo excluirte.",
    pending: ["Las condiciones completas superan lo que se pudo leer: se leyó una parte y el resto solo como resumen", "No consta la moneda exacta ni el impuesto aplicado en España"],
    sources: [s("Suno · Planes", "https://suno.com/pricing"), s("Suno · Condiciones", "https://suno.com/terms"), s("Suno · Privacidad", "https://suno.com/privacy"), s("Suno · Centro de ayuda", "https://help.suno.com"), s("Suno · Derechos con una suscripción de pago", "https://help.suno.com/en/articles/9601665"), s("Suno · Derechos de canciones del plan gratuito tras suscribirse", "https://help.suno.com/en/articles/2425729"), s("Suno · Cómo funcionan las descargas", "https://help.suno.com/en/articles/13876865"), s("Suno · Descargas incluidas en cada suscripción", "https://help.suno.com/en/articles/13926209"), s("Suno · Cambios en descargas y condiciones (FAQ)", "https://help.suno.com/en/articles/13614785")],
  },

  windsurf: {
    slug: "windsurf", checked,
    does: "Editor de código con IA. Desde el 2 de junio de 2026 se llama Devin Desktop y lo publica Cognition. Incluye un Agent Command Center y Devin Local, el agente local que sucede a Cascade. Antes se llamó Codeium: codeium.com redirige de forma permanente a windsurf.com, y este a la página de Devin Desktop.",
    forWho: ["Programadores que quieren un editor con agentes locales y en la nube", "Equipos pequeños: el plan Teams es una tarifa fija para hasta 100 miembros"],
    notFor: ["Quien necesite cifras concretas de cuota gratuita antes de decidir: la documentación no las publica", "Quien use JetBrains y espere soporte activo: el plugin está en modo de mantenimiento"],
    useCases: ["Pedir a un agente cambios en varios archivos y revisar las diferencias", "Autocompletado con Tab y ediciones en línea", "Trabajar con reglas de proyecto en .devin/rules (se siguen leyendo .windsurfrules)"],
    plans: [
      { name: "Free", usd: 0 },
      { name: "Pro", usd: 20, period: "al mes" },
      { name: "Max", usd: 200, period: "al mes" },
      { name: "Teams", usd: 80, period: "al mes, tarifa fija hasta 100 miembros" },
    ],
    priceNote: "Importes en dólares sin impuestos explícitos: las páginas no indican moneda ni tratamiento fiscal. Los usuarios antiguos conservan 15 USD (Pro) y 30 USD por puesto (Teams). No hay prueba gratuita de los planes de pago.",
    free: ["Cuota ligera para agentes, con reinicio diario o semanal", "Disponibilidad limitada de modelos", "Ediciones en línea y completados con Tab ilimitados", "La documentación no publica cifras de tokens"],
    paid: ["Pro: cuota diaria y semanal mayor", "Max: cuota semanal", "El uso extra se factura al precio de lista de la API del modelo", "Teams: créditos prepagados compartidos"],
    spanish: "No consta.",
    platforms: "macOS (Apple Silicon e Intel; no admite 10.15), Windows 10 de 64 bits (x64 y arm64) y Linux (glibc 2.28 o superior). Plugins para JetBrains, VS Code, Eclipse, Visual Studio y Neovim, con el de JetBrains en mantenimiento.",
    privacy: ["La política general de Cognition indica que puede usar contenido de usuario para entrenar modelos según los términos aplicables", "No se encontró una política específica de retención ni de entrenamiento para Devin Desktop en las páginas leídas", "El centro de confianza redirige a trust.cognition.ai y no se leyó"],
    commercial: ["No consta una cláusula específica de uso comercial en las páginas leídas"],
    strengths: ["Plan gratuito con ediciones y Tab ilimitados", "Tarifa fija para equipos", "Documentación clara del cambio de nombre y de compatibilidad"],
    limits: ["Cuotas sin cifras públicas", "Cambios de marca y de agente recientes (Cascade se retira)", "Sin español documentado"],
    alternatives: [{ slug: "github-copilot", why: "Más integrado con GitHub y con más editores; precios y créditos publicados" }, { slug: "cursor", why: "Otro editor con agentes; precios no verificables hoy" }, { slug: "cline", why: "Agente de código abierto" }],
    verdict: "Si lo vas a evaluar, parte del plan gratuito y mide tú la cuota con tu uso real, porque no hay cifras públicas. Para equipos, 80 USD fijos al mes pueden compensar frente a tarifas por puesto, pero confirma antes cómo trata el código la política de Cognition.",
    pending: ["Estado de la extensión Codeium para VS Code y su fecha de fin de soporte", "Fecha y detalles de la adquisición por Cognition: no constan en las páginas leídas", "Retención de código y entrenamiento específicos del editor", "Moneda e impuestos"],
    sources: [s("Anuncio del cambio de nombre", "https://devin.ai/blog/windsurf-is-now-devin-desktop"), s("Preguntas frecuentes de Devin Desktop", "https://docs.devin.ai/desktop/devin-desktop-faq"), s("Precios", "https://devin.ai/pricing"), s("Descarga y requisitos", "https://devin.ai/download"), s("Cuotas", "https://docs.devin.ai/desktop/accounts/quota.md"), s("Política de privacidad de Cognition", "https://cognition.com/legal/privacy-policy")],
  },

  perplexity: {
    slug: "perplexity", checked, notRechecked: { date: "2026-12-21", reason: "la página de precios no mostró importes" },
    does: "Plataforma de búsqueda e investigación con IA. Sus términos la describen como una plataforma para buscar, investigar y ejecutar tareas dirigidas por el usuario; las respuestas incluyen citas en línea. Puede realizar acciones, como enviar formularios o hacer compras, que exigen revisión humana.",
    forWho: ["Estudiantes e investigadores que quieren respuestas con fuentes citadas para contrastar", "Profesionales que hacen búsquedas exploratorias antes de leer las fuentes originales"],
    notFor: ["Menores de 18 años: los términos exigen esa edad", "Quien busque asesoramiento médico, legal o financiero: los términos dicen que no se debe confiar en las respuestas como consejo profesional", "Quien quiera entrenar modelos propios con las respuestas: está prohibido"],
    useCases: ["Preguntas con respuesta documentada y enlaces para comprobarla", "Primera lectura de un tema nuevo antes de acudir a las fuentes", "Estudio con el plan Education Pro, con descuento para estudiantes y docentes verificados"],
    plans: [
      { name: "Free", usd: 0 },
      { name: "Pro", usd: 17, period: "al mes con facturación anual; no consta precio mensual" },
      { name: "Max", usd: 167, period: "al mes con facturación anual; no consta precio mensual" },
    ],
    priceNote: "Importes en dólares. Los términos indican que las referencias monetarias son en dólares y que pagas «las tarifas e impuestos aplicables». La página de precios no muestra versión en euros.",
    free: ["Uso semanal limitado, sin cifra publicada", "Búsqueda con respuestas y citas"],
    paid: ["Pro: «sube todos los límites», 4.000 créditos adicionales y más acceso a Computer", "Max: 35.000 créditos adicionales y 10.000 mensuales, más límites en Deep Research, generación de recursos y subida de archivos", "La página no permite asignar con certeza a qué plan corresponde cada multiplicador de la tabla comparativa"],
    spanish: "No consta. La ayuda dice que hay 11 idiomas disponibles pero no cuáles.",
    platforms: "Web, aplicación móvil (iOS y Android, con facturación propia en cada tienda), aplicación de escritorio y el navegador Comet. No se leyeron los detalles por sistema operativo.",
    privacy: ["La política indica usar datos para mejorar o crear servicios y productos, incluidos sus modelos de IA", "No se pudo confirmar cómo desactivarlo: la ayuda tiene artículos sobre exclusión y entrenamiento de terceros que no se leyeron", "Conservación «solo el tiempo necesario», sin plazo concreto", "Modo incógnito: no guarda la actividad de búsqueda entre sesiones", "Puedes exportar tus datos y borrar la cuenta desde los ajustes", "Política actualizada el 23 de octubre de 2026"],
    commercial: ["Perplexity dice no reclamar la propiedad de tu contenido, pero concede una licencia amplia sobre lo que envías", "Los términos exigen comprobar la exactitud del resultado con revisión humana antes de usarlo o compartirlo", "No se pudo confirmar una cláusula explícita de uso comercial en el texto leído", "Existe una versión de los términos con fecha efectiva de 1 de enero de 2027: conviene releerlos antes de esa fecha"],
    strengths: ["Citas en línea en las respuestas", "Plan gratuito para probar", "Descuento educativo (Education Pro)"],
    limits: ["Límites del plan gratuito sin cifra", "Precio mensual de Pro y Max no consta; solo con pago anual", "Español no documentado"],
    alternatives: [{ slug: "chatgpt", why: "Asistente general con búsqueda; planes y límites en su ficha" }, { slug: "gemini", why: "Asistente de Google con plan gratuito y precios en euros publicados" }, { slug: "notebooklm", why: "Para trabajar sobre tus propias fuentes en lugar de la web abierta" }],
    verdict: "Útil si tu primer paso es localizar fuentes que luego vas a leer tú. No la uses como cita final: abre los enlaces. El plan gratuito basta para probarlo; antes de pagar, fíjate en que los precios publicados son con facturación anual y en dólares.",
    pending: ["Precio en euros e impuestos", "Cómo desactivar el uso de tus datos para entrenar", "Cifras de los límites gratuitos", "Cláusula comercial explícita"],
    sources: [s("Perplexity · Precios", "https://www.perplexity.ai/hub/pricing"), s("Perplexity · Términos de servicio", "https://www.perplexity.ai/hub/legal/terms-of-service"), s("Perplexity · Aviso de privacidad", "https://www.perplexity.ai/hub/legal/privacy-policy"), s("Perplexity · Centro de ayuda", "https://www.perplexity.ai/help-center")],
  },

  deepseek: {
    slug: "deepseek", checked,
    does: "DeepSeek ofrece una aplicación y un chat web, un cliente de escritorio para tareas largas con acceso a archivos locales («Harness») y una API de modelos de lenguaje. Las páginas leídas mencionan DeepSeek V4.1 Flash y V4 Pro.",
    forWho: ["Desarrolladores que integran modelos por API y comparan coste por millón de tokens", "Usuarios que quieren probar el chat en la web o en el móvil"],
    notFor: ["Quien necesite conocer antes de usarlo dónde se almacenan los datos y cómo se tratan: AIAtlas no pudo leer la política de privacidad", "Quien necesite un precio del chat cerrado: las páginas leídas no lo indican"],
    useCases: ["Integrar un modelo en una aplicación con la API", "Tareas largas con acceso a archivos locales mediante el cliente de escritorio", "Usar el endpoint compatible con el formato de Anthropic en herramientas de agentes"],
    plans: [
      { name: "API · deepseek-flash, salida", usd: 0.6, period: "por millón de tokens fuera de pico (1,2 USD en pico)" },
      { name: "API · deepseek-flash, entrada sin caché", usd: 0.15, period: "por millón de tokens fuera de pico (0,3 USD en pico)" },
      { name: "API · deepseek-v4-pro, salida", usd: 1.98, period: "por millón de tokens fuera de pico (3,96 USD en pico)" },
      { name: "API · deepseek-v4-pro, entrada sin caché", usd: 0.66, period: "por millón de tokens fuera de pico (1,32 USD en pico)" },
    ],
    priceNote: "Tarifas de API con «$» sin código de moneda. Hora de pico: 01:00–04:00 y 06:00–10:00 UTC de lunes a viernes, salvo festivos chinos. El resto de horas es fuera de pico, a la mitad de precio. Las llamadas de búsqueda y lectura de URL del lado servidor se facturan como tokens del modelo desde el 18 de noviembre de 2026. Las entradas con acierto de caché cuestan una fracción (por ejemplo, 0,003 USD fuera de pico para deepseek-flash).",
    free: ["No consta si el chat es gratuito ni sus límites: chat.deepseek.com respondió con error de acceso al leerlo"],
    paid: ["Concurrencia máxima de la API: 2.500 (deepseek-flash) y 500 (deepseek-v4-pro)", "No consta cuota gratuita de API"],
    spanish: "No consta. Las páginas oficiales leídas ofrecen chino e inglés.",
    platforms: "Web (chat.deepseek.com), iOS por App Store, Android mediante APK descargable desde su web (sin enlace a Google Play en la página leída), y cliente de escritorio para macOS (Apple Silicon, macOS 13 o superior) y Windows x64.",
    privacy: ["No se pudo leer la política de privacidad: no consta dónde se almacenan los datos, cuáles se recogen, si se usan para entrenar ni durante cuánto tiempo", "La página de transparencia enlaza una divulgación del algoritmo que no se leyó", "La empresa que figura en el pie es «杭州深度求索人工智能基础技术研究有限公司»"],
    commercial: ["No consta la licencia de los modelos ni las condiciones de uso comercial en las páginas oficiales leídas"],
    strengths: ["Tarifas de API publicadas con distinción de caché y de franja horaria", "Endpoint compatible con herramientas de agentes", "Documentación de precios con fecha de un cambio reciente"],
    limits: ["Sin información legible sobre privacidad y retención", "Sin español documentado", "Precio, límites y funciones del chat sin verificar"],
    alternatives: [{ slug: "mistral-ai", why: "Proveedor europeo con Le Chat y API; nivel gratuito" }, { slug: "chatgpt", why: "Asistente con planes y límites documentados" }, { slug: "claude", why: "Asistente con plan gratuito y de pago documentados" }],
    verdict: "Para API, las tarifas están publicadas y permiten estimar costes con la calculadora de tokens. Para usar el chat con datos personales o de trabajo, no hay hoy información legible sobre privacidad: léela tú en la web oficial antes de subir nada sensible.",
    pending: ["Política de privacidad y ubicación de los datos", "Coste y límites del chat", "Licencia de los modelos y uso comercial", "Moneda exacta de las tarifas"],
    sources: [s("DeepSeek · Página principal", "https://www.deepseek.com/"), s("DeepSeek · Descargas", "https://www.deepseek.com/download/"), s("DeepSeek · Transparencia", "https://www.deepseek.com/transparency/"), s("DeepSeek · Precios de la API", "https://api-docs.deepseek.com/quick_start/pricing")],
  },

  cursor: {
    slug: "cursor", checked,
    does: "Editor de código con agentes y herramientas de IA, de Anysphere. Sus páginas oficiales mencionan agentes en la nube, CLI, revisión de pull requests, automatizaciones y aplicación móvil.",
    forWho: ["Desarrolladores y equipos que quieren un editor con agentes", "Empresas que necesitan SSO, SCIM y registros de auditoría, según su página de seguridad"],
    notFor: ["Menores de 18 años, según las condiciones", "Quien procese datos regulados por HIPAA, PCI DSS u otras normas sectoriales: las condiciones lo excluyen", "Quien necesite decidir hoy por precio: la página de precios redirige a otro dominio y no se pudo verificar"],
    useCases: ["Planificar y aplicar cambios en varios archivos con un agente", "Revisar pull requests con BugBot", "Ejecutar agentes en la nube en paralelo"],
    plans: [],
    priceNote: "AIAtlas no pudo verificar los planes: cursor.com/pricing, cursor.com/docs y la ayuda de privacidad redirigen a grok.com y docs.grok.com. Todas las páginas leídas muestran el aviso «Cursor is now Grok Build». Las condiciones indican que todos los cobros son en dólares y que los impuestos corren por cuenta del usuario.",
    free: ["No consta en las páginas leídas"],
    paid: ["No consta en las páginas leídas"],
    spanish: "El selector de idioma incluye español, pero las páginas se mostraron en inglés. No consta el idioma de la aplicación ni del soporte.",
    platforms: "No consta en las páginas leídas.",
    privacy: ["El modo privacidad está disponible para cualquier usuario, gratuito o de pago, y se hereda en equipos", "Con modo privacidad activado, Cursor dice no usar los datos del cliente para entrenar y mantiene acuerdos de retención cero con sus proveedores de modelos", "Con modo privacidad desactivado puede usar y almacenar datos de código, prompts y acciones del editor para mejorar sus funciones y entrenar modelos", "Políticas actualizadas: seguridad el 25 de agosto, condiciones y uso de datos el 3 de septiembre y privacidad el 6 de noviembre de 2026"],
    commercial: ["Anysphere cede al usuario sus derechos sobre las sugerencias, si los tuviera, y el usuario conserva los suyos sobre sus entradas", "Las sugerencias pueden coincidir con las de otros clientes y el usuario asume el riesgo de evaluarlas", "No se puede usar el servicio para entrenar un modelo competidor"],
    strengths: ["Modo privacidad accesible incluso sin pagar", "Documentación clara de retención y entrenamiento", "Cesión de derechos sobre las sugerencias"],
    limits: ["Marca y producto en transición según su propio sitio", "Precios y límites no verificables desde cursor.com", "Cobros en dólares, impuestos aparte"],
    alternatives: [{ slug: "github-copilot", why: "Precios, créditos y condiciones publicados con detalle" }, { slug: "windsurf", why: "Editor con plan gratuito y precios publicados" }, { slug: "cline", why: "Agente de código abierto" }],
    verdict: "Antes de contratar, comprueba en su web actual cuánto cuesta y bajo qué nombre se vende, porque hoy los precios dependen de otro dominio. Activa el modo privacidad si trabajas con código ajeno.",
    pending: ["Planes, precios y límites", "Plataformas compatibles", "Documentación del modo privacidad (redirige a docs.grok.com)", "Relación entre Cursor y Grok Build: el banner la indica pero no se leyó su explicación"],
    sources: [s("Cursor · Condiciones de servicio", "https://cursor.com/terms-of-service"), s("Cursor · Seguridad", "https://cursor.com/security"), s("Cursor · Uso de datos", "https://cursor.com/data-use"), s("Cursor · Privacidad", "https://cursor.com/privacy")],
  },

  claude: {
    slug: "claude", checked,
    does: "Claude es el asistente de IA de Anthropic. Se usa como chat en web, escritorio y móvil, y los planes de pago incluyen Claude Code, su herramienta de programación. El uso de todas las superficies (claude.ai, Claude Code y Claude Desktop) cuenta contra el mismo límite.",
    forWho: ["Quien trabaja con documentos largos: los planes de pago admiten ventanas de hasta 1 millón de tokens, según el modelo", "Programadores que quieran Claude Code incluido en el plan de pago", "Equipos de 2 a 150 personas, con los planes Team"],
    notFor: ["Menores de 18 años: Anthropic exige esa edad", "Quien necesite API: el plan Pro no incluye uso de la API de Claude Console", "Quien necesite una lista oficial de idiomas: la ayuda dice que rinde bien en muchos idiomas comunes, sin enumerar el español"],
    useCases: ["Resumir y contrastar documentos extensos", "Redactar y revisar textos largos", "Programar con Claude Code desde un plan de pago"],
    plans: [
      { name: "Free", usd: 0 },
      { name: "Pro", usd: 20, period: "al mes pagando mes a mes; 17 USD al mes con suscripción anual (200 USD por adelantado)" },
      { name: "Max", usd: 100, period: "al mes" },
      { name: "Ultra", usd: 200, period: "al mes, solo mensual (antes Max 20x)" },
    ],
    priceNote: "La página de precios muestra «$» y avisa de que los importes no incluyen impuestos. La ayuda añade que el precio puede mostrarse en moneda local donde esté disponible y que la variación por región incluye o no el impuesto: no se pudo ver un precio en euros para España. Anthropic no ofrece descuentos habituales en planes individuales.",
    free: ["Límite por sesión que se reinicia cada 5 horas y límite semanal, ambos «limitados» sin cifra", "Opus no está incluido", "Sin Claude Code ni créditos de uso"],
    paid: ["Pro: más uso que Free, con límite cada 5 horas y semanal sobre todos los modelos", "Max: 5 veces el uso de Pro cada 5 horas y cada semana", "Ultra: sin límite de 5 horas en cuentas verificadas y 10 veces el uso semanal de Pro", "Ventana de contexto de hasta 1 millón de tokens en los modelos más recientes de los planes de pago (otros, 500.000 o 200.000)", "Créditos de uso disponibles en Pro, Max y Ultra", "Anthropic puede ajustar los límites y no garantiza servicio ininterrumpido"],
    spanish: "No consta una lista oficial. La documentación indica que Claude está muy entrenado en inglés y rinde bien en muchos otros idiomas comunes; hay un artículo sobre usarlo en tu idioma que no se leyó.",
    platforms: "Web (claude.ai), escritorio para Mac y Windows, iOS y Android. Hace falta residir en un país admitido.",
    privacy: ["La tabla de precios marca el entrenamiento con tus conversaciones como «Opt-out» en Free, Pro, Max y Ultra, es decir, activo salvo que lo desactives", "En Team y Enterprise el entrenamiento es «ninguno por defecto»", "No se leyeron los artículos que explican cómo desactivarlo ni los plazos de retención"],
    commercial: ["No se leyeron los términos de consumo ni los comerciales, así que no consta la propiedad de las salidas ni el uso comercial"],
    strengths: ["Ventana de contexto amplia en planes de pago", "Claude Code incluido desde el plan Pro", "Precio anual con descuento publicado"],
    limits: ["Límites de uso sin cifras absolutas", "Sin precio en euros verificable", "Límite compartido entre chat, Claude Code y escritorio", "El entrenamiento está activo por defecto en los planes individuales"],
    alternatives: [{ slug: "chatgpt", why: "Plan gratuito con mensajes de texto sin límite fijo declarado y facturación solo mensual" }, { slug: "gemini", why: "Precios en euros para España y ventana de 1 millón de tokens en Pro" }, { slug: "mistral-ai", why: "Opción europea con nivel gratuito" }],
    verdict: "Si trabajas con documentos largos o quieres Claude Code, Pro es el punto de partida; la suscripción anual baja el precio a 17 USD al mes. Antes de pagar, comprueba en tu cuenta el importe en moneda local y revisa el ajuste de entrenamiento si manejas información de terceros.",
    pending: ["Cómo desactivar el entrenamiento y los plazos de retención", "Propiedad de las salidas y uso comercial (términos no leídos)", "Precio en euros e impuestos aplicados en España", "Soporte oficial del español"],
    sources: [s("Claude · Precios", "https://claude.com/pricing"), s("Ayuda · Qué es el plan Pro", "https://support.claude.com/en/articles/8325606-what-is-the-pro-plan"), s("Ayuda · Límites de uso y de longitud", "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"), s("Ayuda · Primeros pasos con Claude", "https://support.claude.com/en/articles/8114491-getting-started-with-claude"), s("Ayuda · Plan Ultra", "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan")],
  },
};

import { audioProfiles } from "./profiles/audio.ts";
import { videoProfiles } from "./profiles/video.ts";
import { imageProfiles } from "./profiles/image.ts";
import { codingProfiles } from "./profiles/coding.ts";
import { localProfiles } from "./profiles/local.ts";
import { apiProfiles } from "./profiles/api.ts";
import { assistantProfiles } from "./profiles/assistants.ts";
import { workProfiles } from "./profiles/work.ts";

export const toolProfiles: Record<string, ToolProfile> = {
  ...baseProfiles, ...audioProfiles, ...videoProfiles, ...imageProfiles, ...codingProfiles,
  ...localProfiles, ...apiProfiles, ...assistantProfiles, ...workProfiles,
};
