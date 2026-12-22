// Flujos de trabajo propuestos para las fichas prioritarias. Están escritos a partir de la documentación oficial
// enlazada y NO se han ejecutado: por eso lo que se da es una entrada de ejemplo con respuestas conocidas de antemano,
// para que el lector compruebe el resultado. No se describe ninguna salida como observada.
export type WorkflowProblem = { symptom: string; fix: string; source: { title: string; href: string } };
export type Workflow = {
  slug: string; checked: string; title: string; goal: string; needs: string;
  input: string; steps: string[]; expected: string[]; problems: WorkflowProblem[];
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
