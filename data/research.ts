// Investigaciones propias de AIAtlas. Todas las cifras se calculan aquí a partir de los datos verificados del catálogo
// (subscription-plans.ts y tool-profiles.ts); ninguna se escribe a mano. Es análisis documental: no hay pruebas de uso propias
// y no se usan precios históricos. Cada pieza declara su método, sus cálculos y lo que no permite concluir.
import { planPresets, pricesRechecked } from "./subscription-plans.ts";
import { toolProfiles } from "./tool-profiles.ts";
import { tools } from "./tools.ts";
import { fx, usdToEur } from "./fx.ts";

export type ResearchTable = { caption: string; head: string[]; rows: string[][]; note?: string };
export type ResearchPiece = {
  slug: string;
  title: string;
  /** Título corto para <title> y buscadores (máx. 60 caracteres). */
  seoTitle: string;
  description: string;
  question: string;
  method: string[];
  tables: ResearchTable[];
  findings: string[];
  limitations: string[];
  sources: { title: string; href: string }[];
  checked: string;
  /** Fichas de herramienta citadas: sirven para enlazar en ambos sentidos. */
  tools: string[];
  /** Ejemplo de cálculo paso a paso, reproducible con los datos de la tabla. */
  example?: { title: string; steps: string[] };
  /** Revalidación posterior de las tarifas volátiles: fecha, alcance y lo que no se pudo confirmar. */
  rechecked?: { date: string; summary: string; notRechecked: string[] };
  /** Actualización puntual de datos que no son precios. */
  amended?: { date: string; summary: string };
  related: { label: string; href: string }[];
};

export const researchChecked = "2026-12-03";
export { pricesRechecked };

