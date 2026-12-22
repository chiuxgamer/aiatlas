import { outputLabel, rights, type Output } from "@/data/research";
import { trainingLabels, trainingUse, type TrainingStatus } from "@/data/training-use";
import { toolProfiles } from "@/data/tool-profiles";
import { decisionSheets } from "@/data/decision-sheets";
import { tools } from "@/data/tools";

export type MatrixRow = {
  slug: string; name: string; category: string;
  training: TrainingStatus; trainingLabel: string; trainingEvidence: string;
  output: Output; outputLabel: string; outputNote: string;
  date: string; supplied: boolean; sheet: boolean;
};

const fromProfiles: MatrixRow[] = tools
  .filter((tool) => toolProfiles[tool.slug] && trainingUse[tool.slug])
  .map((tool) => {
    const profile = toolProfiles[tool.slug];
    const training = trainingUse[tool.slug];
    const right = rights.find((row) => row.slug === tool.slug);
    const output = right?.output ?? "no-consta";
    return {
      slug: tool.slug, name: tool.name, category: tool.category,
      training: training.status, trainingLabel: trainingLabels[training.status], trainingEvidence: profile.privacy[training.line],
      output, outputLabel: outputLabel[output], outputNote: right?.note ?? "Sin clasificación: consulta las condiciones de uso comercial de su ficha.",
      date: profile.corrected?.date ?? profile.checked, supplied: Boolean(profile.supplied?.all), sheet: false,
    };
  });

// Las herramientas con guía no tienen ficha de perfil: sus filas salen de la hoja de decisión.
const fromSheets: MatrixRow[] = tools
  .filter((tool) => decisionSheets[tool.slug] && !toolProfiles[tool.slug])
  .map((tool) => {
    const sheet = decisionSheets[tool.slug];
    return {
      slug: tool.slug, name: tool.name, category: tool.category,
      training: sheet.training, trainingLabel: trainingLabels[sheet.training], trainingEvidence: sheet.items.entrenamiento.answer,
      output: sheet.output, outputLabel: outputLabel[sheet.output], outputNote: sheet.items.comercial.answer,
      date: sheet.checked, supplied: false, sheet: true,
    };
  });

export const matrixRows: MatrixRow[] = [...fromProfiles, ...fromSheets].sort((a, b) => a.name.localeCompare(b.name, "es"));
