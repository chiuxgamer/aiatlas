import { outputLabel, rights, type Output } from "@/data/research";
import { trainingLabels, trainingUse, type TrainingStatus } from "@/data/training-use";
import { toolProfiles } from "@/data/tool-profiles";
import { decisionSheets } from "@/data/decision-sheets";
import { tools } from "@/data/tools";

export type MatrixRow = {
  slug: string; name: string; category: string;
  training: TrainingStatus; trainingLabel: string; trainingEvidence: string;
  output: Output; outputLabel: string; outputNote: string;
  date: string; supplied: boolean; sheet: boolean; unconfirmed: string[];
};

/** Motivos por los que una fila no está cerrada. Vacío no significa probado: significa leído en la fuente. */
function gaps(training: TrainingStatus, output: Output, supplied: boolean, unreadCount = 0) {
  return [
    training === "no-consta" && "entrenamiento sin confirmar",
    training === "contradiccion" && "fuentes contradictorias sobre el entrenamiento",
    output === "no-consta" && "titularidad sin confirmar",
    supplied && "datos aportados sin leer",
    unreadCount > 0 && "alguna respuesta de la hoja sin leer o sin constar",
  ].filter((reason): reason is string => Boolean(reason));
}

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
      date: profile.corrected?.date ?? profile.checked, supplied: Boolean(profile.supplied?.all), sheet: false, unconfirmed: gaps(training.status, output, Boolean(profile.supplied)),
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
      unconfirmed: gaps(sheet.training, sheet.output, false, Object.values(sheet.items).filter((item) => item.status !== "verificado").length),
    };
  });

export const matrixRows: MatrixRow[] = [...fromProfiles, ...fromSheets].sort((a, b) => a.name.localeCompare(b.name, "es"));