const eurFmt = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });
const usdFmt = new Intl.NumberFormat("es-ES", { style: "currency", currency: "USD" });
const eur = (n: number) => eurFmt.format(n);
const usd = (n: number) => usdFmt.format(n);
// Precios unitarios (por imagen, megapíxel u hora): hasta cuatro decimales para no redondear tarifas de céntimos a cero.
const usdUnitFmt = new Intl.NumberFormat("es-ES", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 4 });
const usdUnit = (n: number) => usdUnitFmt.format(n);
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
const median = (values: number[]) => {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

const nameOf = (slug: string) => {
  const tool = tools.find((item) => item.slug === slug);
  if (!tool) throw new Error(`Herramienta desconocida: ${slug}`);
  return tool.name;
};
const profile = (slug: string) => {
  const found = toolProfiles[slug];
  if (!found) throw new Error(`Sin ficha verificada: ${slug}`);
  return found;
};
const planOf = (slug: string, name: string) => {
  const plan = profile(slug).plans.find((item) => item.name === name);
  if (!plan) throw new Error(`Plan no encontrado: ${slug} ${name}`);
  return plan;
};
const preset = (id: string) => {
  const found = planPresets.find((item) => item.id === id);
  if (!found) throw new Error(`Plan sin fuente: ${id}`);
  return found;
};
const presetEur = (id: string) => { const p = preset(id); return p.currency === "EUR" ? p.monthly : usdToEur(p.monthly); };
const usdAmount = (slug: string, name: string) => {
  const plan = planOf(slug, name);
  if (plan.usd === undefined) throw new Error(`Plan sin importe en USD: ${slug} ${name}`);
  return plan.usd;
};
const original = (id: string) => { const p = preset(id); return p.currency === "EUR" ? eur(p.monthly) : usd(p.monthly); };
const sourcesFor = (slugs: string[], presetIds: string[] = []) => {
  const seen = new Set<string>();
  const list: { title: string; href: string }[] = [];
  const add = (title: string, href: string) => { if (!seen.has(href)) { seen.add(href); list.push({ title, href }); } };
  for (const id of presetIds) { const p = preset(id); add(`${p.tool} · ${p.plan}`, p.source); }
  for (const slug of slugs) for (const source of profile(slug).sources.slice(0, 2)) add(source.title, source.href);
  return list;
};
const rateText = String(fx.usdPerEur).replace(".", ",");
const unique = (values: string[]) => [...new Set(values)];
const toEurStep = (label: string, amountUsd: number) => `${label}: ${usdUnit(amountUsd)} ÷ ${rateText} = ${eur(usdToEur(amountUsd))}`;
const fxNote = `Los importes en dólares se convierten con el tipo de referencia del BCE del ${fx.date} (${fx.usdPerEur} USD por euro). Es una aproximación: no incluye impuestos ni comisiones, y el proveedor aplica su propio cambio.`;
const baseMethod = "Todos los datos proceden de páginas oficiales leídas el 3 de diciembre de 2026. Es un análisis documental: AIAtlas no ha probado estas herramientas con una cuenta propia.";
const slugRelated = [
  { label: "Calculadora de suscripciones", href: "/recursos/calculadora-suscripciones-ia" },
  { label: "Comparador de herramientas", href: "/recursos/comparador-herramientas-ia" },
];

// ───────── 1. Coste anual de trabajar con IA ─────────
const stacks = [
  { name: "Un solo asistente", who: "Quien empieza con un asistente de chat", ids: ["chatgpt-plus"] },
  { name: "Creación de contenido", who: "Texto, voz, imagen y vídeo corto", ids: ["claude-pro", "elevenlabs-starter", "firefly-standard", "capcut-pro"] },
  { name: "Desarrollo de software", who: "Asistente de chat, autocompletado y editor con IA", ids: ["claude-pro", "copilot-pro", "devin-pro"] },
  { name: "Uso intensivo", who: "Suites de Google y Microsoft más un plan alto de asistente", ids: ["gemini-pro", "m365-premium", "claude-max"] },
];
export const stackTotals = stacks.map((stack) => {
  const monthlyEur = sum(stack.ids.map(presetEur));
  return { ...stack, monthlyEur, annualEur: monthlyEur * 12 };
});
const annualCost: ResearchPiece = (() => {
  const rows = stackTotals.map((stack) => [
    stack.name,
    stack.ids.map((id) => `${preset(id).tool} ${preset(id).plan} (${original(id)})`).join("; "),
    eur(stack.monthlyEur),
    eur(stack.annualEur),
  ]);
  const low = stackTotals[0];
  const high = stackTotals[stackTotals.length - 1];
  return {
    slug: "coste-anual-de-trabajar-con-ia",
    seoTitle: "Coste anual de trabajar con IA: 4 combinaciones",
    title: "Cuánto cuesta al año trabajar con IA: cuatro combinaciones calculadas con precios oficiales",
    description: "Cuatro combinaciones de suscripciones de IA con su coste mensual y anual en euros, calculado con precios oficiales verificados.",
    question: "¿Cuánto se paga al año por una combinación realista de herramientas de IA, según el tipo de trabajo?",
    method: [
      baseMethod,
      "Cada combinación suma el precio mensual de un plan de cada herramienta, tomado de la tabla de precios verificados de la calculadora de AIAtlas. Se usa facturación mensual: los descuentos por pago anual no se aplican.",
      fxNote,
    ],
    tools: unique(stacks.flatMap((stack) => stack.ids.map((id) => preset(id).slug))),
    example: (() => {
      const stack = stackTotals[2];
      return {
        title: `Cómo sale el total de «${stack.name.toLowerCase()}»`,
        steps: [
          ...stack.ids.map((id) => preset(id).currency === "EUR" ? `${preset(id).tool} ${preset(id).plan}: ${original(id)} al mes, ya en euros` : toEurStep(`${preset(id).tool} ${preset(id).plan}`, preset(id).monthly)),
          `Suma mensual: ${eur(stack.monthlyEur)}`,
          `Por 12 meses: ${eur(stack.monthlyEur)} × 12 ≈ ${eur(stack.annualEur)} al año (el cálculo usa los importes sin redondear, por eso puede diferir en céntimos)`,
        ],
      };
    })(),
    tables: [{
      caption: "Coste de cuatro combinaciones de herramientas",
      head: ["Combinación", "Planes incluidos (precio oficial mensual)", "Total al mes", "Total al año"],
      rows,
      note: "Importes aproximados en euros, sin impuestos. El precio que pagues lo fija cada proveedor.",
    }],
    findings: [
      `La combinación más barata (${low.name.toLowerCase()}) cuesta ${eur(low.annualEur)} al año y la más alta (${high.name.toLowerCase()}) ${eur(high.annualEur)}: ${(high.annualEur / low.annualEur).toFixed(1).replace(".", ",")} veces más.`,
      `Quien combina tres herramientas de pago para crear contenido paga ${eur(stackTotals[1].annualEur)} al año, es decir, ${eur(stackTotals[1].monthlyEur)} al mes. Una suscripción suelta parece barata; la suma es la cifra que importa.`,
      `En la combinación de desarrollo, un solo plan de editor con IA (${original("devin-pro")} al mes) pesa tanto como el asistente de chat (${original("claude-pro")}). Conviene comprobar si ambos se solapan antes de pagar los dos.`,
    ],
    limitations: [
      "Las combinaciones son ejemplos, no recomendaciones: tu mezcla real puede ser distinta.",
      "No se aplican descuentos anuales ni promociones, que cambian con frecuencia.",
      "No se miden calidad ni rendimiento de las herramientas, solo su precio publicado.",
    ],
    sources: sourcesFor([], stacks.flatMap((stack) => stack.ids)),
    checked: researchChecked,
    rechecked: { date: pricesRechecked, summary: "Precios de ChatGPT, Claude, ElevenLabs, GitHub Copilot, Devin, Google y Microsoft 365 revalidados sin cambios en sus páginas oficiales; el tipo de cambio se actualizó al del BCE de esa fecha.", notRechecked: ["Adobe Firefly Standard: la página oficial devolvió un error de acceso (403)", "CapCut Pro: la página muestra precios de otro país según la conexión, no los de España"] },
    related: [...slugRelated, { label: "Coste para estudiantes, autónomos y empresas", href: "/investigaciones/coste-ia-estudiantes-autonomos-empresas" }],
  };
})();

// ───────── Datos curados por herramienta ─────────
type FreeUse = "restringido" | "interno" | "no-consta";
const freeOffers: { slug: string; free: string; paid: string; use: FreeUse; basis: string }[] = [
  { slug: "github-copilot", free: "Free", paid: "Pro", use: "no-consta", basis: "mensual" },
  { slug: "claude", free: "Free", paid: "Pro", use: "no-consta", basis: "mensual" },
  { slug: "perplexity", free: "Free", paid: "Pro", use: "no-consta", basis: "con facturación anual" },
  { slug: "elevenlabs", free: "Free", paid: "Starter", use: "restringido", basis: "mensual" },
  { slug: "descript", free: "Free", paid: "Hobbyist", use: "interno", basis: "por persona y mes" },
  { slug: "pika", free: "Free", paid: "Starter", use: "restringido", basis: "mensual" },
  { slug: "heygen", free: "Free", paid: "Creator mensual", use: "restringido", basis: "mensual" },
  { slug: "opus-clip", free: "Free", paid: "Starter", use: "restringido", basis: "mensual" },
  { slug: "bolt-new", free: "Free", paid: "Pro", use: "no-consta", basis: "mensual" },
  { slug: "lovable", free: "Free", paid: "Pro (100 créditos)", use: "interno", basis: "mensual" },
  { slug: "v0", free: "Free", paid: "Plus", use: "no-consta", basis: "por usuario y mes" },
  { slug: "tavily", free: "Researcher", paid: "Project", use: "interno", basis: "mensual" },
  { slug: "pinecone", free: "Starter", paid: "Builder", use: "interno", basis: "mensual" },
  { slug: "weaviate", free: "Free", paid: "Flex", use: "no-consta", basis: "mínimo mensual" },
  { slug: "suno", free: "Free", paid: "Pro", use: "restringido", basis: "mensual" },
  { slug: "windsurf", free: "Free", paid: "Pro", use: "no-consta", basis: "mensual" },
  { slug: "synthesia", free: "Basic", paid: "Starter mensual", use: "no-consta", basis: "mensual" },
  { slug: "otter-ai", free: "Basic", paid: "Pro", use: "restringido", basis: "con facturación anual" },
  { slug: "fireflies-ai", free: "Free", paid: "Pro", use: "interno", basis: "con facturación anual" },
  { slug: "magicschool", free: "Free", paid: "Plus", use: "no-consta", basis: "con facturación anual" },
];
const hasNumber = (text: string) => /\d/.test(text);
const useLabel: Record<FreeUse, string> = {
  restringido: "Restringido: las condiciones lo limitan a uso personal o no comercial",
  interno: "Licencia para uso personal o interno de empresa",
  "no-consta": "No consta en las páginas leídas",
};
const freeGroup = (use: FreeUse, quota: boolean) =>
  use === "restringido" ? "Para probar y uso personal" : quota && use === "interno" ? "Utilizable en trabajo propio, con límites" : "Comprobar antes de usarlo con clientes";

const freePlans: ResearchPiece = (() => {
  const items = freeOffers.map((offer) => {
    const p = profile(offer.slug);
    const plan = planOf(offer.slug, offer.free);
    if (!(plan.usd === 0 || plan.eur === 0)) throw new Error(`No es gratuito: ${offer.slug} ${offer.free}`);
    const quota = hasNumber(p.free.slice(0, 2).join(" "));
    return { ...offer, p, quota, group: freeGroup(offer.use, quota) };
  });
  const order = ["Utilizable en trabajo propio, con límites", "Comprobar antes de usarlo con clientes", "Para probar y uso personal"];
  const sorted = [...items].sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));
  const count = (group: string) => items.filter((item) => item.group === group).length;
  const withQuota = items.filter((item) => item.quota).length;
  return {
    slug: "planes-gratuitos-de-ia-que-sirven-para-trabajar",
    seoTitle: "Planes gratuitos de IA: cuáles sirven para trabajar",
    title: "Planes gratuitos de IA: cuáles sirven para trabajar y cuáles solo para probar",
    description: `Clasificación de ${items.length} planes gratuitos según su cuota publicada y sus condiciones de uso comercial, con fuente oficial.`,
    question: "¿Qué planes gratuitos permiten trabajar de verdad y cuáles se limitan a probar el producto?",
    method: [
      baseMethod,
      "Se parte de las fichas verificadas que tienen un plan gratuito permanente. Para cada una se registran dos datos: si la página publica una cuota con cifra (por ejemplo, un número de mensajes o de créditos) y qué dicen las condiciones sobre el uso comercial en el plan gratuito.",
      "Regla de clasificación: «Para probar y uso personal» si las condiciones restringen el plan a uso personal o no comercial; «Utilizable en trabajo propio, con límites» si hay cuota con cifra y una licencia para uso personal o interno de empresa; «Comprobar antes de usarlo con clientes» en el resto, porque la página no aclara el uso comercial o no publica cuota.",
    ],
    tools: freeOffers.map((offer) => offer.slug),
    tables: [{
      caption: "Planes gratuitos clasificados",
      head: ["Herramienta", "Plan gratuito", "Qué incluye (según la fuente)", "Cuota con cifra", "Uso comercial en el plan gratuito", "Clasificación"],
      rows: sorted.map((item) => [nameOf(item.slug), item.free, item.p.free[0], item.quota ? "Sí" : "No", useLabel[item.use], item.group]),
    }],
    findings: [
      `De ${items.length} planes gratuitos revisados, ${withQuota} publican una cuota con cifra y ${items.length - withQuota} no.`,
      `${count("Para probar y uso personal")} planes restringen expresamente el uso gratuito a fines personales o no comerciales: sirven para evaluar, no para entregar trabajo a clientes.`,
      `${count("Utilizable en trabajo propio, con límites")} planes combinan una cuota publicada con una licencia de uso interno de empresa. ${count("Comprobar antes de usarlo con clientes")} no aclaran el uso comercial: la ausencia de una prohibición no es una autorización.`,
      "Un plan gratuito con cuota agotable es una prueba prolongada, no un sustituto del plan de pago. La cuota concreta cambia con frecuencia: confírmala en la web oficial.",
    ],
    limitations: [
      "«No consta» significa que la página leída no lo indica, no que no exista.",
      "La clasificación usa solo las condiciones publicadas; no mide la utilidad real de cada cuota para tu caso.",
      "Los límites de los planes gratuitos cambian a menudo; la fecha de verificación figura en cada ficha.",
    ],
    sources: sourcesFor(freeOffers.map((offer) => offer.slug)),
    checked: researchChecked,
    related: [{ label: "Planes gratuitos frente a planes de pago", href: "/investigaciones/plan-gratuito-o-de-pago-que-cambia" }, ...slugRelated],
  };
})();

