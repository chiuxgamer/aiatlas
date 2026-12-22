// Hojas de decisión de las fichas con guía: cinco preguntas, la misma estructura y el estado de cada respuesta.
// «verificado»: lo dice la página oficial enlazada, leída el día indicado. «no-consta»: la página leída no lo indica.
// «no-leido»: no se pudo leer (error de acceso o página vacía). Nada se basa en pruebas de uso propias.
import type { TrainingStatus } from "./training-use.ts";
import type { Output } from "./research.ts";

export type SheetStatus = "verificado" | "no-consta" | "no-leido";
/** Qué clase de documento es: no es lo mismo un permiso en las condiciones que en la política de privacidad. */
export type SourceKind = "condiciones" | "privacidad" | "precios" | "ayuda" | "licencia" | "web";
export type SheetSource = { title: string; href: string; kind: SourceKind; updated?: string };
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

const s = (kind: SourceKind, title: string, href: string, updated?: string): SheetSource => ({ kind, title, href, updated });
const ok = (answer: string, ...sources: SheetSource[]): SheetItem => ({ answer, status: "verificado", sources });
const missing = (answer: string, ...sources: SheetSource[]): SheetItem => ({ answer, status: "no-consta", sources });
const unread = (answer: string, ...sources: SheetSource[]): SheetItem => ({ answer, status: "no-leido", sources });
const checked = "2026-12-22";

const geminiHub = s("privacidad", "Centro de privacidad de las aplicaciones de Gemini", "https://support.google.com/gemini/answer/13594961", "14 de diciembre de 2026");
const googleTerms = s("condiciones", "Condiciones de Google (versión mostrada: Suecia)", "https://policies.google.com/terms", "en vigor desde el 30 de julio de 2026");
const openaiTraining = s("ayuda", "OpenAI · Uso de datos para mejorar los modelos", "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance");
const openaiEu = s("condiciones", "OpenAI · Condiciones para la UE", "https://openai.com/policies/eu-terms-of-use/", "16 de enero de 2026");
const n8nTerms = s("condiciones", "n8n · Condiciones de autoservicio", "https://n8n.io/legal/self-serve-terms/", "26 de octubre de 2026");
const n8nPrivacy = s("privacidad", "n8n · Política de privacidad", "https://n8n.io/legal/privacy/", "21 de diciembre de 2026");
const comfyTerms = s("condiciones", "Comfy · Condiciones de los productos en la nube", "https://www.comfy.org/terms-of-service", "13 de mayo de 2026");
const comfyDesktop = s("privacidad", "Comfy · Privacidad de la aplicación de escritorio", "https://www.comfy.org/privacy/desktop/", "3 de junio de 2026");
const comfyPricing = s("precios", "Comfy Cloud · Precios", "https://www.comfy.org/cloud/pricing");
const comfyLicense = s("licencia", "ComfyUI · Licencia GPL-3.0", "https://github.com/Comfy-Org/ComfyUI/blob/master/LICENSE");
const capcutPrivacy = s("privacidad", "CapCut · Política de privacidad", "https://www.capcut.com/clause/privacy", "15 de abril de 2026");
const capcutTerms = s("condiciones", "CapCut · Condiciones del servicio", "https://www.capcut.com/clause/terms-of-service", "15 de abril de 2026");
const capcutMaterials = s("licencia", "CapCut · Licencia de materiales", "https://www.capcut.com/clause/material-license-agreement", "22 de enero de 2026");
const klingTerms = s("condiciones", "Kling AI · Condiciones del servicio", "https://kling.ai/docs/user-policy", "18 de diciembre de 2026");
const runwayTerms = s("condiciones", "Runway · Condiciones de uso", "https://runway.com/terms-of-use", "23 de octubre de 2026");
const runwayPricing = s("precios", "Runway · Precios", "https://runway.com/pricing", "22 de diciembre de 2026");
const runwayPrivacy = s("privacidad", "Runway · Política de privacidad", "https://runway.com/privacy-policy", "23 de octubre de 2026");
const hfTerms = s("condiciones", "Higgsfield · Condiciones de uso", "https://higgsfield.ai/terms-of-use-agreement", "16 de diciembre de 2026");
const hfPrivacy = s("privacidad", "Higgsfield · Privacidad", "https://higgsfield.ai/privacy", "16 de diciembre de 2026");
const hfPricing = s("precios", "Higgsfield · Precios (versión en texto)", "https://higgsfield.ai/pricing.md", "22 de diciembre de 2026");

