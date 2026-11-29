export const editorialTopics = {
  openai: "OpenAI",
  anthropic: "Anthropic y Claude",
  nvidia: "NVIDIA",
  google: "Google y Gemini",
  microsoft: "Microsoft",
  meta: "Meta",
  modelos: "Modelos de IA",
  robotica: "Robótica",
  automatizacion: "Automatización",
  negocios: "Negocios y tecnología",
  herramientas: "Herramientas",
  gratis: "IA gratuita",
  estudio: "Estudio",
} as const;

export const newsTopics = [
  "openai", "anthropic", "nvidia", "google", "microsoft", "meta", "modelos", "robotica", "automatizacion", "negocios",
] as const;

export type Topic = keyof typeof editorialTopics;
export type NewsTopic = (typeof newsTopics)[number];
export type Format = "noticia" | "guia" | "comparativa" | "tutorial";

export const formatLabels: Record<Format, string> = {
  noticia: "Noticia", guia: "Guía", comparativa: "Comparativa", tutorial: "Tutorial",
};

export type EditorialLink = { title: string; href: string; download?: boolean };
export type EditorialImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  source: EditorialLink;
};

export type Section = {
  id: string;
  heading: string;
  paragraphs: string[];
  details?: { heading: string; text: string }[];
  prompt?: string;
  table?: { headers: string[]; rows: string[][] };
  links?: EditorialLink[];
  creditExample?: readonly [balance: number, costPerAttempt: number, attempts: number];
};

export type EditorialPost = {
  slug: string;
  title: string;
  seoTitle?: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  announcedAt?: string;
  updatedAt?: string;
  format: Format;
  topics: Topic[];
  image: EditorialImage;
  sources: EditorialLink[];
  related: EditorialLink[];
  content: Section[];
};

export const newsroom = { name: "Redacción de AIAtlas", href: "/autores/redaccion" };
export const founder = {
  name: "Jaime Gamito Rivas",
  href: "/autores/jaime-gamito-rivas",
  bio: "Jaime Gamito Rivas es el fundador y responsable editorial de AIAtlas, un medio en español que explica la actualidad de la inteligencia artificial y ayuda a evaluar sus herramientas con ejemplos prácticos.",
};

const dateFormat = new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeZone: "UTC" });

export function formatEditorialDate(value: string) {
  return dateFormat.format(new Date(value));
}

export function postPath(post: EditorialPost) {
  const section = post.format === "noticia" ? "noticias" : post.format === "comparativa" ? "comparativas" : "blog";
  return `/${section}/${post.slug}`;
}

export function newestPosts<T extends EditorialPost>(posts: T[]) {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
