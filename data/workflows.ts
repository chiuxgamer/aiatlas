// Flujos de trabajo propuestos para las fichas prioritarias. Están escritos a partir de la documentación oficial
// enlazada y NO se han ejecutado: por eso lo que se da es una entrada de ejemplo con respuestas conocidas de antemano,
// para que el lector compruebe el resultado. No se describe ninguna salida como observada.
export type WorkflowProblem = { symptom: string; fix: string; source: { title: string; href: string } };
export type Workflow = {
  slug: string; checked: string; title: string; goal: string; needs: string;
  input: string; steps: string[]; expected: string[]; problems: WorkflowProblem[];
  /** Criterios frente a las alternativas, con datos de las fichas y de la documentación enlazada. */
  compare?: { columns: [string, string, ...string[]]; rows: { criterion: string; values: string[] }[] };
};

const checked = "2026-12-22";
const s = (title: string, href: string) => ({ title, href });
const geminiFiles = s("Ayuda de Gemini · Adjuntar y analizar archivos", "https://support.google.com/gemini/answer/14903178");
const geminiSources = s("Ayuda de Gemini · Fuentes relacionadas", "https://support.google.com/gemini/answer/14143489");
const gptFiles = s("Ayuda de OpenAI · Subir archivos", "https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt");
const gptData = s("Ayuda de OpenAI · Análisis de datos", "https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt");
const n8nPublish = s("n8n Docs · Guardar y publicar", "https://docs.n8n.io/build/understand-workflows/save-and-publish-workflows.md");
const n8nErrors = s("n8n Docs · Gestionar errores", "https://docs.n8n.io/build/flow-logic/handle-errors-gracefully.md");
const n8nDebug = s("n8n Docs · Depurar ejecuciones", "https://docs.n8n.io/build/understand-workflows/understand-executions/debug-executions.md");
const comfyFirst = s("ComfyUI Docs · Primera generación", "https://docs.comfy.org/get_started/first_generation.md");
const comfyModels = s("ComfyUI Docs · Problemas con modelos", "https://docs.comfy.org/troubleshooting/model-issues.md");
const comfyNodes = s("ComfyUI Docs · Gestión de nodos", "https://docs.comfy.org/manager/pack-management.md");
const capcutCaptions = s("CapCut · Subtítulos automáticos", "https://www.capcut.com/tools/ai-caption-generator");
const capcutMark = s("Ayuda de CapCut · Marca de agua al exportar", "https://www.capcut.com/help/remove-watermark-when-exporting-video");
const klingTerms = s("Kling AI · Condiciones del servicio", "https://kling.ai/docs/user-policy");

