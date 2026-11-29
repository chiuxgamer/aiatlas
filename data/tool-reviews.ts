export type ToolReview = { checked: string; access: "free"; note: string; source: string };

const checked = "2026-11-25";
const checked2 = "2026-11-28";

export const toolReviews: Partial<Record<string, ToolReview>> = {
  chatgpt: { checked, access: "free", note: "ChatGPT Free incluye un acceso limitado a carga de archivos y análisis de datos. Algunas herramientas tienen cupos separados.", source: "https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq" },
  claude: { checked, access: "free", note: "Anthropic ofrece Claude Free. La documentación detalla los tipos de archivos admitidos; los límites dependen de la modalidad de acceso.", source: "https://claude.com/pricing" },
  gemini: { checked, access: "free", note: "Google documenta un nivel sin plan de IA de pago. Los límites de la app varían según la cuenta, el modelo y la función.", source: "https://support.google.com/gemini/answer/16275805?hl=es" },
  cursor: { checked, access: "free", note: "Cursor documenta una modalidad Free con cupos. Los planes anteriores pueden aplicar reglas distintas.", source: "https://prod.cursor.com/help/models-and-usage/usage-limits" },
  perplexity: { checked, access: "free", note: "El plan Standard da acceso a búsquedas generales. El proveedor detalla por separado los límites de búsquedas avanzadas y los planes de pago.", source: "https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you" },
  notebooklm: { checked, access: "free", note: "Google distingue el acceso estándar y los cupos ampliados por plan. Comprueba los límites vigentes para tu cuenta y región.", source: "https://support.google.com/gemininotebook/answer/16213268?hl=es-MX" },
  n8n: { checked, access: "free", note: "Community Edition se instala por cuenta propia y permite los usos de su licencia sin cuota. n8n Cloud tiene una prueba temporal.", source: "https://n8n.io/pricing/" },
  "capcut-ai": { checked, access: "free", note: "CapCut publica un plan Gratis con edición básica. Comprueba las funciones y recursos del proyecto antes de exportar.", source: "https://www.capcut.com/es-es/pricing/" },
  "adobe-firefly": { checked, access: "free", note: "Adobe ofrece un nivel gratuito con acceso limitado a funciones generativas.", source: "https://www.adobe.com/es/products/firefly/plans.html" },
  poe: { checked, access: "free", note: "Las cuentas sin suscripción reciben puntos que se renuevan cada 24 horas. El coste depende del bot.", source: "https://help.poe.com/hc/es/articles/19944206309524-Preguntas-frecuentes-sobre-Poe" },
  gamma: { checked, access: "free", note: "El plan Free permite crear hasta diez diapositivas por instrucción y exportar en PDF y PPTX.", source: "https://gamma.app/es/pricing" },
  comfyui: { checked, access: "free", note: "El software local se distribuye con su código y licencia. Los modelos, extensiones y servicios alojados tienen sus propios requisitos.", source: "https://github.com/Comfy-Org/ComfyUI" },
  elevenlabs: { checked: checked2, access: "free", note: "El plan Free incluye 10.000 créditos al mes y tres proyectos en Studio. Los planes de pago añaden licencia comercial y clonación de voz.", source: "https://elevenlabs.io/pricing" },
  "mistral-ai": { checked: checked2, access: "free", note: "Le Chat tiene un nivel Free con mensajes, búsquedas web y sesiones de código limitados. Los límites exactos no se publican como cifra.", source: "https://mistral.ai/pricing" },
  suno: { checked: checked2, access: "free", note: "El plan Free ofrece 50 créditos de canción al día, sin derechos de uso comercial ni descargas mensuales incluidas.", source: "https://suno.com/pricing" },
};
