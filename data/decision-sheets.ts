// Hojas de decisión de las fichas con guía: cinco preguntas, la misma estructura y el estado de cada respuesta.
// «verificado»: lo dice la página oficial enlazada, leída el día indicado. «no-consta»: la página leída no lo indica.
// «no-leido»: no se pudo leer (error de acceso o página vacía). Nada se basa en pruebas de uso propias.
import type { TrainingStatus } from "./training-use.ts";
import type { Output } from "./research.ts";

export type SheetStatus = "verificado" | "no-consta" | "no-leido";
export type SheetSource = { title: string; href: string; updated?: string };
export type SheetQuestion = "entrenamiento" | "exclusion" | "propiedad" | "comercial" | "coste";
export type SheetItem = { answer: string; status: SheetStatus; sources: SheetSource[] };
export type DecisionSheet = {
  slug: string; checked: string;
  training: TrainingStatus; output: Output;
  items: Record<SheetQuestion, SheetItem>;
  unknown: string[];
};

export const sheetQuestions: Record<SheetQuestion, string> = {
  entrenamiento: "¿Usan lo que subes para entrenar?",
  exclusion: "¿Cómo se evita?",
  propiedad: "¿De quién es el resultado?",
  comercial: "¿Se puede usar con fines comerciales?",
  coste: "¿Cuánto cuesta empezar?",
};
export const sheetStatusLabels: Record<SheetStatus, string> = { verificado: "Leído en la fuente", "no-consta": "No consta", "no-leido": "No se pudo leer" };

const s = (title: string, href: string, updated?: string): SheetSource => ({ title, href, updated });
const ok = (answer: string, ...sources: SheetSource[]): SheetItem => ({ answer, status: "verificado", sources });
const missing = (answer: string, ...sources: SheetSource[]): SheetItem => ({ answer, status: "no-consta", sources });
const unread = (answer: string, ...sources: SheetSource[]): SheetItem => ({ answer, status: "no-leido", sources });
const checked = "2026-12-22";

const geminiHub = s("Centro de privacidad de las aplicaciones de Gemini", "https://support.google.com/gemini/answer/13594961", "14 de diciembre de 2026");
const googleTerms = s("Condiciones de Google (versión mostrada: Suecia)", "https://policies.google.com/terms", "en vigor desde el 30 de julio de 2026");
const openaiTraining = s("OpenAI · Uso de datos para mejorar los modelos", "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance");
const openaiEu = s("OpenAI · Condiciones para la UE", "https://openai.com/policies/eu-terms-of-use/", "16 de enero de 2026");
const n8nTerms = s("n8n · Condiciones de autoservicio", "https://n8n.io/legal/self-serve-terms/", "26 de octubre de 2026");
const n8nPrivacy = s("n8n · Política de privacidad", "https://n8n.io/legal/privacy/", "21 de diciembre de 2026");
const comfyTerms = s("Comfy · Condiciones de los productos en la nube", "https://www.comfy.org/terms-of-service", "13 de mayo de 2026");
const comfyDesktop = s("Comfy · Privacidad de la aplicación de escritorio", "https://www.comfy.org/privacy/desktop/", "3 de junio de 2026");
const comfyPricing = s("Comfy Cloud · Precios", "https://www.comfy.org/cloud/pricing");
const comfyLicense = s("ComfyUI · Licencia GPL-3.0", "https://github.com/Comfy-Org/ComfyUI/blob/master/LICENSE");
const capcutPrivacy = s("CapCut · Política de privacidad", "https://www.capcut.com/clause/privacy", "15 de abril de 2026");
const capcutTerms = s("CapCut · Condiciones del servicio", "https://www.capcut.com/clause/terms-of-service", "15 de abril de 2026");
const capcutMaterials = s("CapCut · Licencia de materiales", "https://www.capcut.com/clause/material-license-agreement", "22 de enero de 2026");
const klingTerms = s("Kling AI · Condiciones del servicio", "https://kling.ai/docs/user-policy", "18 de diciembre de 2026");
const runwayTerms = s("Runway · Condiciones de uso", "https://runway.com/terms-of-use", "23 de octubre de 2026");
const runwayPricing = s("Runway · Precios", "https://runway.com/pricing", "22 de diciembre de 2026");
const hfTerms = s("Higgsfield · Condiciones de uso", "https://higgsfield.ai/terms-of-use-agreement", "16 de diciembre de 2026");
const hfPrivacy = s("Higgsfield · Privacidad", "https://higgsfield.ai/privacy", "16 de diciembre de 2026");
const hfPricing = s("Higgsfield · Precios (versión en texto)", "https://higgsfield.ai/pricing.md", "22 de diciembre de 2026");