const paidVsFree: ResearchPiece = (() => {
  const items = freeOffers.map((offer) => {
    const p = profile(offer.slug);
    const monthlyUsd = usdAmount(offer.slug, offer.paid);
    return { ...offer, p, monthlyUsd, monthlyEur: usdToEur(monthlyUsd) };
  });
  const sorted = [...items].sort((a, b) => a.monthlyUsd - b.monthlyUsd);
  const eurs = items.map((item) => item.monthlyEur);
  const med = median(eurs);
  const cheap = items.filter((item) => item.monthlyUsd <= 10).length;
  const over20 = items.filter((item) => item.monthlyUsd >= 20).length;
  const cheapest = sorted[0];
  const dearest = sorted[sorted.length - 1];
  // Comparación homogénea: solo planes con precio mensual simple (sin facturación anual, puesto ni mínimo).
  const monthlyOnly = sorted.filter((item) => item.basis === "mensual");
  const monthlyMedian = median(monthlyOnly.map((item) => item.monthlyEur));
  return {
    slug: "plan-gratuito-o-de-pago-que-cambia",
    seoTitle: "Plan gratuito o de pago en IA: qué cambia y cuánto cuesta",
    title: "Plan gratuito frente a plan de pago: qué cambia y cuánto cuesta el primer escalón",
    description: `Precio del primer plan de pago de ${items.length} herramientas de IA, con lo que cambia respecto al plan gratuito según su documentación oficial.`,
    question: "¿Cuánto cuesta dar el primer paso del plan gratuito al de pago y qué se gana según la fuente?",
    method: [
      baseMethod,
      "Para cada herramienta con plan gratuito se toma el plan de pago más barato publicado y se convierte a euros por mes. La columna «base del precio» recoge cómo lo expresa la fuente (mensual, anual, por persona…), porque no siempre son importes comparables.",
      fxNote,
    ],
    tools: freeOffers.map((offer) => offer.slug),
    example: {
      title: "Cómo se convierte cada precio",
      steps: [
        toEurStep(`${nameOf(cheapest.slug)} ${cheapest.paid}`, cheapest.monthlyUsd) + " al mes",
        `Mediana de las ${items.length} herramientas: se ordenan los ${items.length} importes en euros y se toma la media de los dos centrales, ${eur(med)}`,
        `Mediana de los ${monthlyOnly.length} planes de precio mensual simple: ${eur(monthlyMedian)}`,
      ],
    },
    tables: [{
      caption: "Primer plan de pago de cada herramienta, de menor a mayor precio",
      head: ["Herramienta", "Primer plan de pago", "Precio oficial", "Aproximado al mes en euros", "Base del precio", "Qué incluye el plan gratuito", "Qué añade el plan de pago (según la fuente)"],
      rows: sorted.map((item) => [nameOf(item.slug), item.paid, usd(item.monthlyUsd), eur(item.monthlyEur), item.basis, item.p.free[0], item.p.paid[0]]),
    }, {
      caption: "Comparación homogénea: solo planes con precio mensual simple",
      head: ["Herramienta", "Primer plan de pago", "Precio oficial al mes", "Aproximado al mes en euros"],
      rows: monthlyOnly.map((item) => [nameOf(item.slug), item.paid, usd(item.monthlyUsd), eur(item.monthlyEur)]),
      note: "Se excluyen los precios con facturación anual, por persona o puesto y los mínimos mensuales, que no se pueden comparar en la misma base.",
    }],
    findings: [
      `El primer escalón de pago cuesta entre ${eur(cheapest.monthlyEur)} (${nameOf(cheapest.slug)}) y ${eur(dearest.monthlyEur)} (${nameOf(dearest.slug)}) al mes; la mediana es ${eur(med)}.`,
      `${cheap} de ${items.length} herramientas ofrecen su primer plan de pago por 10 USD al mes o menos y ${over20} lo ponen en 20 USD o más.`,
      `Comparando solo los ${monthlyOnly.length} planes con precio mensual simple, el primer escalón va de ${eur(monthlyOnly[0].monthlyEur)} (${nameOf(monthlyOnly[0].slug)}) a ${eur(monthlyOnly[monthlyOnly.length - 1].monthlyEur)} (${nameOf(monthlyOnly[monthlyOnly.length - 1].slug)}), con una mediana de ${eur(monthlyMedian)}.`,
      "El salto entre gratuito y de pago casi nunca es solo «más de lo mismo»: la columna final muestra qué se añade en cada caso (más cuota, más modelos, uso comercial, colaboración).",
      "Antes de pasar a pago conviene agotar la cuota gratuita en una tarea real y comprobar cuánto te falta, en lugar de contratar por si acaso.",
    ],
    limitations: [
      "Algunos precios son por persona, por puesto o con facturación anual; no son directamente comparables entre sí.",
      "El «primer plan de pago» es el más barato publicado: puede no ser el que necesite tu caso.",
      "Los impuestos no están incluidos y los precios cambian; la fecha de verificación figura en cada ficha.",
    ],
    sources: sourcesFor(freeOffers.map((offer) => offer.slug)),
    checked: researchChecked,
    rechecked: { date: pricesRechecked, summary: "Primer plan de pago revalidado sin cambios en 17 de las 20 herramientas (GitHub Copilot, Claude, ElevenLabs, Descript, Pika, HeyGen, Opus Clip, Bolt, v0, Tavily, Pinecone, Weaviate, Devin Desktop, Synthesia, Otter, Fireflies y Suno; en Suno, la página muestra «$» sin código de moneda y en otra conexión mostró la moneda local).", notRechecked: ["Perplexity Pro: la página no mostró importes al cargarla", "MagicSchool Plus: la página devolvió un error de acceso (403)", "Lovable Pro: la página muestra 25 € con idioma español, no 25 USD; la moneda queda sin confirmar"] },
    related: [{ label: "Planes gratuitos que sirven para trabajar", href: "/investigaciones/planes-gratuitos-de-ia-que-sirven-para-trabajar" }, ...slugRelated],
  };
})();