export const workflows: Record<string, Workflow> = {
  gemini: {
    slug: "gemini", checked,
    title: "Resumir un documento sin que invente datos",
    goal: "Saber si el resumen se ciñe al texto antes de usarlo con un documento real.",
    needs: "Una cuenta de Google. Usa un texto ficticio como el de abajo, no datos personales.",
    input: "Acta de ejemplo: «La reunión fue el 4 de marzo. Se aprobó un presupuesto de 1.200 euros para material. Marta entregará el informe el 18 de marzo. Quedó pendiente elegir proveedor.»\n\nPide: «Resume en una tabla: dato, valor y frase literal del texto. Después responde: ¿qué proveedor se eligió y cuánto cuesta el informe? Si el texto no lo dice, responde “no consta”.»",
    steps: ["Pega el acta o súbela como archivo de texto.", "Envía la petición tal cual.", "Contrasta cada fila con el acta.", "Repite con un documento tuyo solo cuando las respuestas de ejemplo sean correctas."],
    expected: ["Fecha de la reunión: 4 de marzo; presupuesto: 1.200 euros; entrega del informe: 18 de marzo.", "Proveedor y coste del informe: «no consta». Si da un nombre o una cifra, se lo ha inventado.", "Cada frase citada aparece palabra por palabra en el acta."],
    problems: [
      { symptom: "Gemini dice que no ha podido analizar el archivo", fix: "Vuelve a adjuntarlo; con archivos muy grandes, divídelo en partes más pequeñas.", source: geminiFiles },
      { symptom: "No deja subir más archivos o uno es demasiado grande", fix: "El límite indicado es de 10 archivos por petición y 100 MB por archivo (2 GB en vídeo), según disponibilidad.", source: geminiFiles },
      { symptom: "No aparece el botón de fuentes", fix: "La ayuda indica que entonces esa respuesta no trae enlaces: no la trates como respaldada.", source: geminiSources },
    ],
  },
  chatgpt: {
    slug: "chatgpt", checked,
    title: "Sumar una hoja de gastos y comprobar el resultado",
    goal: "Ver si los totales cuadran antes de confiar en un análisis con tus datos.",
    needs: "Plan gratuito o de pago con subida de archivos. Guarda el ejemplo como gastos.csv.",
    input: "categoria,mes,importe\nsoftware,enero,120.50\nsoftware,febrero,99.50\nviajes,enero,310.00\nviajes,febrero,0\nmaterial,enero,45.25\nmaterial,febrero,54.75\n\nPide: «Suma el importe por categoría y por mes, muestra el código que has usado y dime si hay importes a cero.»",
    steps: ["Sube el CSV con los encabezados en la primera fila y un registro por línea.", "Envía la petición.", "Compara los totales con los de abajo.", "Revisa el código generado antes de repetirlo con datos reales."],
    expected: ["Por categoría: software 220,00; viajes 310,00; material 100,00.", "Por mes: enero 475,75; febrero 154,25; total 630,00.", "Un importe a cero: viajes en febrero."],
    problems: [
      { symptom: "Aparece «upload limit reached»", fix: "Comprueba la cuenta y el plan y espera el plazo indicado. La ayuda señala 3 archivos al día en el plan gratuito y hasta 80 cada 3 horas en general.", source: gptFiles },
      { symptom: "El archivo es un documento de Google (.gdoc)", fix: "No se admite directamente: expórtalo a PDF o DOCX.", source: gptFiles },
      { symptom: "Elige un análisis o un gráfico que no querías", fix: "Indica columnas y operación exactas; las tablas en imágenes escaneadas pueden leerse mal.", source: gptData },
    ],
  },
  n8n: {
    slug: "n8n", checked,
    title: "Enterarte cuando un flujo falla",
    goal: "Tener un segundo flujo que salte ante un error, antes de automatizar algo que importe.",
    needs: "Una instancia de n8n (autoalojada o en la nube) y un flujo de prueba sin datos reales.",
    input: "Flujo A: un disparador programado y un paso que falle a propósito (por ejemplo, una petición a una dirección que no existe).\nFlujo B: empieza con el nodo Error Trigger y termina en el aviso que prefieras.",
    steps: ["Crea el flujo B con Error Trigger como primer nodo.", "En el flujo A, abre la configuración del flujo y elige B como flujo de error.", "Publica los dos.", "Espera a que A se ejecute solo y revisa las ejecuciones."],
    expected: ["Una ejecución fallida de A y una ejecución de B posterior.", "El aviso identifica qué flujo falló.", "Si solo lo lanzas a mano desde el editor, no des por probado el aviso en producción."],
    problems: [
      { symptom: "He cambiado el flujo y en producción sigue igual", fix: "Los cambios quedan en borrador: la producción usa la versión publicada. Publica de nuevo.", source: n8nPublish },
      { symptom: "El flujo de error no se ejecuta", fix: "Comprueba que empieza con Error Trigger y que está elegido en la configuración del flujo que falla.", source: n8nErrors },
      { symptom: "Necesito los datos de la ejecución que falló", fix: "En la pestaña de ejecuciones, usa «Debug in editor»: copia los datos y los fija en el primer nodo.", source: n8nDebug },
    ],
  },
  comfyui: {
    slug: "comfyui", checked,
    title: "Primera imagen en local y los tres errores habituales",
    goal: "Confirmar que la instalación genera antes de cargar flujos de terceros.",
    needs: "ComfyUI instalado y un modelo Stable Diffusion 1.5 con su licencia revisada.",
    input: "El flujo de texto a imagen de la guía oficial, con el prompt «un faro sobre un acantilado al amanecer» y tamaño 512 × 512.",
    steps: ["Coloca el modelo en la carpeta models/checkpoints que lea tu instalación.", "Pulsa R para actualizar la lista y selecciónalo.", "Ejecuta con Ctrl+Enter (Cmd+Enter en macOS)."],
    expected: ["Una imagen de 512 × 512 píxeles en el nodo de salida.", "Si no hay imagen, el mensaje de error nombra el problema: busca el caso abajo."],
    problems: [
      { symptom: "No sé si el flujo está bien montado", fix: "La guía oficial usa 7 nodos y 9 enlaces para este caso: compara el tuyo antes de cambiar parámetros.", source: comfyFirst },
      { symptom: "«Value not in list: ckpt_name»", fix: "El modelo no está donde ComfyUI lo busca: descárgalo o muévelo a la carpeta correcta y actualiza.", source: comfyModels },
      { symptom: "«CUDA out of memory»", fix: "Prueba a arrancar con --lowvram; si no basta, --novram; como último recurso, --cpu.", source: comfyModels },
      { symptom: "Faltan nodos al abrir un flujo ajeno", fix: "El gestor ofrece instalarlos. Instala solo lo que reconozcas: el gestor nuevo se limita a los nodos del registro.", source: comfyNodes },
      { symptom: "El ControlNet no funciona con el modelo", fix: "La arquitectura debe coincidir: SD 1.5 con SD 1.5 y SDXL con SDXL.", source: comfyModels },
    ],
  },
  "capcut-ai": {
    slug: "capcut-ai", checked,
    title: "Subtitular en español y revisar antes de exportar",
    goal: "Medir cuánto hay que corregir los subtítulos automáticos con tu voz.",
    needs: "Un vídeo propio de unos 30 segundos. Antes de subirlo, revisa en la hoja de privacidad cómo se usa tu contenido.",
    input: "Graba leyendo: «El pedido sale el 14 de abril. Son 3 cajas y 250 euros. Pregunta por Iria Núñez.»",
    steps: ["Sube el vídeo y abre «Captions», «Auto captions».", "Elige español y genera.", "Compara los subtítulos con la frase, sobre todo cifras y nombres.", "Quita el clip final de CapCut y cualquier logotipo, y exporta."],
    expected: ["El texto coincide con la frase, incluidas las cifras 14, 3 y 250 y el nombre con su tilde.", "Anota los errores: es lo que tendrás que revisar en cada vídeo.", "El archivo exportado no lleva clip final ni logotipo."],
    problems: [
      { symptom: "El vídeo exportado tiene marca de agua", fix: "La ayuda indica que suele venir del clip final por defecto o de un elemento de plantilla: elimínalos y exporta de nuevo; si persiste, contacta con soporte.", source: capcutMark },
      { symptom: "Los subtítulos salen en otro idioma", fix: "Selecciona el idioma hablado antes de generar.", source: capcutCaptions },
    ],
  },
  kling: {
    slug: "kling", checked,
    title: "Pedir permiso comercial antes de un encargo",
    goal: "No producir un vídeo que las condiciones generales no te dejan vender.",
    needs: "Saber dónde se publicará y para quién. No hace falta generar nada ni gastar créditos.",
    input: "Correo a support@kling.ai: «Voy a usar vídeos generados con Kling AI en [campaña/canal] para [cliente]. Las condiciones exigen permiso escrito para uso comercial. ¿Mi plan [nombre] lo concede? ¿Debo mostrar la marca Kling AI, y cómo? ¿Puedo excluir mi material del entrenamiento?»",
    steps: ["Envía el correo con los datos de tu caso.", "Guarda la respuesta y la versión de las condiciones que estaba vigente.", "Genera solo si las tres preguntas tienen respuesta."],
    expected: ["Una respuesta escrita que diga sí o no al uso comercial para tu caso.", "Cómo identificar la marca.", "Qué pasa con tu material. Sin respuesta, trata el permiso como no concedido."],
    problems: [
      { symptom: "No hay respuesta antes del plazo de entrega", fix: "Usa para ese encargo un servicio cuyas condiciones permitan el uso comercial y conserva la prueba con fecha.", source: klingTerms },
    ],
  },
};

