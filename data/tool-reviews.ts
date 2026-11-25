export type ToolReview = { checked: string; access: "free"; note: string; source: string };

const checked = "2026-11-25";

export const toolReviews: Partial<Record<string, ToolReview>> = {
  chatgpt: { checked, access: "free", note: "ChatGPT Free incluye un acceso limitado a carga de archivos y análisis de datos. Algunas herramientas tienen cupos separados.", source: "https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq" },
  claude: { checked, access: "free", note: "Anthropic ofrece Claude Free. La documentación detalla los tipos de archivos admitidos; los límites dependen de la modalidad de acceso.", source: "https://claude.com/pricing" },
  gemini: { checked, access: "free", note: "Google documenta un nivel sin plan de IA de pago. Los límites de la app varían según la cuenta, el modelo y la función.", source: "https://support.google.com/gemini/answer/16275805?hl=es" },
  cursor: { checked, access: "free", note: "Cursor documenta una modalidad Free con cupos. Los planes anteriores pueden aplicar reglas distintas.", source: "https://prod.cursor.com/help/models-and-usage/usage-limits" },
  perplexity: { checked, access: "free", note: "El plan Standard da acceso a búsquedas generales. El proveedor detalla por separado los límites de búsquedas avanzadas y los planes de pago.", source: "https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you" },
  notebooklm: { checked, access: "free", note: "Google distingue el acceso estándar y los cupos ampliados por plan. Comprueba los límites vigentes para tu cuenta y región.", source: "https://support.google.com/gemininotebook/answer/16213268?hl=es-MX" },
  n8n: { checked, access: "free", note: "Community Edition se instala por cuenta propia y permite los usos de su licencia sin cuota. n8n Cloud tiene una prueba temporal.", source: "https://n8n.io/pricing/" },
};
