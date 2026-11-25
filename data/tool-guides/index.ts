import type { EditorialImage, EditorialLink, Section } from "@/data/editorial";
import { geminiGuide } from "./gemini";
import { n8nGuide } from "./n8n";
import { klingGuide } from "./kling";
import { capcutGuide } from "./capcut-ai";
import { fireflyGuide } from "./adobe-firefly";
import { poeGuide } from "./poe";
import { gammaGuide } from "./gamma";
import { higgsfieldGuide } from "./higgsfield";
import { comfyuiGuide } from "./comfyui";
import { chatgptGuide } from "./chatgpt";
import { notebookGuide } from "./notebooklm";
import { runwayGuide } from "./runway";

export type ToolGuide = {
  title: string;
  seoTitle: string;
  description: string;
  checked: string;
  evidence?: "tested" | "protocol";
  image: EditorialImage;
  tutorialImages?: (EditorialImage & { sectionId: string })[];
  comparisons: EditorialLink[];
  sources: EditorialLink[];
  content: Section[];
  faq: { question: string; answer: string }[];
};

export const toolGuides: Partial<Record<string, ToolGuide>> = {
  gemini: geminiGuide,
  n8n: n8nGuide,
  kling: klingGuide,
  "capcut-ai": capcutGuide,
  "adobe-firefly": fireflyGuide,
  poe: poeGuide,
  gamma: gammaGuide,
  higgsfield: higgsfieldGuide,
  comfyui: comfyuiGuide,
  chatgpt: chatgptGuide,
  notebooklm: notebookGuide,
  runway: runwayGuide,
};