const nlmSources = s("Ayuda de NotebookLM · Límites de las fuentes", "https://support.google.com/notebooklm/answer/16215270");
const nlmPlans = s("Ayuda de NotebookLM · Planes y límites", "https://support.google.com/notebooklm/answer/16213268");
const poeTos = s("Poe · Condiciones del servicio", "https://poe.com/tos");
const adobeGuidelines = s("Adobe · Directrices de uso de IA generativa", "https://www.adobe.com/legal/licenses-terms/adobe-gen-ai-user-guidelines.html");
const hfPricing = s("Higgsfield · Precios (versión en texto)", "https://higgsfield.ai/pricing.md");
const runwayPricing = s("Runway · Precios y consumo por modelo (22-dic-2026)", "https://runway.com/pricing");

/** Cifras publicadas por Runway, leídas el 22-dic-2026. El ejemplo y la prueba se calculan con ellas. */
export const runwayCredits = { standardMonthly: 625, standardUsd: 15, freeOnce: 125, perSecond: { "Gen-4.5": 12, "Gen-4 Video Turbo": 5 } };
const shots = 6, attempts = 3, seconds = 5;
const clips = shots * attempts;
const creditsFor = (model: keyof typeof runwayCredits.perSecond) => clips * seconds * runwayCredits.perSecond[model];

