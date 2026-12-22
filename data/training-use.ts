// Qué pasa con tus contenidos para entrenar modelos. Es una clasificación de las fichas ya verificadas:
// cada fila apunta a la línea exacta de privacidad de la ficha (profile.privacy[line]), que se muestra tal cual.
// Si la ficha cambia, la prueba obliga a revisar la clasificación. No añade datos nuevos.
export type TrainingStatus = "opt-out" | "sin-exclusion" | "depende" | "no-entrena" | "contradiccion" | "no-consta";

export const trainingLabels: Record<TrainingStatus, string> = {
  "opt-out": "Entrena o puede hacerlo; se puede excluir",
  "sin-exclusion": "Puede usar tus datos; no consta exclusión",
  depende: "Depende del plan, modo o proveedor",
  "no-entrena": "La fuente dice que no entrena con ellos",
  contradiccion: "Las fuentes se contradicen",
  "no-consta": "No consta",
};

export const trainingUse: Record<string, { status: TrainingStatus; line: number }> = {
  "github-copilot": { status: "opt-out", line: 0 }, claude: { status: "opt-out", line: 0 }, elevenlabs: { status: "opt-out", line: 0 },
  descript: { status: "opt-out", line: 0 }, assemblyai: { status: "opt-out", line: 0 }, deepgram: { status: "opt-out", line: 0 },
  heygen: { status: "opt-out", line: 0 }, "invideo-ai": { status: "opt-out", line: 0 }, flux: { status: "opt-out", line: 0 },
  "stable-diffusion": { status: "opt-out", line: 0 }, "bolt-new": { status: "opt-out", line: 0 }, lovable: { status: "opt-out", line: 0 },
  v0: { status: "opt-out", line: 0 }, "mistral-ai": { status: "opt-out", line: 0 }, grammarly: { status: "opt-out", line: 0 },
  suno: { status: "sin-exclusion", line: 1 }, ideogram: { status: "sin-exclusion", line: 0 }, "browser-use": { status: "sin-exclusion", line: 0 },
  "replit-ai": { status: "sin-exclusion", line: 1 }, tavily: { status: "sin-exclusion", line: 0 }, replicate: { status: "sin-exclusion", line: 0 },
  "fal-ai": { status: "sin-exclusion", line: 0 }, "otter-ai": { status: "sin-exclusion", line: 0 }, windsurf: { status: "sin-exclusion", line: 0 },
  cursor: { status: "depende", line: 1 }, veo: { status: "depende", line: 0 }, cohere: { status: "depende", line: 0 },
  cline: { status: "depende", line: 1 }, openrouter: { status: "depende", line: 0 }, leonardo: { status: "depende", line: 1 },
  ollama: { status: "no-entrena", line: 0 }, "lm-studio": { status: "no-entrena", line: 1 }, llamaindex: { status: "no-entrena", line: 0 },
  groq: { status: "no-entrena", line: 0 }, "fireflies-ai": { status: "no-entrena", line: 0 }, magicschool: { status: "no-entrena", line: 0 },
  "microsoft-copilot": { status: "no-entrena", line: 0 }, writesonic: { status: "no-entrena", line: 0 },
  recraft: { status: "contradiccion", line: 0 }, "jasper-ai": { status: "contradiccion", line: 0 },
  perplexity: { status: "no-consta", line: 1 }, deepseek: { status: "no-consta", line: 0 }, udio: { status: "no-consta", line: 1 },
  pika: { status: "no-consta", line: 2 }, "luma-ai": { status: "no-consta", line: 1 }, synthesia: { status: "no-consta", line: 2 },
  "opus-clip": { status: "no-consta", line: 0 }, langflow: { status: "no-consta", line: 0 }, continue: { status: "no-consta", line: 2 },
  "weights-biases": { status: "no-consta", line: 1 }, midjourney: { status: "no-consta", line: 1 }, whisper: { status: "no-consta", line: 1 },
  anythingllm: { status: "no-consta", line: 1 }, "open-webui": { status: "no-consta", line: 0 }, pinecone: { status: "no-consta", line: 0 },
  weaviate: { status: "no-consta", line: 0 }, grok: { status: "no-consta", line: 0 }, "beautiful-ai": { status: "no-consta", line: 0 },
  "copy-ai": { status: "no-consta", line: 0 },
};