// ───────── 3. Derechos sobre el resultado y uso comercial ─────────
export type Output = "cedido" | "sin-reclamo" | "licencia" | "abierto" | "tercero" | "restringido" | "depende" | "no-consta";
export const outputLabel: Record<Output, string> = {
  cedido: "El usuario conserva o recibe la titularidad del resultado",
  "sin-reclamo": "El proveedor dice no reclamar la propiedad",
  licencia: "Licencia de uso, sin titularidad expresa",
  abierto: "Software con licencia abierta",
  tercero: "La titularidad corresponde a un tercero",
  restringido: "Licencia limitada a uso personal o no comercial",
  depende: "Depende del modelo o del plan",
  "no-consta": "No consta en las páginas leídas",
};
export const rights: { slug: string; output: Output; note: string }[] = [
  { slug: "github-copilot", output: "sin-reclamo", note: "La indemnización de propiedad intelectual solo figura en Business y Enterprise." },
  { slug: "suno", output: "no-consta", note: "Uso comercial solo con plan de pago y descarga permitida; lo creado en el plan gratuito no lo tiene por defecto." },
  { slug: "elevenlabs", output: "cedido", note: "El plan Free es solo no comercial; los de pago permiten uso comercial." },
  { slug: "descript", output: "cedido", note: "Titularidad «en la medida protegible»; el derecho de autor de lo generado por IA puede no estar claro." },
  { slug: "assemblyai", output: "no-consta", note: "Licencia para fines internos del cliente; prohíbe usar el resultado para entrenar modelos competidores." },
  { slug: "deepgram", output: "sin-reclamo", note: "Puede integrarse en un producto propio, pero no revenderse como servicio aparte." },
  { slug: "whisper", output: "abierto", note: "Licencia MIT: permite usar, modificar, distribuir y vender copias del software." },
  { slug: "pika", output: "sin-reclamo", note: "Free no incluye licencia comercial; Starter, Creator y Fancy sí." },
  { slug: "luma-ai", output: "no-consta", note: "La tabla incluye uso comercial en Plus y superiores; las condiciones de propiedad no se localizaron." },
  { slug: "heygen", output: "cedido", note: "Titularidad y uso comercial en Creator, Pro y Business; lo generado en Free no puede venderse ni monetizarse." },
  { slug: "invideo-ai", output: "licencia", note: "Licencia perpetua para comercializar los resultados; los términos no prometen titularidad." },
  { slug: "opus-clip", output: "no-consta", note: "Plan gratuito sin fines comerciales; los de pago incluyen licencia para usos comerciales." },
  { slug: "flux", output: "sin-reclamo", note: "El uso comercial varía por nivel de licencia: un dominio en Builder, hasta tres en Professional." },
  { slug: "stable-diffusion", output: "cedido", note: "La licencia comunitaria cubre uso comercial por debajo de 1 M USD de ingresos y exige registro." },
  { slug: "ideogram", output: "sin-reclamo", note: "Permite uso comercial; las imágenes públicas pueden ser remezcladas por otros usuarios." },
  { slug: "recraft", output: "cedido", note: "Free no permite uso comercial; los planes de pago, sí, y la propiedad se mantiene tras cancelar." },
  { slug: "bolt-new", output: "cedido", note: "Cede el resultado de la IA al usuario, sujeto a derechos de terceros." },
  { slug: "lovable", output: "cedido", note: "Recibe una licencia perpetua sobre el contenido con fines de negocio, incluido el entrenamiento." },
  { slug: "v0", output: "sin-reclamo", note: "Vercel indica que no es dueña del código generado; el usuario decide si sirve para uso comercial." },
  { slug: "cursor", output: "cedido", note: "Cede al usuario sus derechos sobre las sugerencias, si los tuviera; el usuario asume el riesgo de evaluarlas." },
  { slug: "ollama", output: "sin-reclamo", note: "Sin condiciones por plan; prohíbe usar el servicio para desarrollar productos competidores." },
  { slug: "lm-studio", output: "restringido", note: "Licencia solo para uso personal o interno de empresa; prohíbe vender o distribuir el software." },
  { slug: "anythingllm", output: "restringido", note: "Licencia solo para uso personal o interno de empresa; los términos de la nube no se leyeron." },
  { slug: "llamaindex", output: "cedido", note: "Licencia para integrar el servicio en aplicaciones propias; prohíbe revenderlo." },
  { slug: "openrouter", output: "depende", note: "Remite a las condiciones de cada modelo, que pueden limitar su uso." },
  { slug: "fal-ai", output: "sin-reclamo", note: "No asigna expresamente el resultado; los términos de algunos modelos de terceros limitan su uso." },
  { slug: "replicate", output: "cedido", note: "Según el resumen leído, cede derechos sobre el resultado, sujeto a los términos del modelo usado." },
  { slug: "mistral-ai", output: "cedido", note: "Lo dicen los términos comerciales; el uso de Free y Pro se rige por términos de consumidor que no se leyeron." },
  { slug: "tavily", output: "no-consta", note: "Licencia para fines internos de empresa; no cede expresamente el resultado." },
  { slug: "otter-ai", output: "restringido", note: "Licencia «solely for your personal, non-commercial use» y prohibición de usos comerciales directos o indirectos." },
  { slug: "beautiful-ai", output: "cedido", note: "Conservas tu contenido y tus presentaciones; las plantillas y recursos siguen siendo suyos. La licencia del servicio es para uso interno o personal no comercial y el uso comercial de la presentación no queda claro." },
  { slug: "magicschool", output: "sin-reclamo", note: "Prohíbe explotar comercialmente el servicio; no distingue por plan." },
  { slug: "grammarly", output: "cedido", note: "Titularidad sobre entradas y salidas de IA; los términos no distinguen por plan." },
  { slug: "jasper-ai", output: "cedido", note: "Business se rige por su propio contrato; la FAQ sobre entrenamiento contradice la cláusula 3a." },
  { slug: "copy-ai", output: "tercero", note: "La cláusula 17a atribuye a OpenAI la titularidad del contenido generado; términos de 2023." },
  { slug: "writesonic", output: "cedido", note: "Sujeto a derechos de terceros y a los proveedores de modelos; no distingue por plan." },
  { slug: "perplexity", output: "no-consta", note: "No se confirmó una cláusula de uso comercial; hay una versión de los términos con efecto en 2027." },
  { slug: "windsurf", output: "no-consta", note: "Sin cláusula específica en las páginas leídas." },
  { slug: "deepseek", output: "no-consta", note: "No constan la licencia de los modelos ni el uso comercial en las páginas leídas." },
  { slug: "claude", output: "no-consta", note: "No se leyeron los términos de consumo ni los comerciales." },
  { slug: "udio", output: "no-consta", note: "El centro de ayuda describe créditos, no derechos sobre las canciones." },
  { slug: "leonardo", output: "depende", note: "De pago: el resultado es del usuario. Gratis: es de Leonardo.Ai, con licencia no exclusiva que permite uso comercial (ayuda oficial)." },
  { slug: "grok", output: "no-consta", note: "Los términos devolvieron un error de acceso (403)." },
  { slug: "microsoft-copilot", output: "no-consta", note: "Los términos de uso enlazados no se leyeron." },
  { slug: "groq", output: "no-consta", note: "El acuerdo de servicios de la nube no se leyó." },
  { slug: "cohere", output: "no-consta", note: "Términos de 2022 sin cláusula sobre el resultado." },
];
const commercialRights: ResearchPiece = (() => {
  const counts = new Map<Output, number>();
  for (const row of rights) counts.set(row.output, (counts.get(row.output) ?? 0) + 1);
  const total = rights.length;
  const get = (key: Output) => counts.get(key) ?? 0;
  const noReply = get("no-consta");
  const order: Output[] = ["cedido", "sin-reclamo", "abierto", "licencia", "depende", "tercero", "restringido", "no-consta"];
  const sorted = [...rights].sort((a, b) => order.indexOf(a.output) - order.indexOf(b.output));
  return {
    slug: "derechos-de-uso-comercial-herramientas-ia",
    amended: { date: "2026-12-22", summary: "Se actualizaron la fila de Leonardo AI, con su artículo de ayuda sobre uso comercial y propiedad (antes «no consta»), y la nota de Beautiful.ai, para separar la titularidad del resultado de la licencia del servicio. El resto mantiene la lectura del 3 de diciembre." },
    seoTitle: "Uso comercial en herramientas de IA: qué dicen sus términos",
    title: "Derechos de uso comercial en herramientas de IA: qué dicen las condiciones y qué no",
    description: `Qué documentan las condiciones oficiales de ${total} herramientas sobre la titularidad del resultado y su uso comercial.`,
    question: "Si creo algo con una herramienta de IA, ¿qué dicen sus condiciones sobre quién es el titular y si puedo usarlo comercialmente?",
    method: [
      baseMethod,
      "Se clasifica lo que dicen las condiciones leídas en una de ocho categorías: el usuario conserva o recibe la titularidad, el proveedor dice no reclamar la propiedad, licencia sin titularidad, licencia abierta, depende del modelo o del plan, titularidad de un tercero, licencia limitada a uso personal o no comercial, o no consta.",
      "«No consta» significa que no se pudo leer o que el texto leído no lo indica. No equivale a que esté permitido ni a que esté prohibido.",
    ],
    tools: rights.map((row) => row.slug),
    tables: [{
      caption: "Titularidad del resultado y uso comercial según las condiciones oficiales",
      head: ["Herramienta", "Qué documentan las condiciones", "Dato relevante"],
      rows: sorted.map((row) => [nameOf(row.slug), outputLabel[row.output], row.note]),
    }],
    findings: [
      `En ${get("cedido")} de ${total} herramientas las condiciones atribuyen al usuario la titularidad del resultado, y en ${get("sin-reclamo")} más el proveedor solo dice no reclamar la propiedad, lo que no es lo mismo que cederla.`,
      `En ${noReply} de ${total} herramientas no pudimos documentar la titularidad del resultado.${noReply === Math.max(...counts.values()) ? " Es la categoría más frecuente." : ""} Antes de usar el resultado con clientes, hay que leer las condiciones del proveedor.`,
      `${get("restringido")} herramientas limitan su licencia a uso personal o interno, lo que puede no cubrir la entrega a terceros.`,
      "Los planes gratuitos suelen llevar más restricciones que los de pago: en varias herramientas el uso comercial solo se concede en los planes de pago.",
      "Esta investigación no es asesoramiento jurídico. Si el uso comercial es importante para tu negocio, lee las condiciones y consulta con un profesional.",
    ],
    limitations: [
      "Se clasifica el texto de las condiciones leídas, no la ley aplicable ni su interpretación en España.",
      "Varias condiciones son contratos aparte (empresa, API) que no son los de consumo; se indica cuando se sabe.",
      "Las condiciones cambian: la fecha de verificación figura en cada ficha.",
    ],
    sources: sourcesFor(rights.map((row) => row.slug)),
    checked: researchChecked,
    related: [{ label: "Planes gratuitos que sirven para trabajar", href: "/investigaciones/planes-gratuitos-de-ia-que-sirven-para-trabajar" }, ...slugRelated],
  };
})();