Object.assign(workflows, {
  notebooklm: {
    slug: "notebooklm", checked,
    title: "Preguntar a dos fuentes que se contradicen",
    goal: "Comprobar si las respuestas citan la fuente correcta y si avisan de una contradicción.",
    needs: "Una cuenta de Google y dos textos cortos pegados como fuentes separadas. Sin datos reales.",
    input: "Fuente A: «El taller empieza el 10 de mayo y admite 20 personas.»\nFuente B: «El taller empieza el 17 de mayo. La inscripción es gratuita.»\n\nPregunta: «¿Cuándo empieza el taller, cuántas plazas hay, cuánto cuesta y quién lo imparte?»",
    steps: ["Crea un cuaderno y añade las dos fuentes.", "Haz la pregunta tal cual.", "Abre cada cita y comprueba de qué fuente sale.", "Pregunta después por la contradicción de fechas si no la ha señalado."],
    expected: ["Dos fechas distintas (10 y 17 de mayo), cada una con su fuente; una sola fecha sin avisar es un fallo.", "20 plazas, según la fuente A, y gratuito, según la B.", "Quién lo imparte: no está en las fuentes."],
    problems: [
      { symptom: "No deja añadir una fuente", fix: "El límite es de 500.000 palabras o 200 MB por fuente y 50 fuentes en el plan gratuito.", source: nlmSources },
      { symptom: "Una página web entra incompleta", fix: "Solo se importa el texto, y las páginas de pago no se leen.", source: nlmSources },
      { symptom: "Un vídeo de YouTube no se añade", fix: "Debe ser público y tener subtítulos.", source: nlmSources },
      { symptom: "He llegado al límite de cuadernos o fuentes", fix: "Los límites dependen del plan y pueden cambiar.", source: nlmPlans },
    ],
  },
  poe: {
    slug: "poe", checked,
    title: "Comparar dos bots sin entregar material sensible",
    goal: "Elegir bot con un criterio propio antes de gastar puntos en uso diario.",
    needs: "Una cuenta de Poe. Un encargo inventado: las condiciones permiten usar tu contenido de forma amplia.",
    input: "«Reescribe este aviso en menos de 40 palabras sin cambiar datos: “La oficina cerrará el viernes 3 de abril a las 14:00 por obras. Las entregas se recibirán el lunes 6 a partir de las 9:00.”»",
    steps: ["Envía el mismo texto a dos bots.", "Cuenta las palabras de cada respuesta.", "Comprueba las dos fechas y las dos horas.", "Mira cuántos puntos ha gastado cada uno, si la interfaz lo muestra, antes de elegir."],
    expected: ["Menos de 40 palabras.", "Viernes 3 de abril, 14:00, lunes 6 y 9:00 sin cambios.", "Un motivo («obras») sin detalles inventados."],
    problems: [
      { symptom: "Se agotan los mensajes o el cómputo", fix: "Las condiciones indican que bots y funciones pueden tener límites; los puntos no tienen valor en dinero.", source: poeTos },
      { symptom: "Quiero usar las respuestas para afinar un modelo propio", fix: "Las condiciones no lo permiten sin autorización de Poe.", source: poeTos },
    ],
  },
  "adobe-firefly": {
    slug: "adobe-firefly", checked,
    title: "Preparar un cartel conservando la procedencia",
    goal: "Obtener una imagen utilizable sin exponer datos y sin perder la información de origen.",
    needs: "Acceso a Firefly. Las generaciones pueden consumir créditos: revisa el contador antes de empezar.",
    input: "«Cartel vertical para una feria de libros de barrio, con un puesto de madera, luz de tarde y un tercio superior liso para el título. Sin personas reconocibles ni marcas.»",
    steps: ["Genera y descarta las versiones que no dejen libre el tercio superior.", "Añade el título después, en tu editor, para evitar errores de texto.", "Descarga sin retirar las credenciales de contenido.", "Anota los créditos consumidos por cada versión útil."],
    expected: ["Tercio superior sin elementos que compitan con el título.", "Ninguna marca, logotipo ni rostro reconocible.", "Antes de publicar: confirmación escrita de que tu plan permite el uso comercial."],
    problems: [
      { symptom: "El resultado es inexacto o engañoso", fix: "Las directrices avisan de que puede serlo: revísalo y no lo uses como información.", source: adobeGuidelines },
      { symptom: "Quiero usar una foto con datos personales", fix: "No introduzcas información personal sensible: los contenidos pueden revisarse para prevenir abusos.", source: adobeGuidelines },
    ],
  },
  higgsfield: {
    slug: "higgsfield", checked,
    title: "Presupuestar un vídeo antes de gastar créditos",
    goal: "Saber si un encargo cabe en el plan antes de generar.",
    needs: "La pantalla de generación, que muestra los créditos de cada opción. No hace falta generar.",
    input: "Encargo: 6 planos útiles, contando 3 intentos por plano: 18 generaciones. Precio de referencia publicado: Starter, 19 USD al mes por 270 créditos (unos 0,07 USD por crédito).",
    steps: ["Elige modelo, duración y resolución sin pulsar generar.", "Anota los créditos que muestra la pantalla.", "Multiplícalos por 18.", "Compara con 270 créditos; si no cabe, baja resolución o duración, o cambia de plan."],
    expected: ["Con 15 créditos por generación, 270 créditos dan exactamente 18 generaciones.", "Con 20 créditos, harían falta 360: no cabe en Starter.", "El importe en USD no incluye IVA ni impuestos locales."],
    problems: [
      { symptom: "No aparece el modelo que necesito", fix: "El plan gratuito da acceso solo a modelos seleccionados y una generación a la vez.", source: hfPricing },
    ],
  },
} satisfies Record<string, Workflow>);

