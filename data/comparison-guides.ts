// Comparativas por decisión. Cada fila procede de páginas oficiales leídas el 3 de diciembre de 2026 (Suno vs Udio: 21 de diciembre); los precios de las dos guías con «updated» se revalidaron el 21 de diciembre.
// No hay ganador absoluto: se indica qué conviene según el perfil y qué datos no se pudieron verificar.
import { fx, usdToEur } from "./fx.ts";

// Equivalente orientativo en euros con el tipo del BCE de data/fx.ts, para que no se desfase al actualizarlo.
const approxEur = (usd: number) => usdToEur(usd).toFixed(2).replace(".", ",") + " €";
const fxDay = new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeZone: "UTC" }).format(new Date(fx.date));

export type GuideSource = { title: string; href: string; supplied?: true };
export type GuideRow = { criterion: string; left: string; right: string };
export type GuideScenario = { profile: string; leaning: "left" | "right" | "depends"; why: string };
export type ComparisonGuide = {
  slug: string;
  checked: string;
  /** Cambio real posterior a la verificación completa: qué se revalidó y cuándo. */
  updated?: { date: string; scope: string };
  /** Ejercicio reproducible para que el lector compare la calidad por su cuenta (AIAtlas no publica resultados propios). */
  practice?: { steps: string[]; observe: string };
  /** Aviso cuando parte de los datos vienen de fuentes aportadas y no leídas. */
  supplied?: string;
  decision: string;
  method: string;
  rows: GuideRow[];
  differences: string[];
  scenarios: GuideScenario[];
  caveats: string[];
  sources: GuideSource[];
};

const checked = "2026-12-03";
/** Fecha del último cambio real de una guía (para dateModified y el sitemap). */
export const guideModified = (guide: ComparisonGuide) => guide.updated?.date ?? guide.checked;
const s = (title: string, href: string): GuideSource => ({ title, href });
const aportada = (title: string, href: string): GuideSource => ({ title, href, supplied: true });

