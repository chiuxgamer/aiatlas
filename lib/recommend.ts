export type ToolLite = {
  slug: string; name: string; category: string; tagline: string; pricing: string;
  bestFor: string[]; useCases: string[]; description: string;
  verifiedFree: boolean; freeNote?: string; freeSource?: string; checked?: string;
  lowestPaidEur?: number; priceLine?: string; spanish?: string; commercial?: string; privacy?: string;
};

export type Profile = { id: string; label: string; tags: string[] };
export type Budget = "verified-free" | "free-or-freemium" | "up-to-10" | "up-to-25" | "any";

export const profiles: Profile[] = [
  { id: "estudiar", label: "Estudiante o investigación", tags: ["estudiar", "estudiantes", "investigar", "investigadores", "formación"] },
  { id: "programar", label: "Programación y desarrollo", tags: ["programar", "programadores", "desarrolladores"] },
  { id: "marketing", label: "Marketing, ventas y publicidad", tags: ["marketing", "marketers", "copywriters", "publicidad", "ventas"] },
  { id: "escribir", label: "Escritura y redacción", tags: ["escribir", "copywriters"] },
  { id: "creadores", label: "Creación de contenido y vídeo", tags: ["creadores", "creadores de contenido", "youtube", "podcasters", "vídeo"] },
  { id: "diseno", label: "Diseño y arte", tags: ["diseñadores", "artistas"] },
  { id: "empresa", label: "Empresa, equipos y automatización", tags: ["empresas", "equipos", "trabajo", "productividad", "automatización", "startups"] },
];

const normalize = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function recommend(tools: ToolLite[], profileId: string, task: string, budget: Budget) {
  const profile = profiles.find(({ id }) => id === profileId);
  const words = normalize(task).split(/[^a-z0-9ñ]+/).filter((word) => word.length > 3);
  return tools
    .filter((tool) => {
      if (budget === "any") return true;
      if (budget === "verified-free") return tool.verifiedFree;
      if (budget === "free-or-freemium") return tool.verifiedFree || ["Gratis", "Freemium"].includes(tool.pricing);
      const limit = budget === "up-to-10" ? 10 : 25;
      return tool.verifiedFree || (tool.lowestPaidEur !== undefined && tool.lowestPaidEur <= limit);
    })
    .map((tool) => {
      const reasons: string[] = [];
      let score = 0;
      for (const tag of profile?.tags ?? []) if (tool.bestFor.map(normalize).includes(normalize(tag))) { score += 3; reasons.push(`Indicada para «${tag}» en su ficha`); }
      const haystack = normalize(`${tool.name} ${tool.tagline} ${tool.category} ${tool.useCases.join(" ")} ${tool.description}`);
      for (const word of words) if (haystack.includes(word)) { score += 1; reasons.push(`Menciona «${word}»`); }
      return { tool, score, reasons: [...new Set(reasons)] };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name, "es"))
    .slice(0, 8);
}