export const decisionSheets: Record<string, DecisionSheet> = {
  gemini: { slug: "gemini", checked, training: "opt-out", output: "sin-reclamo", items: {
    entrenamiento: ok("En cuentas personales, según tus ajustes, Google puede usar tu historial para entrenar modelos generativos. Las cuentas de trabajo o estudios pueden tener otras condiciones.", geminiHub),
    exclusion: ok("Desactiva el historial de las aplicaciones de Gemini: los chats futuros no se usan para entrenar salvo que envíes comentarios. La revisión por personas puede darse igualmente.", geminiHub),
    propiedad: ok("Google indica que no reclama la propiedad del contenido generado y que lo tuyo sigue siendo tuyo.", googleTerms),
    comercial: ok("Las condiciones no separan gratis y pago. Prohíben usar el contenido generado para desarrollar modelos de aprendizaje automático o tecnología de IA relacionada.", googleTerms),
    coste: ok("Hay modalidad gratuita con límites sin cifra. En España, Google AI Plus 4,99 €/mes y AI Pro 21,99 €/mes (precios comprobados el 21 de diciembre).", s("precios", "Planes de Gemini para España", "https://gemini.google/es/subscriptions/?gl=ES&hl=es")),
  }, unknown: ["Si el historial viene activado por defecto en los chats de texto", "Las condiciones de la versión para España: la leída mostraba Suecia"] },
  chatgpt: { slug: "chatgpt", checked, training: "opt-out", output: "cedido", items: {
    entrenamiento: ok("En Free, Plus y Pro OpenAI puede usar tu contenido para entrenar. En Business, Enterprise, Edu y la API no lo hace por defecto.", openaiTraining),
    exclusion: ok("En Ajustes, Controles de datos, desactiva «Improve the model for everyone», o pide «Do not train on my content» en el portal de privacidad. Si puntúas una respuesta, esa conversación aún puede usarse.", openaiTraining),
    propiedad: ok("Conservas tus derechos sobre lo que introduces y la salida es tuya, según las condiciones para la UE.", openaiEu),
    comercial: ok("Las condiciones contemplan el uso comercial con un anexo propio. No permiten desarrollar modelos competidores ni presentar la salida como hecha por una persona.", openaiEu),
    coste: ok("Hay plan gratuito. ChatGPT Plus: 20 USD al mes de referencia en el centro de ayuda (comprobado el 21 de diciembre); moneda e impuestos varían.", s("ayuda", "OpenAI · Qué es ChatGPT Plus", "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus")),
  }, unknown: ["Límites de mensajes del plan gratuito", "El importe en euros que se cobra en España"] },
  n8n: { slug: "n8n", checked, training: "no-entrena", output: "cedido", items: {
    entrenamiento: ok("n8n indica que no usa el contenido del cliente ni los resultados para entrenar modelos, ni los datos personales del servicio.", n8nTerms, n8nPrivacy),
    exclusion: ok("La telemetría se puede desactivar en la edición autoalojada; en n8n Cloud no. Los modelos de terceros que conectes a tus flujos tienen sus propias condiciones.", n8nPrivacy),
    propiedad: ok("Conservas los derechos sobre tu contenido; las condiciones de IA indican que el resultado generado con sus funciones de IA es del cliente.", n8nTerms, s("condiciones", "n8n · Condiciones de IA", "https://n8n.io/legal/ai-terms/", "6 de julio de 2026")),
    comercial: ok("Las condiciones de autoservicio limitan el software licenciado a fines internos del negocio: no permiten venderlo ni transferirlo. Revisa la licencia antes de ofrecerlo como servicio.", n8nTerms),
    coste: ok("Edición autoalojada sin cuota. n8n Cloud desde 20 €/mes con facturación anual, sin impuestos; no hay plan gratuito permanente en la nube.", s("precios", "n8n · Precios", "https://n8n.io/pricing/")),
  }, unknown: ["El texto de la Sustainable Use License: su página de documentación no se encontró", "El precio con facturación mensual"] },
  comfyui: { slug: "comfyui", checked, training: "no-entrena", output: "cedido", items: {
    entrenamiento: ok("En los productos de Comfy en la nube, no usan tus entradas ni salidas para entrenar. En la aplicación de escritorio, los prompts y lo generado se quedan en tu equipo.", comfyTerms, comfyDesktop),
    exclusion: ok("En escritorio la analítica es voluntaria y se cambia en Ajustes, Telemetría. Ejecutado en local, el núcleo no descarga nada si no lo pides.", comfyDesktop),
    propiedad: ok("En la nube conservas los derechos sobre tus datos y sobre lo que generas.", comfyTerms),
    comercial: ok("Comfy indica que los modelos disponibles en su nube permiten uso comercial. En local, cada modelo que instales tiene su propia licencia, además de la GPL-3.0 del programa.", comfyPricing, comfyLicense),
    coste: ok("La aplicación de escritorio es gratuita (pagas el equipo). Comfy Cloud: 5 ejecuciones gratis de prueba y desde 20 USD al mes, o 16 USD al mes pagando 192 USD al año, sin impuestos.", comfyPricing),
  }, unknown: ["La licencia de cada modelo que instales en local", "Coste de electricidad y hardware en tu caso"] },
  "capcut-ai": { slug: "capcut-ai", checked, training: "sin-exclusion", output: "no-consta", items: {
    entrenamiento: ok("La política de privacidad (encabezado «uk») usa lo que envías a las funciones de IA, incluidos prompts y archivos, para entrenar y mejorar tecnología; en el EEE y Reino Unido se apoya en interés legítimo. Los datos de cara o cuerpo de los efectos no se conservan.", capcutPrivacy),
    exclusion: missing("No consta una opción de exclusión del entrenamiento en la parte leída. La lista de derechos del EEE se cortó antes de ver el de oposición: compruébalo si vives en la UE.", capcutPrivacy),
    propiedad: missing("Indican que no son dueños de tu contenido, pero les concedes una licencia amplia, sublicenciable y perpetua. La propiedad de lo generado por IA no se aborda en lo leído.", capcutTerms),
    comercial: ok("Los materiales de CapCut son por defecto para uso personal y no comercial, salvo los marcados como de doble uso; los sonidos no deben usarse con fines comerciales.", capcutMaterials),
    coste: unread("Hay funciones gratuitas. El precio de los planes de pago no se pudo comprobar para España: la página muestra importes según la conexión.", capcutTerms),
  }, unknown: ["Precio vigente en España", "Titularidad de las imágenes y vídeos generados", "Si en el EEE puedes oponerte al entrenamiento", "Si la licencia sobre tu contenido se excluye en el EEE: solo se vio en un resumen"] },
  kling: { slug: "kling", checked, training: "opt-out", output: "restringido", items: {
    entrenamiento: ok("Las condiciones (4.7.3) permiten usar lo que introduces y los datos de uso para entrenar modelos. Ese apartado no nombra las salidas, así que su alcance sobre ellas no está claro.", klingTerms),
    exclusion: ok("Puedes revocar la autorización escribiendo a support@kling.ai; solo vale hacia delante y no consta qué pasa con modelos ya entrenados.", klingTerms),
    propiedad: ok("Las condiciones te atribuyen la propiedad intelectual del contenido, en la medida en que la ley lo permita.", klingTerms),
    comercial: ok("Atención: el apartado 4.6 exige permiso escrito para usar el resultado con fines comerciales y no se encontró excepción por plan. Las condiciones del servicio de pago no se han leído.", klingTerms),
    coste: unread("No se pudieron leer los precios: las páginas cargan sin texto de planes.", s("web", "Kling AI", "https://kling.ai/")),
  }, unknown: ["Si las condiciones del servicio de pago conceden permiso comercial", "Si el entrenamiento alcanza también a las salidas", "Precios y límites gratuitos", "La política de privacidad"] },
  runway: { slug: "runway", checked, training: "sin-exclusion", output: "sin-reclamo", items: {
    entrenamiento: ok("Las condiciones (4.4) indican que entradas y salidas pueden usarse para entrenar. La política de privacidad no menciona el entrenamiento, y los clientes de empresa tienen condiciones aparte que no se han leído.", runwayTerms, runwayPrivacy),
    exclusion: missing("No consta una opción para excluirte en el apartado 4.4 ni en la parte leída de la política de privacidad.", runwayTerms, runwayPrivacy),
    propiedad: ok("Runway indica que no reclama la propiedad de tus entradas ni de las salidas.", runwayTerms),
    comercial: ok("No restringe el uso comercial de las salidas, sujeto al cumplimiento del acuerdo.", runwayTerms),
    coste: ok("Gratis: 125 créditos una sola vez. Standard: 15 USD al mes, o 12 USD al mes pagando 144 USD al año, más impuestos; sin marca de agua.", runwayPricing),
  }, unknown: ["Si el plan gratuito añade marca de agua", "El artículo de ayuda sobre derechos de uso (error de acceso)", "Las condiciones de empresa"] },
  higgsfield: { slug: "higgsfield", checked, training: "opt-out", output: "sin-reclamo", items: {
    entrenamiento: ok("Condiciones (4.4) y privacidad (2.3): usan tu contenido, entradas y salidas para entrenar. Con un acuerdo de empresa (Enterprise Agreement) no lo hacen.", hfTerms, hfPrivacy),
    exclusion: ok("Borrar el contenido o la cuenta evita su uso en adelante. Lo ya incorporado a modelos entrenados no se puede retirar.", hfTerms, hfPrivacy),
    propiedad: ok("No reclaman la propiedad de tus entradas ni de las salidas.", hfTerms),
    comercial: ok("No restringen el uso comercial de las salidas. Pueden incluir marcas de agua o señales de procedencia legibles por máquina.", hfTerms),
    coste: ok("Plan gratuito sin créditos mensuales y con acceso limitado a modelos. Starter: 19 USD al mes por 270 créditos, sin IVA ni impuestos locales.", hfPricing),
  }, unknown: ["Precio en euros en España", "Qué modelos de terceros añaden condiciones propias"] },
};