// ───────── 4. Español ─────────
type Spanish = "documentado" | "multilingue" | "no-consta";
const spanishLabel: Record<Spanish, string> = {
  documentado: "El español figura en las fuentes",
  multilingue: "Multilingüe, sin nombrar el español",
  "no-consta": "No consta",
};
const spanish: { slug: string; level: Spanish; note: string }[] = [
  { slug: "grammarly", level: "documentado", note: "Corrección en español (España, México y Argentina); las funciones avanzadas son de pago." },
  { slug: "descript", level: "documentado", note: "Transcripción en español y voces nativas en español (España y Latinoamérica); la interfaz no consta." },
  { slug: "otter-ai", level: "documentado", note: "Entre 17 idiomas de transcripción con IA; la interfaz en español no consta." },
  { slug: "fireflies-ai", level: "documentado", note: "El español se admite en fase beta; el inglés es el idioma principal." },
  { slug: "microsoft-copilot", level: "documentado", note: "El selector ofrece español (España) y español (México); no se leyó la lista de idiomas validados." },
  { slug: "whisper", level: "documentado", note: "El código define 99 idiomas, incluido el español; el rendimiento varía por idioma." },
  { slug: "cursor", level: "documentado", note: "El selector de idioma incluye español; la aplicación y el soporte se mostraron en inglés." },
  { slug: "v0", level: "multilingue", note: "Responde en el idioma del prompt, según su FAQ; la interfaz no consta." },
  { slug: "llamaindex", level: "multilingue", note: "El análisis de documentos admite más de 80 idiomas; la interfaz no consta." },
  { slug: "heygen", level: "multilingue", note: "Más de 30 idiomas en Free y más de 175 idiomas y dialectos de pago, sin lista visible." },
  { slug: "synthesia", level: "multilingue", note: "Más de 140 idiomas y voces; hay una versión de precios en español." },
  { slug: "opus-clip", level: "multilingue", note: "Transcripción multilingüe en todos los planes; la interfaz no consta." },
  { slug: "assemblyai", level: "documentado", note: "El español figura entre los 32 idiomas de STT-3.7 y los 99 de Universal-2 (leído el 22-dic-2026)." },
  { slug: "deepgram", level: "multilingue", note: "Nova con más de 60 idiomas; el español no se cita de forma explícita." },
  { slug: "beautiful-ai", level: "multilingue", note: "El plan Team indica presentaciones en más de 100 idiomas; la interfaz no consta." },
  { slug: "jasper-ai", level: "multilingue", note: "«30+ Languages» sin nombrar el español." },
  { slug: "perplexity", level: "multilingue", note: "Hay 11 idiomas disponibles, pero la ayuda no los nombra." },
  { slug: "claude", level: "multilingue", note: "La documentación dice que rinde bien en idiomas comunes; no hay lista oficial." },
  { slug: "github-copilot", level: "no-consta", note: "GitHub avisa de que rinde peor con instrucciones que no estén en inglés." },
  { slug: "suno", level: "no-consta", note: "La ayuda y la política de privacidad están en inglés." },
  { slug: "elevenlabs", level: "no-consta", note: "No consta si el español figura en las listas de idiomas de voz o transcripción." },
  { slug: "deepseek", level: "no-consta", note: "Las páginas oficiales leídas ofrecen chino e inglés." },
  { slug: "copy-ai", level: "no-consta", note: "Las páginas leídas no mencionan el español." },
  { slug: "writesonic", level: "no-consta", note: "Indica mercados por idioma y país sin nombrar el español." },
  { slug: "magicschool", level: "no-consta", note: "El centro de ayuda tiene versión en español; la interfaz del producto no consta." },
  { slug: "pinecone", level: "no-consta", note: "Las páginas están en inglés; no se verificó la interfaz en español." },
  { slug: "weaviate", level: "no-consta", note: "Las páginas están en inglés; no se verificó la interfaz en español." },
  { slug: "weights-biases", level: "no-consta", note: "El selector de idioma ofrece inglés, japonés, coreano y alemán." },
];
const spanishSupport: ResearchPiece = (() => {
  const total = spanish.length;
  const count = (level: Spanish) => spanish.filter((row) => row.level === level).length;
  const order: Spanish[] = ["documentado", "multilingue", "no-consta"];
  const sorted = [...spanish].sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));
  const documented = spanish.filter((row) => row.level === "documentado").map((row) => nameOf(row.slug));
  return {
    slug: "espanol-en-herramientas-de-ia-que-documentan",
    amended: { date: "2026-12-22", summary: "Se actualizó solo la fila de AssemblyAI con su página de modelos, que incluye el español. El resto mantiene la lectura del 3 de diciembre." },
    seoTitle: "Español en herramientas de IA: qué documenta cada una",
    title: "Español en herramientas de IA: qué documentan sus fuentes oficiales y qué no",
    description: `Qué dicen las páginas oficiales de ${total} herramientas sobre su soporte del español, separando lo documentado de lo que no consta.`,
    question: "¿Qué herramientas de IA documentan oficialmente que funcionan en español?",
    method: [
      baseMethod,
      "Se busca en las páginas oficiales leídas cualquier mención al español o a idiomas admitidos. Se distinguen tres niveles: el español figura en las fuentes; la herramienta se declara multilingüe sin nombrar el español; o no consta.",
      "No se mide la calidad en español: solo si el proveedor lo documenta. Una herramienta puede funcionar bien en español sin decirlo.",
    ],
    tools: spanish.map((row) => row.slug),
    tables: [{
      caption: "Soporte del español documentado por el proveedor",
      head: ["Herramienta", "Nivel documentado", "Qué dice la fuente"],
      rows: sorted.map((row) => [nameOf(row.slug), spanishLabel[row.level], row.note]),
    }],
    findings: [
      `De ${total} herramientas, ${count("documentado")} citan el español en sus fuentes (${documented.join(", ")}), ${count("multilingue")} se declaran multilingües sin nombrarlo y ${count("no-consta")} no lo indican.`,
      "Que una página diga «más de 100 idiomas» no es una garantía para el español: sin lista, no se puede comprobar.",
      "Aun entre las que documentan el español, varias lo hacen solo para una función (corrección, transcripción) y no para la interfaz ni el soporte.",
      "Para decidir, prueba tu caso real en español con el plan gratuito antes de pagar y revisa si el soporte y la documentación también están en tu idioma.",
    ],
    limitations: [
      "Solo se registra lo que el proveedor documenta: no se mide la calidad del español.",
      "«No consta» significa que las páginas leídas no lo indican, no que la herramienta no funcione en español.",
      "Los idiomas admitidos cambian con las versiones de cada modelo.",
    ],
    sources: sourcesFor(spanish.map((row) => row.slug)),
    checked: researchChecked,
    related: [{ label: "Derechos de uso comercial", href: "/investigaciones/derechos-de-uso-comercial-herramientas-ia" }, { label: "Recomendador de herramientas", href: "/recursos/recomendador-herramientas-ia" }, { label: "IA para escribir", href: "/rankings/escribir" }],
  };
})();

// ───────── 5. Alternativas gratuitas ─────────
const freeAlternatives: ResearchPiece = (() => {
  const groups: { need: string; refLabel: string; refAnnualEur: number; refMonthlyText: string; alts: { slug: string; plan: string }[] }[] = [
    { need: "Asistente de chat", refLabel: "ChatGPT Plus", refAnnualEur: presetEur("chatgpt-plus") * 12, refMonthlyText: original("chatgpt-plus"), alts: [{ slug: "claude", plan: "Free" }, { slug: "perplexity", plan: "Free" }] },
    { need: "Asistente de código", refLabel: "GitHub Copilot Pro", refAnnualEur: presetEur("copilot-pro") * 12, refMonthlyText: original("copilot-pro"), alts: [{ slug: "github-copilot", plan: "Free" }, { slug: "windsurf", plan: "Free" }, { slug: "cline", plan: "Código abierto" }] },
    { need: "Transcripción de reuniones", refLabel: "Otter Pro", refAnnualEur: usdToEur(usdAmount("otter-ai", "Pro")) * 12, refMonthlyText: usd(usdAmount("otter-ai", "Pro")), alts: [{ slug: "otter-ai", plan: "Basic" }, { slug: "fireflies-ai", plan: "Free" }] },
    { need: "Generación de imágenes", refLabel: "Ideogram Plus", refAnnualEur: usdToEur(usdAmount("ideogram", "Plus mensual")) * 12, refMonthlyText: usd(usdAmount("ideogram", "Plus mensual")), alts: [{ slug: "stable-diffusion", plan: "Licencia comunitaria" }] },
    { need: "Base de datos vectorial", refLabel: "Pinecone Standard", refAnnualEur: usdToEur(usdAmount("pinecone", "Standard")) * 12, refMonthlyText: usd(usdAmount("pinecone", "Standard")), alts: [{ slug: "pinecone", plan: "Starter" }, { slug: "weaviate", plan: "Free" }] },
  ];
  const rows: string[][] = [];
  for (const group of groups) {
    for (const alt of group.alts) {
      planOf(alt.slug, alt.plan);
      const p = profile(alt.slug);
      rows.push([group.need, `${group.refLabel} (${group.refMonthlyText} al mes)`, eur(group.refAnnualEur), `${nameOf(alt.slug)} · ${alt.plan}`, p.free[0], p.limits[0]]);
    }
  }
  const maxSaving = Math.max(...groups.map((group) => group.refAnnualEur));
  const minSaving = Math.min(...groups.map((group) => group.refAnnualEur));
  return {
    slug: "alternativas-gratuitas-a-suscripciones-populares-de-ia",
    seoTitle: "Alternativas gratuitas a suscripciones de IA",
    title: "Alternativas gratuitas a suscripciones de IA populares: cuánto te ahorras y qué pierdes",
    description: "Cinco suscripciones de IA de uso común, su coste anual en euros y las opciones gratuitas documentadas con sus límites.",
    question: "Si no quiero pagar una suscripción de IA, ¿qué opciones gratuitas documentadas existen y qué límite tiene cada una?",
    method: [
      baseMethod,
      "Se elige una suscripción de referencia por necesidad y se calcula su coste anual (precio mensual por doce). Después se enumeran las opciones gratuitas de las fichas verificadas, con lo que incluye el plan gratuito y su primera limitación documentada, citadas tal como figuran en cada ficha.",
      "El «ahorro» es el coste anual de la suscripción de referencia si se sustituye por completo. Es un máximo teórico: una opción gratuita casi nunca cubre lo mismo.",
      fxNote,
    ],
    tools: unique(["chatgpt", "github-copilot", "otter-ai", "ideogram", "pinecone", ...groups.flatMap((group) => group.alts.map((alt) => alt.slug))]),
    example: (() => {
      const group = groups[2];
      const monthly = usdAmount("otter-ai", "Pro");
      return {
        title: `Cómo se calcula el coste anual de referencia en «${group.need.toLowerCase()}»`,
        steps: [toEurStep(`${group.refLabel}`, monthly) + " al mes", `Por 12 meses: ${eur(group.refAnnualEur)} al año, el máximo que te ahorrarías si una opción gratuita lo sustituyera del todo`],
      };
    })(),
    tables: [{
      caption: "Opciones gratuitas frente a la suscripción de referencia",
      head: ["Necesidad", "Suscripción de referencia", "Coste anual de la referencia", "Alternativa gratuita", "Qué incluye gratis (según la fuente)", "Limitación documentada"],
      rows,
    }],
    findings: [
      `Las cinco suscripciones de referencia cuestan entre ${eur(minSaving)} y ${eur(maxSaving)} al año; el ahorro máximo teórico depende de qué se sustituya.`,
      "Ninguna alternativa gratuita es equivalente: todas imponen cuotas, restricciones de uso o condiciones que la columna de limitación recoge.",
      "Las opciones de código abierto, como Cline, no cuestan licencia pero requieren un modelo propio o de pago: el coste no desaparece, se traslada.",
      "Una buena estrategia es empezar por la opción gratuita, medir cuánto se agota la cuota en tu trabajo real y contratar solo si te falta.",
    ],
    limitations: [
      "No se compara la calidad de los resultados, solo precio, cuota y condiciones publicadas.",
      "Las alternativas elegidas son las de las fichas verificadas: hay más en el mercado.",
      "El ahorro excluye impuestos y se calcula con facturación mensual.",
    ],
    sources: sourcesFor(["claude", "perplexity", "github-copilot", "windsurf", "cline", "otter-ai", "fireflies-ai", "ideogram", "stable-diffusion", "pinecone", "weaviate"], ["chatgpt-plus", "copilot-pro"]),
    checked: researchChecked,
    rechecked: { date: pricesRechecked, summary: "Precios de referencia de ChatGPT Plus, GitHub Copilot Pro, Otter Pro y Pinecone Standard revalidados sin cambios.", notRechecked: ["Ideogram Plus: la página ya no muestra el importe de la suscripción, solo los créditos incluidos; se conserva el dato del 3 de diciembre"] },
    related: [...slugRelated, { label: "Planes gratuitos que sirven para trabajar", href: "/investigaciones/planes-gratuitos-de-ia-que-sirven-para-trabajar" }, { label: "IA para programar", href: "/rankings/programar" }],
  };
})();