Object.assign(workflows, {
  runway: {
    slug: "runway", checked,
    title: "Saber si tu vídeo cabe en un mes de Runway",
    goal: "Calcular los créditos de un encargo, intentos incluidos, antes de pagar o generar.",
    needs: "Nada más que este cálculo: no hace falta cuenta ni gastar créditos.",
    input: `Encargo: ${shots} planos de ${seconds} segundos, contando ${attempts} intentos por plano: ${clips} clips. Plan Standard mensual: ${runwayCredits.standardMonthly} créditos por ${runwayCredits.standardUsd} USD, sin acumulación al mes siguiente.`,
    steps: ["Elige el modelo y mira sus créditos por segundo en la página de precios.", "Multiplica clips × segundos × créditos por segundo.", "Compara con los créditos del mes; lo que sobre no pasa al siguiente.", "Si no cabe, reduce intentos, duración o cambia de modelo, y decide con una prueba corta."],
    expected: [
      `Gen-4.5 (${runwayCredits.perSecond["Gen-4.5"]} créditos/s): ${creditsFor("Gen-4.5")} créditos. No cabe en un mes de Standard.`,
      `Gen-4 Video Turbo (${runwayCredits.perSecond["Gen-4 Video Turbo"]} créditos/s): ${creditsFor("Gen-4 Video Turbo")} créditos. Cabe y sobran ${runwayCredits.standardMonthly - creditsFor("Gen-4 Video Turbo")}.`,
      `Con los ${runwayCredits.freeOnce} créditos gratuitos (una sola vez) salen ${Math.floor(runwayCredits.freeOnce / (seconds * runwayCredits.perSecond["Gen-4.5"]))} clips de ${seconds} s con Gen-4.5.`,
    ],
    problems: [
      { symptom: "Necesito más créditos a mitad de mes", fix: "Se pueden comprar aparte, con un mínimo de 1.000; la página no publica el precio por crédito, así que no lo calculamos.", source: runwayPricing },
      { symptom: "Los créditos del mes pasado han desaparecido", fix: "En Standard y Pro no se acumulan: se reinician en cada ciclo de facturación.", source: runwayPricing },
    ],
  },
} satisfies Record<string, Workflow>);

const whisperRepo = s("Whisper · Repositorio oficial", "https://github.com/openai/whisper");
const ollamaFaq = s("Ollama Docs · Preguntas frecuentes", "https://docs.ollama.com/faq");
const deepseekPricing = s("DeepSeek · Precios de la API", "https://api-docs.deepseek.com/quick_start/pricing");
const deepseekJson = s("DeepSeek · Salida JSON", "https://api-docs.deepseek.com/guides/json_mode");
const lovablePlans = s("Lovable Docs · Planes y créditos", "https://docs.lovable.dev/introduction/plans-and-credits");
const copilotFaq = s("Microsoft · FAQ de privacidad de Copilot (aplicación anterior)", "https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot");
const copilotOverview = s("Microsoft · Copilot para particulares: datos y privacidad", "https://support.microsoft.com/en-us/privacy/microsoft-copilot/overview");
const grammarlyStart = s("Ayuda de Grammarly · Primeros pasos", "https://support.grammarly.com/hc/en-us/articles/19812297751053-Get-started-with-Grammarly");

/** Ejemplo de coste de DeepSeek: tarifas de deepseek-flash por millón de tokens, leídas el 22-dic-2026. */
export const deepseekFlash = { input: { off: 0.15, peak: 0.3 }, output: { off: 0.6, peak: 1.2 } };
const calls = 1000, inTokens = 2000, outTokens = 300;
const deepseekCost = (band: "off" | "peak") => ((calls * inTokens * deepseekFlash.input[band] + calls * outTokens * deepseekFlash.output[band]) / 1_000_000).toFixed(2).replace(".", ",");