const nlmPlans = s("ayuda", "Ayuda de NotebookLM · Planes y límites", "https://support.google.com/notebooklm/answer/16213268");
const nlmTerms = s("ayuda", "Ayuda de NotebookLM · Condiciones y derechos", "https://support.google.com/notebooklm/answer/16164461");
const poeTos = s("condiciones", "Poe · Condiciones del servicio", "https://poe.com/tos", "16 de noviembre de 2026");
const adobeApproach = s("web", "Adobe · Enfoque de IA generativa (página informativa)", "https://www.adobe.com/ai/overview/firefly/gen-ai-approach.html");
const adobeGuidelines = s("condiciones", "Adobe · Directrices de uso de IA generativa", "https://www.adobe.com/legal/licenses-terms/adobe-gen-ai-user-guidelines.html", "15 de mayo de 2026");

Object.assign(decisionSheets, {
  notebooklm: { slug: "notebooklm", checked, training: "no-entrena", output: "sin-reclamo", items: {
    entrenamiento: ok("La ayuda indica que tu contenido no se usa para entrenar salvo que envíes comentarios; en cuentas de Workspace o Education, que no se usa para entrenar.", nlmPlans, nlmTerms),
    exclusion: ok("No envíes comentarios sobre respuestas que contengan material que no quieras compartir.", nlmTerms),
    propiedad: ok("Google indica que no reclama la propiedad del contenido original generado. Las fuentes que subes siguen sujetas a los derechos de sus autores.", nlmTerms),
    comercial: missing("No consta una regla específica de uso comercial en las ayudas leídas: se aplican las condiciones de Google y el copyright de tus fuentes.", nlmTerms),
    coste: ok("Gratis con 100 cuadernos y 50 fuentes por cuaderno. Los límites mayores van con los planes de Google AI; en España, Plus 4,99 €/mes y Pro 21,99 €/mes (precios del 21 de diciembre).", nlmPlans, s("precios", "Planes de Gemini para España", "https://gemini.google/es/subscriptions/?gl=ES&hl=es")),
  }, unknown: ["Qué límites exactos recibe cada plan de España", "Cambios de límites: la ayuda avisa de que pueden variar"] },
  poe: { slug: "poe", checked, training: "sin-exclusion", output: "cedido", items: {
    entrenamiento: ok("Las condiciones dan a Quora una licencia amplia sobre tu contenido que, en algunos casos, incluye permitir el entrenamiento de modelos.", poeTos),
    exclusion: missing("No consta en las condiciones una forma de excluirte; la ayuda de Poe no se pudo leer.", poeTos),
    propiedad: ok("Conservas la propiedad de tu contenido y de tus creaciones. No puedes usar las salidas para entrenar o ajustar un modelo sin permiso de Poe.", poeTos),
    comercial: missing("Las condiciones leídas no conceden expresamente el uso comercial. Cada bot puede depender además del proveedor de su modelo.", poeTos),
    coste: unread("No se pudieron leer precios ni límites. Las condiciones solo indican que puede haber límites de mensajes y cómputo y que los puntos no tienen valor en dinero.", poeTos),
  }, unknown: ["Precios, puntos y límites por plan", "Las condiciones de cada bot de terceros", "La política de privacidad"] },
  "adobe-firefly": { slug: "adobe-firefly", checked, training: "no-entrena", output: "sin-reclamo", items: {
    entrenamiento: ok("Su página informativa afirma que nunca ha entrenado Firefly con contenido de clientes. Es una página informativa, no las condiciones del contrato.", adobeApproach),
    exclusion: ok("Según esa página no hace falta excluirse. Aun así, los prompts y resultados pueden revisarse de forma automática y manual para prevenir abusos: no introduzcas datos sensibles.", adobeApproach, adobeGuidelines),
    propiedad: ok("Adobe indica que el contenido es tuyo y no reclama su propiedad. No retires las credenciales de contenido que puedan acompañar al archivo.", adobeApproach, adobeGuidelines),
    comercial: missing("No se leyó una regla general de uso comercial por plan. La indemnización de propiedad intelectual se menciona solo para clientes de empresa.", adobeApproach),
    coste: unread("El precio no se pudo revalidar: la página de planes devolvió un error de acceso (403).", s("precios", "Adobe Firefly · Planes", "https://www.adobe.com/es/products/firefly/plans.html")),
  }, unknown: ["Precio y créditos vigentes en España", "Condiciones de uso comercial de cada plan y de los modelos de terceros"] },
} satisfies Record<string, DecisionSheet>);