export const comparisonGuides: Record<string, ComparisonGuide> = {
  "chatgpt-vs-gemini": {
    slug: "chatgpt-vs-gemini", checked,
    updated: { date: "2026-12-21", scope: "precios de los planes y conversión a euros revalidados con el tipo del BCE del 21 de diciembre" },
    decision: "Qué asistente general te conviene si quieres empezar gratis, valorar un plan de pago en euros y saber qué pasa con tus conversaciones.",
    method: "Se comparan solo datos publicados por OpenAI y Google en sus páginas de precios, ayuda y términos. No se miden calidad de respuestas ni velocidad: esos resultados dependen de la tarea y del modelo, y AIAtlas no ha ejecutado pruebas con cuentas propias. Cuando un dato no aparece en la página leída se escribe «no consta».",
    rows: [
      { criterion: "Plan gratuito", left: "Mensajes de texto diarios sin límite fijo declarado, «sujetos a salvaguardas contra abusos». Imágenes, archivos y análisis de datos tienen límites aparte, sin cifras. Puede incluir anuncios en ciertos países.", right: "«Límites estándar» sin cifra. Ventana de contexto de 32.000 tokens." },
      { criterion: "Precio de los planes de pago", left: `Plus: 20 USD al mes (≈${approxEur(20)} sin impuestos). Existen Go y Pro, pero su cifra no aparece en el texto leído. Solo facturación mensual: no hay plan anual.`, right: "Google AI Plus 4,99 €/mes, AI Pro 21,99 €/mes, AI Ultra 99,99 € o 219,99 €/mes (precios para España; no consta si incluyen IVA). Solo se publica precio mensual." },
      { criterion: "Cuánto más uso dan los planes de pago", left: "Plus: «puede incluir límites como topes de mensajes», sin cifras. Pro: uso «sin límite sujeto a salvaguardas» y tres niveles de uso.", right: "AI Plus: el doble que el estándar. AI Pro: cuatro veces. AI Ultra: 5 o 20 veces el de AI Pro. Los límites se renuevan cada 5 horas hasta alcanzar el semanal." },
      { criterion: "Documento largo (ventana de contexto publicada)", left: "Plus: 54.000 tokens en el modelo instantáneo y 256.000 en el de razonamiento. Pro: 128.000 y 400.000.", right: "Sin plan: 32.000. AI Plus: 128.000. AI Pro y AI Ultra: 1 millón. Los modelos de cada empresa son distintos: las cifras no son equivalentes en calidad." },
      { criterion: "Español", left: "Los menús admiten español de España y de Latinoamérica. Para respuestas en otro idioma se pide en el chat.", right: "No consta en las páginas leídas (la lista de idiomas está en una página que no se leyó). España figura en los países de los planes de pago." },
      { criterion: "Uso de tus conversaciones para entrenar", left: "Activo por defecto en Free, Go, Plus y Pro. Se desactiva en Ajustes > Controles de datos > «Mejorar el modelo para todos». Los chats temporales no se usan y se pueden conservar hasta 30 días por seguridad.", right: "Con el historial activado, Google puede usarlo para entrenar según tus ajustes. Con el historial desactivado no, salvo que envíes comentarios, pero las conversaciones se guardan unos 2 meses." },
      { criterion: "Retención y revisión humana", left: "Los chats guardados se mantienen hasta que los borras; tras borrar, se programa su eliminación en un plazo de 30 días.", right: "Historial activado: se elimina a los 18 meses por defecto (3, 36 o indefinido, a elección). Algunas conversaciones las revisan personas y esas copias se conservan hasta tres años." },
      { criterion: "Propiedad de lo generado", left: "Los términos dicen que eres propietario del resultado «en la medida permitida por la ley». No hay cláusula expresa sobre uso comercial en planes personales.", right: "Los términos generales de Google dicen que no reclama la propiedad del contenido que generes. No consta una cláusula específica de uso comercial." },
      { criterion: "Edad mínima", left: "13 años; menores de 18 necesitan permiso.", right: "13 años (o la edad de tu país); en el EEE, Reino Unido y Suiza los planes de pago exigen 18." },
      { criterion: "Plataformas", left: "Web, iOS y Android; hay aplicaciones de escritorio para Windows y macOS.", right: "Web, Android, iOS, macOS y Windows, además de Chrome, Android Auto y otros dispositivos." },
    ],
    differences: [
      "El precio de entrada en euros está publicado solo en Google (4,99 €). OpenAI no muestra euros en las páginas leídas.",
      "Para documentos muy largos, Google publica ventanas de 1 millón de tokens en AI Pro; OpenAI publica hasta 400.000 en Pro. Una ventana mayor no garantiza mejores respuestas.",
      "En ChatGPT el ajuste de entrenamiento es un interruptor propio; en Gemini depende del Historial de actividad de tu cuenta de Google.",
      "Ninguno de los dos publica facturación anual para estos planes.",
    ],
    scenarios: [
      { profile: "Quieres probar sin pagar", leaning: "depends", why: "Ambos tienen plan gratuito. Prueba con la misma tarea que vayas a repetir y mira cuándo aparece el límite. ChatGPT declara texto diario sin tope fijo; Gemini no publica cifras." },
      { profile: "Buscas el plan de pago más barato en euros", leaning: "right", why: "Google AI Plus a 4,99 € es el importe de entrada publicado. Compáralo con ChatGPT Go cuando veas su precio en tu cuenta, que no se pudo leer." },
      { profile: "Trabajas con documentos muy largos", leaning: "right", why: "Gemini publica 1 millón de tokens en AI Pro frente a 400.000 de ChatGPT Pro, pero comprueba con tus propios archivos." },
      { profile: "Te importa elegir quién entrena con tus datos", leaning: "depends", why: "Los dos permiten desactivarlo. En Gemini las conversaciones siguen guardándose unos 2 meses con el historial desactivado; en ChatGPT hay chats temporales con retención de hasta 30 días." },
      { profile: "Necesitas pagar por años", leaning: "depends", why: "Ninguno publica plan anual en las páginas leídas." },
      { profile: "Eres menor de 18 en la UE", leaning: "left", why: "Los planes de pago de Google exigen 18 en el EEE; ChatGPT admite desde 13 con permiso. En cualquier caso, hace falta autorización de tutores." },
    ],
    caveats: ["Los modelos, los límites y los precios cambian. Revisa tu cuenta antes de pagar.", "Las cifras de límites son multiplicadores, no número de mensajes.", `La conversión de 20 USD a euros es orientativa (tipo del BCE del ${fxDay}) y no incluye impuestos.`],
    sources: [s("ChatGPT · Planes", "https://chatgpt.com/pricing"), s("OpenAI · Plan gratuito", "https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq"), s("OpenAI · ¿Qué es ChatGPT Plus?", "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus"), s("OpenAI · Controles de datos", "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt"), s("OpenAI · Chats temporales", "https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt"), s("OpenAI · Retención de chats", "https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt"), s("OpenAI · Idioma de los menús", "https://help.openai.com/en/articles/8357869-changing-the-language-of-chatgpts-menus-and-controls"), s("OpenAI · Términos de uso", "https://openai.com/policies/row-terms-of-use/"), s("Gemini · Suscripciones en España", "https://gemini.google/es/subscriptions/?gl=ES&hl=es"), s("Google · Límites de Gemini", "https://support.google.com/gemini/answer/16275805?hl=es"), s("Google · Privacidad de Gemini", "https://support.google.com/gemini/answer/13594961?hl=es"), s("Google · Términos del servicio", "https://policies.google.com/terms")],
  },

  "claude-vs-gemini": {
    slug: "claude-vs-gemini", checked,
    updated: { date: "2026-12-21", scope: "precios de los planes y conversión a euros revalidados con el tipo del BCE del 21 de diciembre" },
    decision: "Qué asistente conviene para trabajar con documentos largos y, si programas, si compensa pagar un plan, teniendo en cuenta precio, límites y privacidad.",
    method: "Se comparan datos oficiales de Anthropic y Google. Anthropic no muestra euros en las páginas leídas y no se pudieron leer sus términos ni sus artículos de privacidad: esos puntos aparecen como «no consta». No se comparan resultados de calidad porque AIAtlas no ha probado ninguno con una cuenta propia.",
    rows: [
      { criterion: "Plan gratuito", left: "Límites por sesión (se reinician cada 5 horas) y semanales, «limitados» sin cifra. Opus no está incluido. Sin Claude Code.", right: "«Límites estándar» sin cifra. Ventana de contexto de 32.000 tokens." },
      { criterion: "Precio de los planes de pago", left: `Pro: 20 USD al mes o 17 USD al mes con pago anual de 200 USD (≈${approxEur(20)} y ${approxEur(17)} sin impuestos). Max: 100 USD. Ultra: 200 USD, solo mensual. Importes sin impuestos.`, right: "AI Plus 4,99 €, AI Pro 21,99 €, AI Ultra 99,99 € o 219,99 € al mes (España; no consta si incluyen IVA). Solo mensual." },
      { criterion: "Límites de uso en planes de pago", left: "Límite cada 5 horas y semanal compartido entre claude.ai, Claude Code y Claude Desktop. Max: 5 veces Pro. Ultra: 10 veces el uso semanal de Pro.", right: "Multiplicadores sobre el estándar: 2 veces (Plus), 4 veces (Pro), 5 o 20 veces Pro (Ultra). Renovación cada 5 horas hasta el semanal." },
      { criterion: "Ventana de contexto publicada", left: "Hasta 1 millón de tokens en los modelos más recientes de los planes de pago; otros, 500.000 o 200.000.", right: "128.000 con AI Plus; 1 millón con AI Pro y AI Ultra." },
      { criterion: "Programación", left: "Claude Code está incluido en Pro, Max y Ultra y no en Free.", right: "No consta en las páginas leídas una herramienta de programación equivalente incluida en el plan." },
      { criterion: "Español", left: "No consta una lista oficial: la ayuda dice que rinde bien en muchos idiomas comunes.", right: "No consta en las páginas leídas." },
      { criterion: "Entrenamiento con tus conversaciones", left: "«Opt-out» en Free, Pro, Max y Ultra: activo salvo que lo desactives. Team y Enterprise: ninguno por defecto. No se leyó cómo desactivarlo.", right: "Con el historial activado, según tus ajustes; con el historial desactivado no, salvo comentarios. Se conservan unos 2 meses y algunas conversaciones las revisan personas." },
      { criterion: "Propiedad y uso comercial", left: "No consta (términos no leídos).", right: "Google no reclama la propiedad del contenido generado; no hay cláusula específica de uso comercial." },
      { criterion: "Edad mínima", left: "18 años.", right: "13 años (o la de tu país); 18 en el EEE con planes de pago." },
      { criterion: "Plataformas", left: "Web, escritorio (Mac y Windows), iOS y Android.", right: "Web, Android, iOS, macOS y Windows, más Chrome y otros dispositivos." },
    ],
    differences: [
      "Claude publica un descuento por pago anual (17 USD frente a 20 USD); Gemini no publica precio anual.",
      "Solo Google muestra precios en euros para España; los de Anthropic son en dólares y sin impuestos.",
      "El límite de Claude se comparte entre el chat y Claude Code: un uso intensivo de uno consume el otro.",
      "Gemini enlaza el ajuste de entrenamiento con el historial de actividad de tu cuenta de Google.",
    ],
    scenarios: [
      { profile: "Documentos largos con un plan de pago", leaning: "depends", why: "Ambos publican hasta 1 millón de tokens (Claude en modelos recientes, Gemini en AI Pro). Prueba con tus propios archivos antes de pagar." },
      { profile: "Programas y quieres una herramienta incluida", leaning: "left", why: "Claude Code viene incluido desde Pro. Si usas otro editor, comprueba antes que sea compatible." },
      { profile: "Presupuesto ajustado en euros", leaning: "right", why: "Google AI Plus a 4,99 € es el precio de entrada publicado. Claude arranca en 17 o 20 USD." },
      { profile: "Pagar por años para ahorrar", leaning: "left", why: "Solo Claude publica descuento anual en las páginas leídas." },
      { profile: "Trabajas dentro de Gmail y Documentos", leaning: "right", why: "La página de Google lista Gemini integrado en esas aplicaciones. Comprueba la disponibilidad en tu cuenta." },
      { profile: "Eres menor de 18", leaning: "right", why: "Claude exige 18 años; Gemini admite desde 13 con las condiciones de cada país." },
    ],
    caveats: ["Los precios de Anthropic son en dólares y sin impuestos; el equivalente en euros es orientativo.", "Los límites son multiplicadores, no cifras de mensajes.", "Sin datos de privacidad completos de Anthropic: léelos antes de subir información de terceros."],
    sources: [s("Claude · Precios", "https://claude.com/pricing"), s("Anthropic · Plan Pro", "https://support.claude.com/en/articles/8325606-what-is-the-pro-plan"), s("Anthropic · Límites de uso", "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"), s("Anthropic · Primeros pasos", "https://support.claude.com/en/articles/8114491-getting-started-with-claude"), s("Anthropic · Plan Ultra", "https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan"), s("Gemini · Suscripciones en España", "https://gemini.google/es/subscriptions/?gl=ES&hl=es"), s("Google · Límites de Gemini", "https://support.google.com/gemini/answer/16275805?hl=es"), s("Google · Privacidad de Gemini", "https://support.google.com/gemini/answer/13594961?hl=es"), s("Google · Términos del servicio", "https://policies.google.com/terms")],
  },

  "cursor-vs-github-copilot": {
    slug: "cursor-vs-github-copilot", checked,
    decision: "Qué asistente de programación conviene si buscas un editor con agentes o un asistente que se integre en el editor que ya usas, y qué sabes de precio y privacidad antes de contratar.",
    method: "GitHub publica precios, créditos y condiciones con detalle. En Cursor, la página de precios y la documentación redirigen hoy a grok.com y todas sus páginas muestran el aviso «Cursor is now Grok Build», así que no se pudieron verificar planes ni límites. Esta comparativa lo refleja en lugar de rellenar el hueco.",
    rows: [
      { criterion: "Precio", left: "No verificable: cursor.com/pricing redirige a grok.com/pricing. Las condiciones indican cobros en dólares con impuestos aparte.", right: "Free 0; Pro 10 USD; Pro+ 39 USD; Max 100 USD; Business 19 USD y Enterprise 39 USD por puesto y mes. Estudiantes y docentes verificados, gratis." },
      { criterion: "Plan gratuito", left: "No consta en las páginas leídas.", right: "2.000 completados al mes, chat y agente limitados sin cifra. Sin tarjeta." },
      { criterion: "Límites de uso", left: "No consta.", right: "Créditos de IA al mes: Pro 1.500, Pro+ 7.000, Max 20.000 (1 crédito = 0,01 USD). Business 1.900 y Enterprise 3.900 por usuario." },
      { criterion: "Privacidad y entrenamiento", left: "Modo privacidad disponible incluso gratis: con él activado no se entrena con tus datos y hay acuerdos de retención cero con proveedores. Desactivado, puede usar código y prompts para entrenar.", right: "Planes individuales: pueden usarse prompts y fragmentos para entrenar, desactivable en ajustes. Business y Enterprise: no se usan para entrenar." },
      { criterion: "Propiedad y uso comercial", left: "Anysphere cede al usuario sus derechos sobre las sugerencias; no se permite entrenar un modelo competidor con ellas.", right: "GitHub no reclama la propiedad de las salidas. Indemnización de propiedad intelectual solo en Business y Enterprise." },
      { criterion: "Editores y plataformas", left: "No consta en las páginas leídas.", right: "VS Code, Visual Studio, JetBrains, Xcode, Vim, Neovim, Zed y Eclipse; CLI, github.com y móvil. No está en GitHub Enterprise Server." },
      { criterion: "Español", left: "El selector de idioma de la web incluye español; no consta el de la aplicación ni el soporte.", right: "Sin soporte oficial: el rendimiento puede ser menor con instrucciones que no estén en inglés." },
      { criterion: "Edad", left: "18 años o la mayoría de edad local.", right: "No consta en las páginas leídas." },
    ],
    differences: [
      "Solo GitHub publica precios y créditos que se pueden calcular hoy.",
      "En Cursor, el modo privacidad es un ajuste accesible sin pagar; en GitHub, la exclusión del entrenamiento es un ajuste de los planes individuales y los de empresa vienen sin entrenamiento.",
      "La indemnización de propiedad intelectual solo está documentada en los planes de empresa de GitHub.",
    ],
    scenarios: [
      { profile: "Quieres decidir hoy por precio", leaning: "right", why: "GitHub publica todos sus importes. Los de Cursor no se pueden comprobar desde su sitio ahora mismo." },
      { profile: "Trabajas con código de clientes", leaning: "depends", why: "Activa el modo privacidad en Cursor o usa Business/Enterprise en GitHub; ambos documentan que no entrenan con tus datos en esa configuración." },
      { profile: "Eres estudiante o docente", leaning: "right", why: "GitHub ofrece acceso gratuito verificado para estudiantes (Student) y docentes (Pro)." },
      { profile: "Necesitas un editor concreto", leaning: "right", why: "GitHub lista muchos editores; para Cursor no consta su compatibilidad." },
      { profile: "Quieres un editor con agentes en la nube y revisión de PR", leaning: "depends", why: "Ambos mencionan agentes y revisión de pull requests. Compáralos con una tarea real cuando conozcas el precio vigente de Cursor." },
    ],
    caveats: ["El estado de Cursor puede cambiar: su sitio indica que ahora es Grok Build.", "Los importes son de páginas oficiales de 3 de diciembre de 2026 y pueden variar.", "No se comparan calidad ni velocidad de las sugerencias."],
    sources: [s("GitHub Copilot · Planes", "https://github.com/features/copilot/plans"), s("GitHub · Documentación de planes", "https://docs.github.com/en/copilot/get-started/plans"), s("GitHub · Facturación individual", "https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing"), s("GitHub · Centro de confianza", "https://copilot.github.trust.page/faq"), s("Cursor · Condiciones de servicio", "https://cursor.com/terms-of-service"), s("Cursor · Uso de datos", "https://cursor.com/data-use"), s("Cursor · Seguridad", "https://cursor.com/security")],
  },

  "suno-vs-udio": {
    slug: "suno-vs-udio", checked: "2026-12-21",
    decision: "Qué generador de música te sirve si quieres publicar o monetizar lo que creas, y qué puedes hacer en cada uno sin pagar.",
    method: "Se comparan la página de precios, las condiciones y la ayuda de Suno, y el centro de ayuda de Udio, leídos el 21 de diciembre de 2026. La página de precios y los términos de Udio no mostraron contenido legible, así que sus importes y su licencia aparecen como «no consta». No se compara la calidad musical: AIAtlas no ha generado canciones con cuentas propias. El ejercicio del final explica cómo comprobarla tú.",
    rows: [
      { criterion: "Descargar la canción", left: "Sí, con cupo: Pro 20, Premier 60 y Platinum 120 al mes. Free no tiene cupo mensual; la ayuda menciona hasta 7 descargas de prueba en total, solo para uso personal.", right: "No. La ayuda indica que la descarga de audio, vídeo y pistas está desactivada desde el 17 de febrero de 2026. Las canciones se comparten con enlaces de udio.com." },
      { criterion: "Uso comercial", left: "Free y descargas de prueba: solo uso personal. Planes de pago: según las condiciones, hace falta una descarga permitida por tu plan; la ayuda añade que lo creado en el plan gratuito sigue sin uso comercial. Comprueba ambas cosas. Es una licencia de Suno, no garantía de derecho de autor.", right: "No consta: los términos no mostraron contenido. La ayuda remite a unos términos de transición del 29 de octubre de 2025." },
      { criterion: "Qué pasa al cancelar", left: "Las condiciones dicen que los derechos comerciales de una descarga permitida se mantienen al cancelar o bajar de plan. La ayuda indica que la biblioteca se conserva, pero las descargas pasan a los límites gratuitos.", right: "La cancelación surte efecto al final del ciclo y la cuenta vuelve a los límites gratuitos. No consta qué pasa con los derechos." },
      { criterion: "Plan gratuito", left: "50 créditos de canción al día, sin descargas y sin uso comercial.", right: "10 créditos al día y 100 más al mes, con un máximo de tres canciones de 130 segundos al día." },
      { criterion: "Precio de los planes de pago", left: "Pro 10 $ al mes (8 $ con pago anual de 96 $), Premier 30 $ (24 $; 288 $ al año) y Platinum 120 $ (100 $; 1.200 $ al año). La página muestra «$» sin código de moneda e indica que los impuestos se calculan al pagar.", right: "No consta en una tabla de precios. La ayuda usa como ejemplo Standard 10 USD al mes y Pro 30 USD al mes, y 96 USD más impuestos por un año en EE. UU. Sin revalidar como precio vigente." },
      { criterion: "Créditos de pago", left: "Pro 2.500 créditos al mes, Premier 10.000 y Platinum 15.000 (más 20.000 visuales). No se acumulan; los créditos comprados aparte no caducan.", right: "Standard hasta 2.400 créditos al mes y Pro hasta 6.000. No se acumulan; los créditos a la carta no caducan." },
      { criterion: "Subir audio propio", left: "Permitido si tienes todos los derechos sobre lo que subes.", right: "Solo suscriptores y solo con audio cuyos derechos tengas: no admite música comercial ni pistas con copyright." },
      { criterion: "Voces", left: "Prohíbe crear un modelo de la voz de otra persona o presentar una canción como si fuera de otro artista.", right: "No admite subir tu propia voz; las voces salen de su biblioteca o de tus canciones creadas en Udio." },
      { criterion: "Prueba de pago", left: "No consta una prueba gratuita en la página de precios.", right: "Hasta 7 días de Standard (no hay prueba de Pro), una sola vez. Si no cancelas, se cobra la suscripción elegida, anual por defecto." },
    ],
    differences: [
      "Si necesitas el archivo para un vídeo, un pódcast o una plataforma de streaming, hoy solo Suno lo permite: Udio tiene la descarga desactivada.",
      "Antes de publicar una canción de Suno, comprueba dos cosas: con qué plan la creaste y si la descargaste dentro de las descargas permitidas. Suscribirte después no da por defecto derechos sobre lo creado gratis; Suno dice que puede ofrecerlos en casos concretos, sin garantía.",
      "Suno asigna la titularidad de lo generado en Pro y Premier, pero advierte de que no garantiza que exista derecho de autor sobre ello. Las remezclas de canciones de otros usuarios solo admiten uso personal.",
      "Udio firmó acuerdos con Universal y Warner para entrenar modelos nuevos con sus datos. Suno declara usar el contenido de los usuarios para mejorar sus modelos.",
    ],
    scenarios: [
      { profile: "Música de fondo para vídeos que vas a monetizar", leaning: "left", why: "Necesitas el archivo y una licencia comercial: en Suno, crea la canción con un plan de pago y descárgala dentro del cupo. Udio no permite descargar." },
      { profile: "Probar ideas y compartirlas con amigos o con tu grupo", leaning: "depends", why: "Los dos tienen plan gratuito. En Udio se comparte con enlaces de udio.com; en Suno el plan gratuito no incluye uso comercial ni descargas mensuales, solo alguna de prueba." },
      { profile: "Trabajar a partir de grabaciones propias", leaning: "depends", why: "Suno admite subir audio si tienes sus derechos. Udio también, pero solo con suscripción, y no permite descargar el resultado." },
      { profile: "Usar la voz de un artista conocido", leaning: "depends", why: "Ninguno lo permite: Suno prohíbe imitar a otra persona y Udio no admite subir voces. Busca otra vía con licencia del artista." },
    ],
    practice: {
      steps: ["Escribe una sola descripción para una pieza instrumental de 60 a 90 segundos, sin voz, con una entrada suave y un final claro, y úsala igual en los dos servicios.", "Genera dos versiones en cada uno con el plan gratuito y anota cuántos créditos gasta cada intento.", "Escucha las cuatro versiones en el navegador, a ciegas si puedes (que otra persona las ordene), y puntúa del 1 al 5 si el final se corta y si la pieza sirve para tu vídeo.", "Antes de pagar, comprueba en la página de precios y en la ayuda de cada servicio si podrás descargar el archivo y con qué licencia."],
      observe: "Si la pieza se usará fuera de la web del servicio, la descarga y la licencia deciden antes que la calidad: hoy Udio no permite descargar y, en Suno, el uso comercial exige un plan de pago y una descarga permitida.",
    },
    caveats: ["Los precios de Suno se muestran con «$» sin código de moneda y pueden aparecer en moneda local según la conexión.", "Las condiciones de Suno se leyeron en parte; las de Udio no se pudieron leer.", "Las páginas de Suno no coinciden del todo: las condiciones ligan el uso comercial a la descarga y la ayuda, además, al plan con el que creaste la canción; aquí se aplica la lectura más prudente. Algunas páginas de ayuda siguen hablando de cambios futuros de septiembre de 2026.", "Una licencia comercial no garantiza derecho de autor ni que la canción no afecte a derechos de terceros.", "La descarga en Udio puede volver a activarse: revisa su centro de ayuda antes de decidir.", "No se compara la calidad de las canciones."],
    sources: [s("Suno · Planes", "https://suno.com/pricing"), s("Suno · Condiciones (revisión del 10 de agosto de 2026)", "https://suno.com/terms"), s("Suno · Derechos con una suscripción de pago", "https://help.suno.com/en/articles/9601665"), s("Suno · Canciones del plan gratuito tras suscribirse", "https://help.suno.com/en/articles/2425729"), s("Suno · Cómo funcionan las descargas", "https://help.suno.com/en/articles/13876865"), s("Suno · Descargas incluidas en cada suscripción", "https://help.suno.com/en/articles/13926209"), s("Suno · Cambios en descargas y condiciones (FAQ)", "https://help.suno.com/en/articles/13614785"), s("Udio · Cambios por el acuerdo con Universal Music Group (17 de febrero de 2026)", "https://help.udio.com/en/articles/12683565-changes-associated-with-the-universal-music-group-umg-partnership"), s("Udio · Acuerdo con Warner Music Group", "https://help.udio.com/en/articles/12874375-udio-warner-music-group-wmg-partnership"), s("Udio · Créditos y límites", "https://help.udio.com/en/articles/10739134-credits-and-credit-limits"), s("Udio · Crear música con tu audio", "https://help.udio.com/en/articles/10754328-create-music-with-your-own-audio"), s("Udio · Voces", "https://help.udio.com/en/articles/12055317-voices"), s("Udio · Prueba de suscripción", "https://help.udio.com/en/articles/13338649-the-subscription-trial"), s("Udio · Cambiar o cancelar la suscripción", "https://help.udio.com/en/articles/10739199-changing-or-canceling-your-subscription")],
  },
  "midjourney-vs-leonardo-ai": {
    slug: "midjourney-vs-leonardo-ai", checked: "2026-12-22",
    supplied: "Los datos de Midjourney y los precios y términos de Leonardo proceden de páginas oficiales aportadas el 22 de diciembre que AIAtlas no ha podido leer: sus webs rechazaron la lectura automática. Van marcados como «aportado».",
    decision: "Cuál encaja si te importan, por este orden, de quién son las imágenes, si otros pueden verlas y cuánto pagas al mes.",
    method: "Análisis documental. De Leonardo se leyeron dos artículos de ayuda (uso comercial y propiedad; imágenes públicas y privadas). El resto de datos de la tabla son aportados y están marcados. No se generó ninguna imagen ni se comparan calidad, velocidad o número de imágenes: los tokens de Leonardo y las horas de GPU de Midjourney no son equivalentes.",
    rows: [
      { criterion: "Precio mensual de entrada a pago", left: "10 USD; otros planes 30, 60 (Pro) y 120 (Mega). Aportado, sin impuestos confirmados.", right: "Essential 12 USD; Premium 30 y Ultimate 60. Aportado, sin impuestos; depende de la periodicidad y no consta a cuál corresponde cada cifra." },
      { criterion: "Cómo se mide el uso", left: "Horas rápidas de GPU y modo relax según el plan (aportado; sin cifras comprobadas).", right: "Tokens en la aplicación; la API se cobra aparte en dólares." },
      { criterion: "Probar sin pagar", left: "Sin prueba gratuita en web ni Discord; prueba limitada en niji journey para iOS y Android (aportado).", right: "150 tokens diarios (aportado). La ayuda confirma que existen generaciones gratuitas con tokens diarios." },
      { criterion: "Imágenes privadas", left: "Modo Stealth solo en Pro y Mega; en espacios compartidos sigue siendo visible (aportado).", right: "La ayuda dice que cualquiera, también gratis, puede activar el modo privado; la tabla de precios aportada lo reserva a los planes de pago. Sin resolver." },
      { criterion: "De quién es lo que generas", left: "Tuyo, con excepciones y un umbral de 1 M USD de ingresos anuales (aportado).", right: "De pago: tuyo mientras cumplas los términos. Gratis: de Leonardo.Ai." },
      { criterion: "Uso comercial", left: "Sujeto a las condiciones y sus excepciones, no comprobadas.", right: "Permitido en todos los planes; en gratis, mediante licencia no exclusiva (ayuda oficial)." },
      { criterion: "Derecho de autor", left: "La propiedad contractual no lo garantiza.", right: "La titularidad contractual no lo garantiza." },
      { criterion: "Entrenamiento con tus imágenes", left: "No consta.", right: "Privadas: no sin tu consentimiento. Públicas: pueden usarse para entrenar (ayuda oficial)." },
      { criterion: "Dónde se usa", left: "Web y Discord.", right: "Aplicación web; API aparte." },
    ],
    differences: [
      "La diferencia documentada más clara es la titularidad en gratis: Leonardo se queda con las generaciones gratuitas y te da una licencia no exclusiva; en Midjourney no hay prueba gratuita en web ni Discord según lo aportado.",
      "La privacidad no depende de lo mismo: en Midjourney, del plan y del espacio donde generes; en Leonardo, de activar el modo privado, con una contradicción abierta para el plan gratuito.",
      "Los precios no se pueden comparar por imagen: ni las horas de GPU ni los tokens tienen una equivalencia comprobada.",
    ],
    scenarios: [
      { profile: "Quieres probar antes de pagar", leaning: "right", why: "Leonardo tiene tokens diarios. Recuerda que lo generado gratis pertenece a Leonardo.Ai, aunque puedas usarlo comercialmente." },
      { profile: "Encargo para un cliente que exige ser titular", leaning: "depends", why: "En Leonardo, genera con suscripción o tokens de pago. En Midjourney, lee las excepciones y el umbral de ingresos. En ambos, la propiedad por contrato no asegura derecho de autor: acláralo con el cliente." },
      { profile: "Material confidencial antes de un lanzamiento", leaning: "depends", why: "Midjourney exige Pro o Mega y evitar canales compartidos. En Leonardo, activa el modo privado y comprueba en tu cuenta que está disponible antes de subir nada." },
      { profile: "Integrar generación en tu producto", leaning: "right", why: "Leonardo tiene una API documentada de pago por uso, distinta de la suscripción. El catálogo no registra API para Midjourney." },
    ],
    practice: {
      steps: ["Escribe tu caso en cuatro líneas: cuántas piezas al mes, si son confidenciales, si el cliente exige la titularidad y los ingresos anuales de tu empresa.", "Abre la página de precios de cada uno y anota importe, periodicidad, impuestos y qué incluye el plan que te serviría. No crees nada ni gastes créditos.", "En las condiciones, localiza con el buscador del navegador «own», «commercial», «public» y «private», y copia las frases que afectan a tu caso con su fecha.", "Marca cada requisito como cumplido, no cumplido o no consta. Si algo decisivo no consta, pregunta al soporte por escrito antes de pagar."],
      observe: "Si la titularidad o la confidencialidad son obligatorias, decídelas primero: el precio y el estilo vienen después.",
    },
    caveats: ["Los datos aportados no se han comprobado: confírmalos en la fuente antes de decidir.", "No se compara calidad, velocidad ni número de imágenes.", "La titularidad contractual no es derecho de autor ni garantiza que una imagen no afecte a derechos de terceros.", "Esto no es asesoramiento jurídico."],
    sources: [s("Leonardo.Ai · Uso comercial y propiedad (ayuda, leída el 22-dic-2026)", "https://intercom.help/leonardo-ai/en/articles/8044018-commercial-use-and-ownership"), s("Leonardo.Ai · Imágenes públicas y privadas (ayuda, leída el 22-dic-2026)", "https://intercom.help/leonardo-ai/en/articles/8044029-private-public-images"), aportada("Leonardo.Ai · Precios", "https://leonardo.ai/pricing"), aportada("Leonardo.Ai · Términos", "https://leonardo.ai/terms-of-service"), aportada("Midjourney · Comparación de planes", "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans"), aportada("Midjourney · Condiciones del servicio", "https://docs.midjourney.com/hc/en-us/articles/32083055291277-Terms-of-Service"), aportada("Midjourney · Prueba gratuita", "https://docs.midjourney.com/hc/en-us/articles/27870399340173-Free-Trials")],
  },
};