export const decisionSheets: Record<string, DecisionSheet> = {
  gemini: { slug: "gemini", checked, training: "opt-out", output: "sin-reclamo", items: {
    entrenamiento: ok("En cuentas personales, según tus ajustes, Google puede usar tu historial para entrenar modelos generativos. Las cuentas de trabajo o estudios pueden tener otras condiciones.", geminiHub),
    exclusion: ok("Desactiva el historial de las aplicaciones de Gemini: los chats futuros no se usan para entrenar salvo que envíes comentarios. La revisión por personas puede darse igualmente.", geminiHub),
    propiedad: ok("Google indica que no reclama la propiedad del contenido generado y que lo tuyo sigue siendo tuyo.", googleTerms),
    comercial: ok("Las condiciones no separan gratis y pago. Prohíben usar el contenido generado para desarrollar modelos de aprendizaje automático o tecnología de IA relacionada.", googleTerms),
    coste: ok("Hay modalidad gratuita con límites sin cifra. En España, Google AI Plus 4,99 €/mes y AI Pro 21,99 €/mes (precios comprobados el 21 de diciembre).", s("Planes de Gemini para España", "https://gemini.google/es/subscriptions/?gl=ES&hl=es")),
  }, unknown: ["Si el historial viene activado por defecto en los chats de texto", "Las condiciones de la versión para España: la leída mostraba Suecia"] },
  chatgpt: { slug: "chatgpt", checked, training: "opt-out", output: "cedido", items: {
    entrenamiento: ok("En Free, Plus y Pro OpenAI puede usar tu contenido para entrenar. En Business, Enterprise, Edu y la API no lo hace por defecto.", openaiTraining),
    exclusion: ok("En Ajustes, Controles de datos, desactiva «Improve the model for everyone», o pide «Do not train on my content» en el portal de privacidad. Si puntúas una respuesta, esa conversación aún puede usarse.", openaiTraining),
    propiedad: ok("Conservas tus derechos sobre lo que introduces y la salida es tuya, según las condiciones para la UE.", openaiEu),
    comercial: ok("Las condiciones contemplan el uso comercial con un anexo propio. No permiten desarrollar modelos competidores ni presentar la salida como hecha por una persona.", openaiEu),
    coste: ok("Hay plan gratuito. ChatGPT Plus: 20 USD al mes de referencia en el centro de ayuda (comprobado el 21 de diciembre); moneda e impuestos varían.", s("OpenAI · Qué es ChatGPT Plus", "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus")),
  }, unknown: ["Límites de mensajes del plan gratuito", "El importe en euros que se cobra en España"] },
  n8n: { slug: "n8n", checked, training: "no-entrena", output: "cedido", items: {
    entrenamiento: ok("n8n indica que no usa el contenido del cliente ni los resultados para entrenar modelos, ni los datos personales del servicio.", n8nTerms, n8nPrivacy),
    exclusion: ok("La telemetría se puede desactivar en la edición autoalojada; en n8n Cloud no. Los modelos de terceros que conectes a tus flujos tienen sus propias condiciones.", n8nPrivacy),
    propiedad: ok("Conservas los derechos sobre tu contenido; las condiciones de IA indican que el resultado generado con sus funciones de IA es del cliente.", n8nTerms, s("n8n · Condiciones de IA", "https://n8n.io/legal/ai-terms/", "6 de julio de 2026")),
    comercial: ok("Las condiciones de autoservicio limitan el software licenciado a fines internos del negocio: no permiten venderlo ni transferirlo. Revisa la licencia antes de ofrecerlo como servicio.", n8nTerms),
    coste: ok("Edición autoalojada sin cuota. n8n Cloud desde 20 €/mes con facturación anual, sin impuestos; no hay plan gratuito permanente en la nube.", s("n8n · Precios", "https://n8n.io/pricing/")),
  }, unknown: ["El texto de la Sustainable Use License: su página de documentación no se encontró", "El precio con facturación mensual"] },
  comfyui: { slug: "comfyui", checked, training: "no-entrena", output: "cedido", items: {
    entrenamiento: ok("En los productos de Comfy en la nube, no usan tus entradas ni salidas para entrenar. En la aplicación de escritorio, los prompts y lo generado se quedan en tu equipo.", comfyTerms, comfyDesktop),
    exclusion: ok("En escritorio la analítica es voluntaria y se cambia en Ajustes, Telemetría. Ejecutado en local, el núcleo no descarga nada si no lo pides.", comfyDesktop),
    propiedad: ok("En la nube conservas los derechos sobre tus datos y sobre lo que generas.", comfyTerms),
    comercial: ok("Comfy indica que los modelos disponibles en su nube permiten uso comercial. En local, cada modelo que instales tiene su propia licencia, además de la GPL-3.0 del programa.", comfyPricing, comfyLicense),
    coste: ok("La aplicación de escritorio es gratuita (pagas el equipo). Comfy Cloud: 5 ejecuciones gratis de prueba y desde 20 USD al mes, o 16 USD al mes pagando 192 USD al año, sin impuestos.", comfyPricing),
  }, unknown: ["La licencia de cada modelo que instales en local", "Coste de electricidad y hardware en tu caso"] },
  "capcut-ai": { slug: "capcut-ai", checked, training: "sin-exclusion", output: "no-consta", items: {
    entrenamiento: ok("La política de privacidad usa la información, incluidos prompts y archivos enviados a las funciones de IA, para entrenar y mejorar tecnología.", capcutPrivacy),
    exclusion: missing("No consta ninguna opción para excluirte del entrenamiento en la política leída; las exclusiones que describe son de publicidad y correos.", capcutPrivacy),
    propiedad: missing("Indican que no son dueños de tu contenido, pero les concedes una licencia amplia, sublicenciable y perpetua. La propiedad de lo generado por IA no se aborda en lo leído.", capcutTerms),
    comercial: ok("Los materiales de CapCut son por defecto para uso personal y no comercial, salvo los marcados como de doble uso; los sonidos no deben usarse con fines comerciales.", capcutMaterials),
    coste: unread("Hay funciones gratuitas. El precio de los planes de pago no se pudo comprobar para España: la página muestra importes según la conexión.", capcutTerms),
  }, unknown: ["Precio vigente en España", "Titularidad de las imágenes y vídeos generados", "El final de las condiciones solo se leyó resumido"] },
  kling: { slug: "kling", checked, training: "opt-out", output: "restringido", items: {
    entrenamiento: ok("Sus condiciones permiten usar el contenido para crear, probar, mejorar y entrenar modelos.", klingTerms),
    exclusion: ok("Puedes revocar la autorización escribiendo a support@kling.ai.", klingTerms),
    propiedad: ok("Las condiciones te atribuyen la propiedad intelectual del contenido, en la medida en que la ley lo permita.", klingTerms),
    comercial: ok("Atención: las condiciones generales exigen permiso escrito para usar el resultado con fines comerciales, y piden identificar la marca Kling AI al usarlo o distribuirlo.", klingTerms),
    coste: unread("No se pudieron leer los precios: las páginas cargan sin texto de planes.", s("Kling AI", "https://kling.ai/")),
  }, unknown: ["Si las condiciones del servicio de pago conceden permiso comercial", "Precios y límites gratuitos", "La política de privacidad"] },
  runway: { slug: "runway", checked, training: "sin-exclusion", output: "sin-reclamo", items: {
    entrenamiento: ok("Sus condiciones indican que entradas y salidas pueden usarse para entrenar y mejorar sus modelos.", runwayTerms),
    exclusion: missing("No consta una opción para excluirte del entrenamiento en las condiciones ni en la política de privacidad leídas.", runwayTerms),
    propiedad: ok("Runway indica que no reclama la propiedad de tus entradas ni de las salidas.", runwayTerms),
    comercial: ok("No restringe el uso comercial de las salidas, sujeto al cumplimiento del acuerdo.", runwayTerms),
    coste: ok("Gratis: 125 créditos una sola vez. Standard: 15 USD al mes, o 12 USD al mes pagando 144 USD al año, más impuestos; sin marca de agua.", runwayPricing),
  }, unknown: ["Si el plan gratuito añade marca de agua", "El artículo de ayuda sobre derechos de uso (error de acceso)"] },
  higgsfield: { slug: "higgsfield", checked, training: "opt-out", output: "sin-reclamo", items: {
    entrenamiento: ok("Usan el contenido para entrenar y mejorar sus modelos y los de sus filiales. Los acuerdos de empresa lo excluyen.", hfPrivacy, hfTerms),
    exclusion: ok("Para que deje de usarse hay que borrar el contenido o la cuenta; solo tiene efecto hacia delante.", hfTerms),
    propiedad: ok("No reclaman la propiedad de tus entradas ni de las salidas.", hfTerms),
    comercial: ok("No restringen el uso comercial de las salidas. Pueden incluir marcas de agua o señales de procedencia legibles por máquina.", hfTerms),
    coste: ok("Plan gratuito sin créditos mensuales y con acceso limitado a modelos. Starter: 19 USD al mes por 270 créditos, sin IVA ni impuestos locales.", hfPricing),
  }, unknown: ["Precio en euros en España", "Qué modelos de terceros añaden condiciones propias"] },
};