// ───────── 6. Estudiantes, autónomos y empresas ─────────
const personas: ResearchPiece = (() => {
  const freelanceContent = ["claude-pro", "elevenlabs-starter", "firefly-standard"];
  const freelanceDev = ["claude-pro", "copilot-pro"];
  const contentMonthly = sum(freelanceContent.map(presetEur));
  const devMonthly = sum(freelanceDev.map(presetEur));
  const seats = 10;
  const teamPlans: { slug: string; plan: string }[] = [
    { slug: "github-copilot", plan: "Business" },
    { slug: "mistral-ai", plan: "Team (Vibe y Le Chat)" },
    { slug: "otter-ai", plan: "Business" },
    { slug: "fireflies-ai", plan: "Business" },
    { slug: "beautiful-ai", plan: "Team" },
    { slug: "bolt-new", plan: "Teams" },
    { slug: "descript", plan: "Business" },
    { slug: "jasper-ai", plan: "Pro (anual)" },
  ];
  const teamRows = teamPlans.map(({ slug, plan }) => {
    const p = planOf(slug, plan);
    const seatUsd = usdAmount(slug, plan);
    return { slug, plan, base: p.period ?? "no consta", seatUsd, annualEur: usdToEur(seatUsd) * 12 * seats };
  }).sort((a, b) => a.seatUsd - b.seatUsd);
  const cheapTeam = teamRows[0];
  const dearTeam = teamRows[teamRows.length - 1];
  return {
    slug: "coste-ia-estudiantes-autonomos-empresas",
    seoTitle: "Coste de la IA para estudiantes, autónomos y empresas",
    title: "Coste de la IA para estudiantes, autónomos y empresas: tres escenarios calculados",
    description: "Cuánto cuesta al año usar IA como estudiante, como autónomo y como equipo de diez personas, calculado con precios oficiales verificados.",
    question: "¿Cuánto cambia el coste anual de usar IA según seas estudiante, autónomo o una empresa?",
    method: [
      baseMethod,
      "Estudiantes: se parte de planes gratuitos y del plan para estudiantes verificado. Autónomos: se suman planes mensuales de la tabla de precios de AIAtlas. Empresas: se toma el precio por puesto de planes de equipo de las fichas y se multiplica por diez puestos y doce meses.",
      "Se usa el precio por puesto que publica cada fuente, sin descuentos por volumen ni impuestos, porque no se publican de forma comparable.",
      fxNote,
    ],
    tools: unique(["claude", "grammarly", "github-copilot", "chatgpt", ...[...freelanceContent, ...freelanceDev].map((id) => preset(id).slug), ...teamPlans.map((plan) => plan.slug)]),
    example: (() => {
      const row = teamRows[0];
      const totalUsd = row.seatUsd * seats * 12;
      return {
        title: `Cómo sale el coste anual de ${nameOf(row.slug)} ${row.plan} para ${seats} puestos`,
        steps: [`${usdUnit(row.seatUsd)} por puesto y mes × ${seats} puestos × 12 meses = ${usd(totalUsd)}`, toEurStep("En euros", totalUsd) + " al año, sin impuestos ni descuentos por volumen"],
      };
    })(),
    tables: [
      {
        caption: "Estudiante",
        head: ["Opción", "Precio oficial", "Coste anual aproximado"],
        rows: [
          ["Plan gratuito (Claude Free, Grammarly Free, GitHub Copilot Free)", "Gratis", eur(0)],
          ["Referencia: ChatGPT Plus", `${original("chatgpt-plus")} al mes`, eur(presetEur("chatgpt-plus") * 12)],
        ],
        note: "GitHub Copilot ofrece además acceso gratuito a estudiantes verificados. Mistral anunciaba el 3 de diciembre un plan para estudiantes a 5,99 USD; el 21 de diciembre su tabla de precios ya no lo muestra, así que no se incluye.",
      },
      {
        caption: "Autónomo",
        head: ["Perfil", "Planes incluidos", "Al mes", "Al año"],
        rows: [
          ["Creación de contenido", freelanceContent.map((id) => `${preset(id).tool} ${preset(id).plan}`).join("; "), eur(contentMonthly), eur(contentMonthly * 12)],
          ["Programación", freelanceDev.map((id) => `${preset(id).tool} ${preset(id).plan}`).join("; "), eur(devMonthly), eur(devMonthly * 12)],
        ],
      },
      {
        caption: `Equipo de ${seats} personas, de menor a mayor precio por puesto`,
        head: ["Herramienta y plan", "Base del precio oficial", "Precio por puesto", `Coste anual para ${seats} puestos`],
        rows: teamRows.map((row) => [`${nameOf(row.slug)} · ${row.plan}`, row.base, usd(row.seatUsd), eur(row.annualEur)]),
        note: "Cada herramienta resuelve una tarea distinta; la tabla muestra el coste de cada una por separado, no una suma.",
      },
    ],
    findings: [
      `Un estudiante puede trabajar con ${eur(0)} al año si se queda en los planes gratuitos y en el acceso para estudiantes de GitHub Copilot, frente a ${eur(presetEur("chatgpt-plus") * 12)} al año de la suscripción de referencia.`,
      `Un autónomo que crea contenido paga unos ${eur(contentMonthly * 12)} al año con tres herramientas; si programa, unos ${eur(devMonthly * 12)} con dos.`,
      `Para diez puestos, una sola herramienta de equipo cuesta entre ${eur(cheapTeam.annualEur)} y ${eur(dearTeam.annualEur)} al año (${nameOf(cheapTeam.slug)} frente a ${nameOf(dearTeam.slug)}), una diferencia de ${(dearTeam.annualEur / cheapTeam.annualEur).toFixed(1).replace(".", ",")} veces.`,
    ],
    limitations: [
      "Los escenarios son ejemplos: tu caso real puede combinar otras herramientas.",
      "El precio por puesto de equipo no incluye descuentos por volumen ni impuestos, y algunos planes se facturan anualmente.",
      "No se valora la calidad de las herramientas, solo su coste publicado.",
    ],
    sources: [
      ...sourcesFor(["mistral-ai", "github-copilot", "otter-ai", "fireflies-ai", "beautiful-ai", "bolt-new", "descript", "jasper-ai"], [...freelanceContent, ...freelanceDev, "chatgpt-plus"]),
      ...profile("github-copilot").sources.filter((source) => source.href.includes("set-up-for-students")),
    ],
    checked: researchChecked,
    rechecked: { date: pricesRechecked, summary: "Precios de Claude, ElevenLabs, GitHub Copilot (Pro y Business), ChatGPT, Mistral Team, Otter, Fireflies, Beautiful.ai, Bolt, Descript y Jasper revalidados sin cambios. Se retiró el plan de estudiantes de Mistral, que ya no figura en su tabla de precios.", notRechecked: ["Adobe Firefly Standard: la página oficial devolvió un error de acceso (403)"] },
    related: [slugRelated[0], { label: "Cuánto cuesta al año trabajar con IA", href: "/investigaciones/coste-anual-de-trabajar-con-ia" }, { label: "Qué IA usar para estudiar", href: "/app/mejor-ia-para-estudiar" }],
  };
})();

