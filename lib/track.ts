// Eventos de uso de las herramientas. Solo se envían si la analítica está cargada y el usuario ha aceptado.
// Nunca se envía texto libre: solo identificadores de una lista cerrada (fichas, perfiles, presupuestos).
const allowed = new Set(["add_plan", "compare_tools", "recommend_filter", "outbound_official"]);
const value = /^[a-z0-9-]{1,40}$/;

export function trackEvent(name: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined" || !allowed.has(name)) return;
  const consent = document.cookie.split("; ").find((cookie) => cookie.startsWith("aiatlas-analytics-v1="))?.split("=")[1];
  if (consent !== "yes" || !Array.isArray(window.dataLayer)) return;
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => value.test(v)));
  function gtag(...command: unknown[]): void;
  function gtag() {
    // eslint-disable-next-line prefer-rest-params -- El formato de dataLayer exige el objeto Arguments.
    window.dataLayer?.push(arguments);
  }
  gtag("event", name, clean);
}