const lumaTerms = s("condiciones", "Luma · Condiciones del servicio", "https://lumalabs.ai/legal/tos", "14 de mayo de 2026");
const lumaPrivacy = s("privacidad", "Luma · Política de privacidad", "https://lumalabs.ai/legal/privacy", "20 de abril de 2026");
const lumaPricing = s("precios", "Luma · Precios", "https://lumalabs.ai/pricing");
const hailuoTerms = s("condiciones", "Hailuo · Condiciones del servicio", "https://hailuoai.video/doc/terms-of-service.html", "19 de agosto de 2026");
const hailuoPrivacy = s("privacidad", "Hailuo · Política de privacidad", "https://hailuoai.video/doc/privacy-policy.html", "9 de diciembre de 2025");

Object.assign(decisionSheets, {
  luma: { slug: "luma", checked, training: "sin-exclusion", output: "cedido", items: {
    entrenamiento: ok("Las condiciones (sección 4) dan licencia para entrenar modelos con lo que introduces, también en uso gratuito, y la política de privacidad lo incluye entre sus usos.", lumaTerms, lumaPrivacy),
    exclusion: missing("No consta ninguna opción para excluirte del entrenamiento en lo leído.", lumaTerms, lumaPrivacy),
    propiedad: ok("Las condiciones atribuyen al cliente los derechos sobre la salida.", lumaTerms),
    comercial: ok("Solo puedes usar comercialmente las salidas producidas mientras tenías una suscripción activa. Las gratuitas no quedan cubiertas.", lumaTerms),
    coste: ok("Plus: 30 USD al mes, o 25 pagando 300 al año. La página no lista plan gratuito ni indica el código de moneda.", lumaPricing),
  }, unknown: ["El final de las condiciones: solo se leyó la primera parte", "Cuántos vídeos dan los créditos de cada plan"] },
  hailuo: { slug: "hailuo", checked, training: "no-consta", output: "restringido", items: {
    entrenamiento: missing("Ni las condiciones ni la política de privacidad de la web de Hailuo mencionan el entrenamiento de modelos.", hailuoTerms, hailuoPrivacy),
    exclusion: missing("No consta, porque tampoco se describe el entrenamiento.", hailuoPrivacy),
    propiedad: ok("Indican que no reclaman la propiedad de lo que aportas ni del contenido generado por usuarios.", hailuoTerms),
    comercial: ok("Atención: las condiciones permiten usar el servicio solo para uso personal y no comercial. El uso empresarial del contenido generado queda bajo tu riesgo.", hailuoTerms),
    coste: unread("Las páginas leídas no publican precio ni plan gratuito.", hailuoTerms),
  }, unknown: ["Las condiciones de la API de MiniMax, que pueden ser distintas", "Precios y límites de la web", "Si el contenido se usa para entrenar"] },
} satisfies Record<string, DecisionSheet>);