// ───────── 7. Ecosistemas ─────────
const ecosystems: ResearchPiece = (() => {
  const groups: { name: string; ids: string[] }[] = [
    { name: "Google (Gemini)", ids: ["gemini-plus", "gemini-pro", "gemini-ultra-1", "gemini-ultra-2"] },
    { name: "Microsoft (365 y Copilot)", ids: ["m365-personal", "m365-familia", "m365-premium", "m365-pro"] },
    { name: "OpenAI (ChatGPT)", ids: ["chatgpt-plus"] },
    { name: "Anthropic (Claude)", ids: ["claude-pro", "claude-max", "claude-ultra"] },
    { name: "Mistral (Vibe)", ids: ["mistral-pro"] },
  ];
  const summary = groups.map((group) => {
    const eurs = group.ids.map(presetEur);
    return { ...group, entry: Math.min(...eurs), top: Math.max(...eurs), tiers: group.ids.length };
  });
  const widest = [...summary].sort((a, b) => b.top / b.entry - a.top / a.entry)[0];
  const multi = summary.filter((s) => s.tiers > 1);
  const single = summary.filter((s) => s.tiers === 1);
  const over100 = summary.filter((s) => s.top >= 100);
  const list = (items: { name: string }[]) => items.map((item) => item.name).join(", ");
  return {
    slug: "ecosistemas-de-ia-comparados-por-precio",
    seoTitle: "Precios de Gemini, Microsoft 365, ChatGPT, Claude y Mistral",
    title: "Cinco ecosistemas de IA comparados por precio: de la entrada al plan más alto",
    description: "Precio de entrada y de techo de los planes de Google, Microsoft, OpenAI, Anthropic y Mistral, en euros al mes y al año.",
    question: "¿Cuánto cuesta entrar y cuánto cuesta llegar al plan más alto en cada gran ecosistema de IA?",
    method: [
      baseMethod,
      "Se agrupan los planes verificados de la tabla de precios de AIAtlas por ecosistema. Se toman el más barato y el más caro de cada uno, y se convierte a euros por mes y por año cuando el precio es en dólares.",
      "Los ecosistemas no son equivalentes: Microsoft 365 incluye aplicaciones de ofimática, Google incluye almacenamiento y otros servicios, y los demás son sobre todo asistentes de chat. Se compara el precio, no el contenido.",
      fxNote,
    ],
    tools: unique(groups.flatMap((group) => group.ids.map((id) => preset(id).slug))),
    example: {
      title: `Cómo se calcula el rango de ${widest.name}`,
      steps: [`Plan de entrada: ${eur(widest.entry)} al mes; plan más alto: ${eur(widest.top)} al mes`, `${eur(widest.top)} ÷ ${eur(widest.entry)} = ${(widest.top / widest.entry).toFixed(1).replace(".", ",")} veces`],
    },
    tables: [
      {
        caption: "Rango de precios por ecosistema",
        head: ["Ecosistema", "Planes verificados", "Entrada al mes", "Plan más alto al mes", "Entrada al año", "Plan más alto al año"],
        rows: summary.map((s) => [s.name, String(s.tiers), eur(s.entry), eur(s.top), eur(s.entry * 12), eur(s.top * 12)]),
      },
      {
        caption: "Detalle de planes",
        head: ["Ecosistema", "Plan", "Precio oficial al mes", "Aproximado en euros al mes", "Nota de la fuente"],
        rows: groups.flatMap((group) => group.ids.map((id) => [group.name, preset(id).plan, original(id), eur(presetEur(id)), preset(id).note])),
      },
    ],
    findings: [
      `Entre los ecosistemas con varios planes verificados (${list(multi)}), la entrada va de ${eur(Math.min(...multi.map((s) => s.entry)))} a ${eur(Math.max(...multi.map((s) => s.entry)))} al mes. De ${list(single)} solo hay un plan verificado en la tabla, así que su rango no está completo.`,
      `${widest.name} tiene el rango más amplio entre su plan de entrada y su plan más alto: ${(widest.top / widest.entry).toFixed(1).replace(".", ",")} veces.`,
      `${over100.length} de ${summary.length} ecosistemas (${list(over100)}) tienen un plan verificado de más de 100 € al mes; el más alto de la tabla cuesta ${eur(Math.max(...summary.map((s) => s.top)))}.`,
      "Una suscripción de ecosistema solo compensa si usas lo que incluye además del asistente: pagar Microsoft 365 solo por el asistente no es comparable a pagar un chat suelto.",
    ],
    limitations: [
      "Solo se comparan precios publicados; no se mide el rendimiento de los modelos ni los límites de uso de cada plan.",
      "Google publica dos importes para su plan Ultra, con límites de uso de 5 y 20 veces los de AI Pro; ambos figuran en el detalle.",
      "Los precios cambian con frecuencia y varían por país; los de Google y Microsoft son los de España.",
    ],
    sources: sourcesFor([], groups.flatMap((group) => group.ids)),
    checked: researchChecked,
    rechecked: { date: pricesRechecked, summary: "Los 13 planes de la tabla se revalidaron sin cambios de precio en las páginas oficiales de Google, Microsoft, OpenAI, Anthropic y Mistral. Mistral presenta ahora su asistente como Vibe.", notRechecked: [] },
    related: [...slugRelated, { label: "Cuánto cuesta al año trabajar con IA", href: "/investigaciones/coste-anual-de-trabajar-con-ia" }],
  };
})();

// ───────── 9. Imagen por API ─────────
const imageApi: ResearchPiece = (() => {
  const items: { slug: string; plan: string; unit: string }[] = [
    { slug: "fal-ai", plan: "FLUX.1 [schnell] (API)", unit: "megapíxel" },
    { slug: "flux", plan: "FLUX 3 Image Klein (API) 1K", unit: "imagen" },
    { slug: "replicate", plan: "flux-dev (modelo público)", unit: "imagen de salida" },
    { slug: "flux", plan: "FLUX.2 [pro] (API)", unit: "primer megapíxel" },
    { slug: "recraft", plan: "API V4.1 (imagen)", unit: "imagen" },
    { slug: "flux", plan: "FLUX.1 Kontext [pro] (API)", unit: "imagen" },
    { slug: "flux", plan: "FLUX 3 Image (API) 1K", unit: "imagen" },
  ];
  const priced = items.map((item) => {
    const price = usdAmount(item.slug, item.plan);
    return { ...item, price, per1000: price * 1000, per1000Eur: usdToEur(price * 1000) };
  }).sort((a, b) => a.price - b.price);
  const perImage = priced.filter((item) => item.unit.startsWith("imagen"));
  const low = perImage[0];
  const high = perImage[perImage.length - 1];
  const perMp = priced.filter((item) => item.unit.includes("megapíxel"));
  return {
    slug: "coste-de-generar-imagenes-por-api",
    seoTitle: "Coste de generar imágenes por API: 7 tarifas vigentes",
    title: "Cuánto cuesta generar imágenes por API: coste por mil imágenes en siete tarifas",
    description: "Precio por imagen y por mil imágenes de siete tarifas vigentes de API de imagen, con precios oficiales revalidados el 21 de diciembre de 2026.",
    question: "¿Cuánto cuesta producir mil imágenes con cada tarifa de API de imagen documentada?",
    method: [
      baseMethod,
      "Se toma el precio por unidad de cada tarifa de API y se multiplica por mil para obtener el coste de mil unidades. La unidad de cobro no siempre es la imagen: algunas tarifas cobran por megapíxel, lo que se indica en la tabla.",
      "El coste por mil es comparable solo entre tarifas con la misma unidad. Las de megapíxel dependen del tamaño de la imagen.",
      fxNote,
    ],
    tools: unique([...items.map((item) => item.slug), "stable-diffusion"]),
    example: (() => {
      const klein = usdAmount("flux", "FLUX 3 Image Klein (API) 1K");
      const proFirst = usdAmount("flux", "FLUX.2 [pro] (API)");
      const extraMatch = planOf("flux", "FLUX.2 [pro] (API)").note?.match(/adicional ([\d,]+)/);
      const proExtra = extraMatch ? Number(extraMatch[1].replace(",", ".")) : undefined;
      return {
        title: "Dos encargos calculados con las tarifas de la tabla",
        steps: [
          `1.000 imágenes a 1K con FLUX 3 Image Klein: ${usdUnit(klein)} × 1.000 = ${usd(klein * 1000)}`,
          toEurStep("En euros", klein * 1000),
          ...(proExtra !== undefined ? [
            `500 imágenes de 2 megapíxeles con FLUX.2 [pro]: (${usdUnit(proFirst)} del primer megapíxel + ${usdUnit(proExtra)} del segundo) × 500 = ${usd((proFirst + proExtra) * 500)}`,
            toEurStep("En euros", (proFirst + proExtra) * 500),
          ] : []),
        ],
      };
    })(),
    tables: [{
      caption: "Coste de mil unidades por tarifa, de menor a mayor",
      head: ["Herramienta", "Tarifa", "Unidad de cobro", "Precio por unidad", "Mil unidades (USD)", "Mil unidades (aprox. euros)"],
      rows: priced.map((item) => [nameOf(item.slug), item.plan, item.unit, usdUnit(item.price), usd(item.per1000), eur(item.per1000Eur)]),
      note: "Precios oficiales en dólares sin impuestos. Las tarifas por megapíxel no equivalen a las tarifas por imagen.",
    }],
    findings: [
      `Entre las ${perImage.length} tarifas que cobran por imagen, mil imágenes cuestan de ${usd(low.per1000)} (${nameOf(low.slug)}, ${low.plan}) a ${usd(high.per1000)} (${nameOf(high.slug)}, ${high.plan}): ${(high.price / low.price).toFixed(1).replace(".", ",")} veces más.`,
      `${perMp.length} tarifas cobran por megapíxel (${perMp.map((item) => `${item.plan}, ${usdUnit(item.price)}`).join("; ")}): su coste depende del tamaño de cada imagen y no se compara con las anteriores.`,
      `Fuera de la API de Black Forest Labs, las tarifas por imagen documentadas son ${perImage.filter((item) => item.slug !== "flux").map((item) => `${nameOf(item.slug)} (${item.plan}): ${usd(item.per1000)} por mil`).join("; ")}.`,
      "Stability AI retiró su API de imagen (Stable Image Core, Ultra y Stable Diffusion 3.5) el 10 de diciembre de 2026, según sus notas de versión: sus tarifas ya no figuran aquí. Si la usabas, tendrás que migrar a otro proveedor o autoalojar los pesos.",
      "El coste de la API es solo una parte: la licencia de uso comercial del modelo puede cambiar según el nivel contratado.",
    ],
    limitations: [
      "No se compara la calidad de las imágenes ni su adecuación a cada tarea.",
      "Las tarifas por megapíxel y por imagen no son directamente comparables.",
      "No se incluyen impuestos, costes de infraestructura propia ni descuentos por volumen.",
    ],
    sources: sourcesFor(["fal-ai", "flux", "replicate", "recraft", "stable-diffusion"]),
    checked: researchChecked,
    rechecked: { date: pricesRechecked, summary: "Las siete tarifas se revalidaron sin cambios. Se retiraron cuatro de la versión del 3 de diciembre: las tres de Stability AI, cuya API de imagen dejó de funcionar el 10 de diciembre, y FLUX.1 [dev] en la API de Black Forest Labs, que ya no figura en su tabla de precios (sigue disponible en Replicate).", notRechecked: [] },
    related: [{ label: "Calculadora de coste de tokens", href: "/recursos/calculadora-coste-tokens" }, { label: "Derechos de uso comercial", href: "/investigaciones/derechos-de-uso-comercial-herramientas-ia" }],
  };
})();