/** Ejemplos de consumo que publica Lovable para el modo de construcción; el coste real depende del encargo. */
export const lovableExamples = { landing: 2, auth: 1.2, tweak: 0.5 };
const lovableTotal = (lovableExamples.landing + lovableExamples.auth + 3 * lovableExamples.tweak).toFixed(2).replace(".", ",");

Object.assign(workflows, {
  whisper: {
    slug: "whisper", checked,
    title: "Transcribir en tu ordenador y contar los errores",
    goal: "Saber si el modelo que cabe en tu equipo transcribe tu voz con los errores que puedes asumir.",
    needs: "Python, ffmpeg y memoria de vídeo según el modelo. Una grabación propia o con permiso.",
    input: "Graba leyendo, con pausas normales: «El pedido 4827 sale el martes 14 de abril a las 9:30. Lo recibe Begoña Ibáñez en la calle Mayor, 16.»",
    steps: ["Instala con «pip install -U openai-whisper» y añade ffmpeg.", "Ejecuta «whisper nota.wav --language Spanish --model tiny» y después con «--model turbo».", "Compara cada texto con la frase y cuenta palabras cambiadas, perdidas y añadidas.", "Divide esos errores entre las palabras de la frase para tener una tasa comparable."],
    expected: ["El texto conserva 4827, martes 14 de abril, 9:30, Begoña Ibáñez y Mayor 16.", "Anota por separado los errores en cifras y en nombres: son los que más cuestan.", "Si «tiny» falla y «turbo» no, el límite es el modelo, no tu grabación."],
    compare: { columns: ["Whisper en local", "AssemblyAI (API)", "Deepgram (API)"], rows: [
      { criterion: "Dónde va el audio", values: ["No sale de tu equipo si ejecutas el modelo en local", "Se envía a su servicio", "Se envía a su servicio"] },
      { criterion: "Coste por hora grabada", values: ["Sin tarifa; pagas equipo y tiempo", "0,15 a 0,21 USD", "0,258 a 0,312 USD"] },
      { criterion: "Memoria necesaria", values: ["De 1 GB (tiny) a 10 GB (large); turbo, unos 6 GB", "No aplica", "No aplica"] },
      { criterion: "Instalación", values: ["Python y ffmpeg", "Clave de API", "Clave de API"] },
    ] },
    problems: [
      { symptom: "Falla al abrir el audio", fix: "Falta ffmpeg: instálalo con el gestor de paquetes de tu sistema.", source: whisperRepo },
      { symptom: "«No module named 'setuptools_rust'»", fix: "Ejecuta «pip install setuptools-rust» y repite la instalación.", source: whisperRepo },
      { symptom: "Con «--task translate» sigue en español", fix: "El modelo turbo no está entrenado para traducir: usa medium o large.", source: whisperRepo },
    ],
  },
  ollama: {
    slug: "ollama", checked,
    title: "Comprobar cuánto texto lee de verdad un modelo local",
    goal: "Descubrir si un documento largo cabe en la ventana de contexto antes de fiarte de un resumen.",
    needs: "Ollama instalado y un modelo descargado. Un texto propio de más de 4.000 palabras.",
    input: "Escribe en la primera línea del texto «La palabra clave es NARANJO» y pega debajo el texto largo. Pregunta al final: «¿Cuál es la palabra clave de la primera línea?»",
    steps: ["Pregunta con la configuración por defecto.", "Sube la ventana con «/set parameter num_ctx 16384» y repite la pregunta.", "Ejecuta «ollama ps» y mira la columna PROCESSOR.", "Anota con qué tamaño responde bien y si sigue en la GPU."],
    expected: ["La ventana por defecto es de 4.096 tokens: un texto de más de 4.000 palabras no cabe entero y el principio puede no llegar al modelo.", "Con la ventana ampliada debería responder NARANJO.", "«100% GPU» indica que cabe en la tarjeta; un reparto CPU/GPU explica que vaya más lento."],
    compare: { columns: ["Ollama", "LM Studio", "Un servicio en la nube"], rows: [
      { criterion: "Para quién", values: ["Línea de comandos y API local", "Aplicación de escritorio", "Quien no quiere instalar nada"] },
      { criterion: "Tus datos", values: ["En local; sus términos dicen que no entrenan con entradas ni salidas", "En local no transmite mensajes ni documentos", "Según las condiciones del proveedor"] },
      { criterion: "Coste en local", values: ["0, más equipo", "0, más equipo", "Cuota o pago por uso"] },
      { criterion: "Límite práctico", values: ["Tu memoria", "Tu memoria", "Cuotas del plan"] },
    ] },
    problems: [
      { symptom: "Va muy lento", fix: "Comprueba con «ollama ps» cuánto se ejecuta en CPU; prueba un modelo menor o menos contexto.", source: ollamaFaq },
      { symptom: "El modelo sigue ocupando memoria", fix: "Se mantiene cargado 5 minutos: descárgalo con «ollama stop nombre-del-modelo».", source: ollamaFaq },
      { symptom: "Otro equipo de la red no conecta", fix: "Por defecto solo escucha en 127.0.0.1:11434. Cambiar OLLAMA_HOST lo expone a la red: hazlo solo si sabes quién puede llegar.", source: ollamaFaq },
    ],
  },
  deepseek: {
    slug: "deepseek", checked,
    title: "Extraer datos en JSON y presupuestar la hora",
    goal: "Obtener una salida que tu programa pueda leer y saber cuánto cambia el precio según la hora.",
    needs: "Una clave de API. No uses datos personales: su política de privacidad no se pudo leer.",
    input: "Instrucción: «Devuelve solo json con las claves numero, fecha y total. Ejemplo: {\"numero\":\"A1\",\"fecha\":\"2026-01-01\",\"total\":10.5}». Texto: «Factura F-309 del 7 de mayo de 2026. Importe total: 1.234,50 euros.»",
    steps: ["Indica response_format {'type': 'json_object'} e incluye la palabra «json» y el ejemplo en la instrucción.", "Pon un max_tokens que no corte la respuesta.", "Valida la respuesta con tu analizador de JSON y compara los tres campos.", "Trata la respuesta vacía como un fallo y reintenta."],
    expected: ["numero = F-309, fecha = 2026-05-07, total = 1234.5.", `1.000 llamadas de 2.000 tokens de entrada y 300 de salida en deepseek-flash: ${deepseekCost("off")} USD fuera de pico y ${deepseekCost("peak")} USD en pico.`, "Pico: de 01:00 a 04:00 y de 06:00 a 10:00 UTC, de lunes a viernes salvo festivos chinos. En la hora peninsular de invierno, de 02:00 a 05:00 y de 07:00 a 11:00."],
    compare: { columns: ["deepseek-flash", "deepseek-v4-pro"], rows: [
      { criterion: "Entrada sin caché, por millón", values: ["0,15 USD (0,30 en pico)", "0,66 USD (1,32 en pico)"] },
      { criterion: "Salida, por millón", values: ["0,60 USD (1,20 en pico)", "1,98 USD (3,96 en pico)"] },
      { criterion: "Peticiones simultáneas", values: ["2.500", "500"] },
    ] },
    problems: [
      { symptom: "La respuesta llega vacía o solo con espacios", fix: "La guía avisa de que puede ocurrir: comprueba el contenido y reintenta, ajustando la instrucción.", source: deepseekJson },
      { symptom: "El coste es el doble del esperado", fix: "Revisa la hora: en pico las tarifas se duplican.", source: deepseekPricing },
    ],
  },
  lovable: {
    slug: "lovable", checked,
    title: "Pedir un formulario con reglas y contar créditos",
    goal: "Comprobar que lo generado cumple lo pedido antes de ampliar el proyecto.",
    needs: "Una cuenta gratuita. Sin datos reales ni claves.",
    input: "«Crea una página con un formulario de reserva: nombre obligatorio y personas entre 1 y 8. Muestra un error junto al campo y no envíes nada si falta algo. Sin base de datos.»",
    steps: ["Planifica primero y corrige el plan antes de construir.", "Construye y prueba: nombre vacío, 0, 1, 8 y 9 personas.", "Recorre el formulario solo con el teclado.", "Mira en el historial cuántos créditos gastó cada mensaje."],
    expected: ["Nombre vacío, 0 y 9 personas muestran error y no envían.", "1 y 8 personas se aceptan.", `Con los ejemplos que publica Lovable (página ${String(lovableExamples.landing).replace(".", ",")}, acceso ${String(lovableExamples.auth).replace(".", ",")} y tres retoques de ${String(lovableExamples.tweak).replace(".", ",")}) serían ${lovableTotal} créditos: justo dentro de los 5 diarios gratuitos. Es orientativo: tu encargo puede costar más.`],
    compare: { columns: ["Lovable", "Bolt.new"], rows: [
      { criterion: "Cómo mide el uso", values: ["Créditos por mensaje", "Tokens"] },
      { criterion: "Plan gratuito", values: ["5 créditos al día, 30 al mes", "1 M de tokens al mes, 300.000 al día"] },
      { criterion: "Primer plan de pago", values: ["25 USD al mes", "25 USD al mes"] },
      { criterion: "Entrenamiento con tu contenido", values: ["Puede usarlo; exclusión en ajustes, solo hacia el futuro", "Puede usarlo; exclusión gratuita"] },
    ] },
    problems: [
      { symptom: "El gasto no cuadra al momento", fix: "La documentación avisa de que el uso puede tardar en reflejarse.", source: lovablePlans },
      { symptom: "He agotado los créditos del día", fix: "Los créditos diarios gratuitos se reinician a las 00:00 UTC, con un tope de 30 al mes.", source: lovablePlans },
      { symptom: "Quiero un dominio propio", fix: "No está en el plan gratuito; la publicación sí está incluida.", source: lovablePlans },
    ],
  },
  "microsoft-copilot": {
    slug: "microsoft-copilot", checked,
    title: "Resumir un acta y revisar tu privacidad",
    goal: "Comprobar que no inventa acuerdos y dejar el entrenamiento como quieres antes de subir nada.",
    needs: "Una cuenta de Microsoft. Si usabas la aplicación anterior, revisa primero el aviso de abajo.",
    input: "«Acta: 3 de junio. Se aprueba cambiar el horario de atención a 9:00–15:00 desde septiembre. Luis preparará el cartel. No se decidió la fecha de la próxima reunión.» Pide: «Lista acuerdos, responsables y fechas. Indica lo que no se decidió.»",
    steps: ["Abre los controles de privacidad y decide la opción de entrenamiento.", "Pega el acta, sin datos reales, y envía la petición.", "Contrasta cada línea con el texto."],
    expected: ["Un acuerdo: horario de 9:00 a 15:00 desde septiembre.", "Un responsable: Luis, del cartel, sin fecha límite.", "Próxima reunión: sin decidir. Una fecha concreta sería inventada."],
    compare: { columns: ["Copilot (consumo)", "Copilot Chat (según su FAQ)"], rows: [
      { criterion: "Entrenamiento con tus conversaciones", values: ["La FAQ de la aplicación anterior dice que sí, salvo exclusión", "La FAQ dice que no"] },
      { criterion: "Archivos subidos", values: ["Guardados hasta 18 meses, según la FAQ anterior", "No consta en lo leído"] },
    ] },
    problems: [
      { symptom: "Quiero conservar chats de la aplicación anterior", fix: "La FAQ pedía iniciar sesión en la aplicación nueva antes del 31 de diciembre de 2026.", source: copilotFaq },
      { symptom: "No encuentro el control de entrenamiento en la app nueva", fix: "Consulta la página de datos y privacidad de la versión actual: las instrucciones de la anterior pueden no coincidir.", source: copilotOverview },
    ],
  },
  grammarly: {
    slug: "grammarly", checked,
    title: "Medir qué corrige en español",
    goal: "Saber cuántos errores reales detecta en tu idioma antes de pagar.",
    needs: "Una cuenta gratuita y conexión: no funciona sin ella.",
    input: "Copia con los cinco errores: «Ayer emos revisado los informes que nos envio Ana. Habían muchas cifras repetidas, asique vamos ha corregirlas antes del viernes»",
    steps: ["Pega la frase en el editor.", "Anota qué errores marca, sin aceptar nada todavía.", "Cuenta también las sugerencias que cambian el sentido.", "Repite con un texto tuyo sin datos personales."],
    expected: ["Errores: «emos» (hemos), «envio» (envió), «Habían» (Había), «asique» (así que), «vamos ha» (vamos a).", "Cinco detectados es el máximo; anota cuántos encuentra.", "Si ofrece otra variante de español, no lo cuentes como error suyo."],
    compare: { columns: ["Grammarly", "Un asistente general (ChatGPT o Claude)"], rows: [
      { criterion: "Cómo trabaja", values: ["Marca sobre el texto mientras escribes", "Reescribe cuando se lo pides"] },
      { criterion: "Control de los cambios", values: ["Aceptas o rechazas cada uno", "Tienes que pedir la lista de cambios"] },
      { criterion: "Español", values: ["La ficha recoge corrección en tres variantes; la ayuda leída solo describe variantes de inglés", "Comprueba con la misma frase"] },
    ] },
    problems: [
      { symptom: "No encuentro cómo elegir la variante de español", fix: "La ayuda leída solo describe la selección de variantes de inglés: comprueba el ajuste en tu cuenta.", source: grammarlyStart },
      { symptom: "No funciona sin conexión", fix: "Es un servicio en la nube y necesita conexión.", source: grammarlyStart },
    ],
  },
} satisfies Record<string, Workflow>);
