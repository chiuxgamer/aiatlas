import type { EditorialImage, EditorialLink, Section } from "@/data/editorial";
import { geminiGuide } from "./gemini";
import { n8nGuide } from "./n8n";

export type ToolGuide = {
  title: string;
  seoTitle: string;
  description: string;
  checked: string;
  image: EditorialImage;
  tutorialImages?: (EditorialImage & { sectionId: string })[];
  comparisons: EditorialLink[];
  sources: EditorialLink[];
  content: Section[];
  faq: { question: string; answer: string }[];
};

export const toolGuides: Partial<Record<string, ToolGuide>> = { gemini: geminiGuide, n8n: n8nGuide };
