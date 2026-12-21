// Solo precios publicados por el proveedor y recogidos en las guías de AIAtlas.
// Cada fila enlaza a la fuente y a la fecha de la comprobación. El importe oficial se muestra siempre en su moneda; la conversión a euros es orientativa y está separada (data/fx.ts).
export type Currency = "EUR" | "USD";

export type PlanPreset = {
  id: string;
  slug: string;
  tool: string;
  plan: string;
  monthly: number;
  currency: Currency;
  note: string;
  source: string;
  checked: string;
  /** Oferta temporal anunciada en la fuente oficial. El cálculo usa siempre el precio habitual (monthly). */
  promo?: { text: string; until?: string };
  /** Se intentó revalidar el 21-dic-2026 sin poder confirmar el importe: se muestra con su fecha antigua y el motivo. */
  notRechecked?: string;
};

/** Última revalidación de tarifas contra las fuentes oficiales. */
export const pricesRechecked = "2026-12-21";

export const planPresets: PlanPreset[] = [
  { id: "gemini-plus", slug: "gemini", tool: "Google Gemini", plan: "Google AI Plus", monthly: 4.99, currency: "EUR", note: "Precio mensual en España", source: "https://gemini.google/es/subscriptions/?gl=ES&hl=es", checked: "2026-12-21" },
  { id: "gemini-pro", slug: "gemini", tool: "Google Gemini", plan: "Google AI Pro", monthly: 21.99, currency: "EUR", note: "Precio mensual en España", source: "https://gemini.google/es/subscriptions/?gl=ES&hl=es", checked: "2026-12-21" },
  { id: "gemini-ultra-1", slug: "gemini", tool: "Google Gemini", plan: "Google AI Ultra (99,99 €)", monthly: 99.99, currency: "EUR", note: "Google publica dos importes para Ultra: este, con límites de uso 5 veces los de AI Pro", source: "https://one.google.com/intl/es_es/about/google-ai-plans/", checked: "2026-12-21" },
  { id: "gemini-ultra-2", slug: "gemini", tool: "Google Gemini", plan: "Google AI Ultra (219,99 €)", monthly: 219.99, currency: "EUR", note: "Google publica dos importes para Ultra: este, con límites de uso 20 veces los de AI Pro", source: "https://one.google.com/intl/es_es/about/google-ai-plans/", checked: "2026-12-21" },
  { id: "chatgpt-plus", slug: "chatgpt", tool: "ChatGPT", plan: "ChatGPT Plus", monthly: 20, currency: "USD", note: "Referencia del centro de ayuda; moneda e impuestos varían", source: "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus", checked: "2026-12-21" },
  { id: "firefly-standard", slug: "adobe-firefly", tool: "Adobe Firefly", plan: "Standard", monthly: 11.17, currency: "EUR", note: "Precio mensual en España", source: "https://www.adobe.com/es/products/firefly/plans.html", checked: "2026-11-25", notRechecked: "La página de planes de Adobe devolvió un error 403 el 21 de diciembre" },
  { id: "firefly-pro", slug: "adobe-firefly", tool: "Adobe Firefly", plan: "Pro", monthly: 22.36, currency: "EUR", note: "Antes de promociones", source: "https://www.adobe.com/es/products/firefly/plans.html", checked: "2026-11-25", notRechecked: "La página de planes de Adobe devolvió un error 403 el 21 de diciembre" },
  { id: "firefly-proplus", slug: "adobe-firefly", tool: "Adobe Firefly", plan: "Pro Plus", monthly: 55.91, currency: "EUR", note: "Antes de promociones", source: "https://www.adobe.com/es/products/firefly/plans.html", checked: "2026-11-25", notRechecked: "La página de planes de Adobe devolvió un error 403 el 21 de diciembre" },
  { id: "capcut-pro", slug: "capcut-ai", tool: "CapCut", plan: "Pro", monthly: 23.99, currency: "EUR", note: "Vista mensual de la tabla oficial", source: "https://www.capcut.com/es-es/pricing/", checked: "2026-11-25", notRechecked: "CapCut muestra precios según la ubicación y no se pudo confirmar la tabla para España el 21 de diciembre" },
  { id: "capcut-ultra", slug: "capcut-ai", tool: "CapCut", plan: "Ultra", monthly: 68, currency: "EUR", note: "Vista mensual de la tabla oficial", source: "https://www.capcut.com/es-es/pricing/", checked: "2026-11-25", notRechecked: "CapCut muestra precios según la ubicación y no se pudo confirmar la tabla para España el 21 de diciembre" },
  { id: "higgsfield-starter", slug: "higgsfield", tool: "Higgsfield", plan: "Starter", monthly: 19, currency: "USD", note: "Referencia en dólares", source: "https://higgsfield.ai/pricing", checked: "2026-11-25" },
  { id: "higgsfield-plus", slug: "higgsfield", tool: "Higgsfield", plan: "Plus", monthly: 59, currency: "USD", note: "Referencia en dólares", source: "https://higgsfield.ai/pricing", checked: "2026-11-25" },
  { id: "n8n-starter", slug: "n8n", tool: "n8n", plan: "Cloud Starter", monthly: 20, currency: "EUR", note: "Con facturación anual", source: "https://n8n.io/pricing/", checked: "2026-11-25" },
  { id: "n8n-pro", slug: "n8n", tool: "n8n", plan: "Cloud Pro", monthly: 50, currency: "EUR", note: "Con facturación anual", source: "https://n8n.io/pricing/", checked: "2026-11-25" },
  { id: "runway-standard", slug: "runway", tool: "Runway", plan: "Standard", monthly: 12, currency: "USD", note: "Por usuario y mes con facturación anual", source: "https://runway.com/pricing", checked: "2026-11-26" },
  { id: "comfy-standard", slug: "comfyui", tool: "ComfyUI", plan: "Comfy Cloud Standard", monthly: 20, currency: "USD", note: "20 USD al mes o 192 USD al año", source: "https://comfy.org/pricing/", checked: "2026-11-25" },
  { id: "claude-pro", slug: "claude", tool: "Claude", plan: "Pro", monthly: 20, currency: "USD", note: "Facturado mes a mes; 17 $/mes con suscripción anual (200 $ por adelantado). La página muestra «$» sin código de moneda y excluye impuestos", source: "https://claude.com/pricing", checked: "2026-12-21" },
  { id: "claude-max", slug: "claude", tool: "Claude", plan: "Max", monthly: 100, currency: "USD", note: "5 veces el uso de Pro y 100 $ al mes en créditos de API, según la página", source: "https://claude.com/pricing", checked: "2026-12-21" },
  { id: "elevenlabs-starter", slug: "elevenlabs", tool: "ElevenLabs", plan: "Starter", monthly: 6, currency: "USD", note: "Facturación mensual; oferta de 1 $ el primer mes hasta el 29 de diciembre de 2026. 30.000 créditos al mes y licencia comercial", source: "https://elevenlabs.io/pricing", checked: "2026-12-21", promo: { text: "Primer mes a 1 $", until: "2026-12-29" } },
  { id: "elevenlabs-creator", slug: "elevenlabs", tool: "ElevenLabs", plan: "Creator", monthly: 22, currency: "USD", note: "Facturación mensual; el primer mes se anuncia a 11 $. 121.000 créditos al mes", source: "https://elevenlabs.io/pricing", checked: "2026-12-21", promo: { text: "Primer mes a 11 $", until: "2026-12-29" } },
  { id: "elevenlabs-pro", slug: "elevenlabs", tool: "ElevenLabs", plan: "Pro", monthly: 99, currency: "USD", note: "Facturación mensual. 600.000 créditos al mes", source: "https://elevenlabs.io/pricing", checked: "2026-12-21" },
  { id: "mistral-pro", slug: "mistral-ai", tool: "Mistral AI", plan: "Vibe Pro (antes Le Chat Pro)", monthly: 14.99, currency: "USD", note: "Sin impuestos; la página de precios ya presenta el asistente como Vibe", source: "https://mistral.ai/pricing", checked: "2026-12-21" },
  { id: "m365-personal", slug: "microsoft-copilot", tool: "Microsoft Copilot", plan: "Microsoft 365 Personal", monthly: 10, currency: "EUR", note: "Precio habitual mensual en España; la página anuncia una oferta para el primer mes", source: "https://www.microsoft.com/es-es/microsoft-copilot/for-individuals", checked: "2026-12-21", promo: { text: "Primer mes a 7 €; la página no indica fecha de fin" } },
  { id: "m365-familia", slug: "microsoft-copilot", tool: "Microsoft Copilot", plan: "Microsoft 365 Familia", monthly: 13, currency: "EUR", note: "De 1 a 6 personas; la IA es solo para propietarios de suscripciones", source: "https://www.microsoft.com/es-es/microsoft-copilot/for-individuals", checked: "2026-12-21" },
  { id: "m365-premium", slug: "microsoft-copilot", tool: "Microsoft Copilot", plan: "Microsoft 365 Premium", monthly: 22, currency: "EUR", note: "Precio habitual mensual; la página anuncia una oferta para el primer mes", source: "https://www.microsoft.com/es-es/microsoft-copilot/for-individuals", checked: "2026-12-21", promo: { text: "Primer mes a 15 €; la página no indica fecha de fin" } },
  { id: "m365-pro", slug: "microsoft-copilot", tool: "Microsoft Copilot", plan: "Microsoft 365 Pro", monthly: 110, currency: "EUR", note: "Facturación solo mensual", source: "https://www.microsoft.com/es-es/microsoft-copilot/for-individuals", checked: "2026-12-21" },
  { id: "copilot-pro", slug: "github-copilot", tool: "GitHub Copilot", plan: "Pro", monthly: 10, currency: "USD", note: "Por usuario y mes, en dólares; sin impuestos en la página", source: "https://github.com/features/copilot/plans", checked: "2026-12-21" },
  { id: "copilot-proplus", slug: "github-copilot", tool: "GitHub Copilot", plan: "Pro+", monthly: 39, currency: "USD", note: "Por usuario y mes, en dólares; 7.000 créditos de IA al mes", source: "https://github.com/features/copilot/plans", checked: "2026-12-21" },
  { id: "copilot-max", slug: "github-copilot", tool: "GitHub Copilot", plan: "Max", monthly: 100, currency: "USD", note: "Al mes, en dólares; 20.000 créditos de IA al mes", source: "https://github.com/features/copilot/plans", checked: "2026-12-21" },
  { id: "suno-pro", slug: "suno", tool: "Suno", plan: "Pro", monthly: 10, currency: "USD", note: "Facturación mensual; 8 $/mes con pago anual de 96 $. La página muestra «$» sin código de moneda", source: "https://suno.com/pricing", checked: "2026-12-03", notRechecked: "Suno mostró los precios en moneda local el 21 de diciembre y no se pudo confirmar el importe en dólares" },
  { id: "suno-premier", slug: "suno", tool: "Suno", plan: "Premier", monthly: 30, currency: "USD", note: "Facturación mensual; 24 $/mes con pago anual de 288 $. La página muestra «$» sin código de moneda", source: "https://suno.com/pricing", checked: "2026-12-03", notRechecked: "Suno mostró los precios en moneda local el 21 de diciembre y no se pudo confirmar el importe en dólares" },
  { id: "suno-platinum", slug: "suno", tool: "Suno", plan: "Platinum", monthly: 120, currency: "USD", note: "Facturación mensual; 100 $/mes con pago anual de 1.200 $. La página muestra «$» sin código de moneda", source: "https://suno.com/pricing", checked: "2026-12-03", notRechecked: "Suno mostró los precios en moneda local el 21 de diciembre y no se pudo confirmar el importe en dólares" },
  { id: "perplexity-pro", slug: "perplexity", tool: "Perplexity", plan: "Pro", monthly: 17, currency: "USD", note: "Importe mensual con facturación anual; la página no publica precio mensual", source: "https://www.perplexity.ai/hub/pricing", checked: "2026-12-03", notRechecked: "La página de precios de Perplexity no mostró importes el 21 de diciembre" },
  { id: "perplexity-max", slug: "perplexity", tool: "Perplexity", plan: "Max", monthly: 167, currency: "USD", note: "Importe mensual con facturación anual; la página no publica precio mensual", source: "https://www.perplexity.ai/hub/pricing", checked: "2026-12-03", notRechecked: "La página de precios de Perplexity no mostró importes el 21 de diciembre" },
  { id: "devin-pro", slug: "windsurf", tool: "Devin Desktop (antes Windsurf)", plan: "Pro", monthly: 20, currency: "USD", note: "Al mes; la página no indica moneda ni impuestos", source: "https://devin.ai/pricing", checked: "2026-12-21" },
  { id: "devin-max", slug: "windsurf", tool: "Devin Desktop (antes Windsurf)", plan: "Max", monthly: 200, currency: "USD", note: "Al mes; la página no indica moneda ni impuestos", source: "https://devin.ai/pricing", checked: "2026-12-21" },
  { id: "claude-ultra", slug: "claude", tool: "Claude", plan: "Ultra", monthly: 200, currency: "USD", note: "Solo mensual; antes Max 20x. La página muestra «$» y excluye impuestos", source: "https://claude.com/pricing", checked: "2026-12-21" },
];