// ───────── 10. Transcripción y voz por API ─────────
const transcriptionApi: ResearchPiece = (() => {
  const assembly = usdAmount("assemblyai", "STT-3.7 pregrabado");
  const assemblyOld = usdAmount("assemblyai", "Universal-2 pregrabado");
  const assemblyStream = usdAmount("assemblyai", "STT-3.7 en streaming");
  const deepgramMin = usdAmount("deepgram", "Nova-3 pregrabado");
  const deepgramStreamMin = usdAmount("deepgram", "Nova-3 monolingüe (streaming)");
  const deepgramHour = deepgramMin * 60;
  const deepgramStreamHour = deepgramStreamMin * 60;
  const rows = [
    { label: "AssemblyAI · Universal-2 pregrabado", perHour: assemblyOld },
    { label: "AssemblyAI · STT-3.7 pregrabado", perHour: assembly },
    { label: "Deepgram · Nova-3 pregrabado", perHour: deepgramHour },
    { label: "AssemblyAI · STT-3.7 en streaming (hora de sesión)", perHour: assemblyStream },
    { label: "Deepgram · Nova-3 monolingüe en streaming (precio promocional)", perHour: deepgramStreamHour },
  ].sort((a, b) => a.perHour - b.perHour);
  const ttsAssembly = usdAmount("assemblyai", "Síntesis de voz");
  const ttsDeepgram = usdAmount("deepgram", "Aura-2 (texto a voz)") * 1000;
  return {
    slug: "coste-de-transcribir-audio-y-sintetizar-voz-por-api",
    seoTitle: "Coste de transcribir audio y sintetizar voz por API",
    title: "Cuánto cuesta transcribir audio y sintetizar voz por API: cien y mil horas calculadas",
    description: "Coste por hora, por cien horas y por mil horas de transcripción en dos APIs de voz, y coste por millón de caracteres de síntesis.",
    question: "¿Cuánto cuesta transcribir cien o mil horas de audio, y sintetizar un millón de caracteres, con las tarifas oficiales?",
    method: [
      baseMethod,
      "Deepgram cobra por minuto; se multiplica por 60 para obtener el coste por hora. AssemblyAI cobra por hora. Se calculan cien y mil horas multiplicando el coste por hora.",
      "La síntesis de voz se compara por millón de caracteres: AssemblyAI lo publica así y la de Deepgram, por mil caracteres, se multiplica por mil.",
      "Whisper es un modelo abierto con licencia MIT: no tiene tarifa, pero ejecutarlo tiene un coste de hardware y electricidad que no se calcula aquí.",
      fxNote,
    ],
    tools: ["assemblyai", "deepgram", "whisper"],
    example: {
      title: "Cómo sale el coste de cien horas con Deepgram",
      steps: [`${usdUnit(deepgramMin)} por minuto × 60 = ${usdUnit(deepgramHour)} por hora`, `${usdUnit(deepgramHour)} × 100 horas = ${usd(deepgramHour * 100)}`, toEurStep("En euros", deepgramHour * 100)],
    },
    tables: [
      {
        caption: "Transcripción: coste por hora, cien y mil horas",
        head: ["Servicio y modo", "Por hora (USD)", "100 horas (USD)", "1.000 horas (USD)", "1.000 horas (aprox. euros)"],
        rows: rows.map((r) => [r.label, usdUnit(r.perHour), usd(r.perHour * 100), usd(r.perHour * 1000), eur(usdToEur(r.perHour * 1000))]),
      },
      {
        caption: "Síntesis de voz: coste por millón de caracteres",
        head: ["Servicio", "Por millón de caracteres (USD)", "Aproximado en euros"],
        rows: [
          ["AssemblyAI · síntesis de voz", usd(ttsAssembly), eur(usdToEur(ttsAssembly))],
          ["Deepgram · Aura-2 (texto a voz)", usd(ttsDeepgram), eur(usdToEur(ttsDeepgram))],
        ],
      },
    ],
    findings: [
      `Para cien horas de audio grabado, la tarifa más baja cuesta ${usd(rows[0].perHour * 100)} y la más alta de grabado ${usd(Math.max(assembly, deepgramHour, assemblyOld) * 100)}.`,
      `En grabado, AssemblyAI con STT-3.7 cuesta ${usdUnit(assembly)} por hora y Deepgram con Nova-3 ${usdUnit(deepgramHour)}: ${(deepgramHour / assembly).toFixed(2).replace(".", ",")} veces la tarifa de AssemblyAI.`,
      `En síntesis de voz, Deepgram cuesta ${usd(ttsDeepgram)} por millón de caracteres y AssemblyAI ${usd(ttsAssembly)}.`,
      "El streaming cuesta más que el grabado en ambos proveedores: solo compensa si necesitas el texto en tiempo real.",
    ],
    limitations: [
      "No se compara la precisión de la transcripción ni su rendimiento en español: no consta en las fuentes si el español está en todos los modelos.",
      "Las tarifas son las públicas; los descuentos por volumen y los planes de empresa no se incluyen.",
      "Las comparaciones por hora suponen audio continuo; la facturación real puede redondear por minuto o por sesión.",
    ],
    sources: sourcesFor(["assemblyai", "deepgram", "whisper"]),
    checked: researchChecked,
    rechecked: { date: pricesRechecked, summary: "Las tarifas de AssemblyAI y Deepgram se revalidaron sin cambios. La de Deepgram en streaming sigue siendo promocional (antes 0,0077 USD por minuto) y puede volver a su precio anterior.", notRechecked: [] },
    related: [{ label: "Español en herramientas de IA", href: "/investigaciones/espanol-en-herramientas-de-ia-que-documentan" }, { label: "Calculadora de coste de tokens", href: "/recursos/calculadora-coste-tokens" }],
  };
})();

export const researchPieces: ResearchPiece[] = [
  annualCost, freePlans, paidVsFree, commercialRights, spanishSupport, freeAlternatives, personas, ecosystems, imageApi, transcriptionApi,
];

export const getResearch = (slug: string) => researchPieces.find((piece) => piece.slug === slug);
export const researchForTool = (slug: string) => researchPieces.filter((piece) => piece.tools.includes(slug));
export const researchUpdated = (piece: ResearchPiece) => [piece.checked, piece.rechecked?.date, piece.amended?.date].filter((date): date is string => Boolean(date)).sort().at(-1)!;
