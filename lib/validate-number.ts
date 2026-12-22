// Validación de campos numéricos de las calculadoras. Nunca corrige en silencio: o hay un valor válido
// (el 0 escrito lo es cuando el mínimo lo permite) o hay un error que se muestra y detiene el cálculo.
export type NumberRule = { min: number; max: number; integer?: boolean };
export type Parsed = { value: number; error?: undefined } | { value?: undefined; error: string };

const nf = (value: number) => new Intl.NumberFormat("es-ES").format(value);

export function parseNumber(raw: string, { min, max, integer }: NumberRule): Parsed {
  const text = raw.trim();
  if (text === "") return { error: "Escribe un número; para no contar nada, escribe 0 si el campo lo admite." };
  // Coma o punto decimal. Sin separadores de millar: «1.000,5» o «1,000» se rechazan antes que adivinar.
  if (!/^-?\d+([.,]\d+)?$/.test(text)) return { error: "Usa solo cifras, sin separadores de millar (por ejemplo, 1000 o 1,5)." };
  const value = Number(text.replace(",", "."));
  if (!Number.isFinite(value)) return { error: "El número es demasiado grande." };
  if (integer && !Number.isInteger(value)) return { error: "Tiene que ser un número entero." };
  if (value < min) return { error: `El mínimo es ${nf(min)}.` };
  if (value > max) return { error: `El máximo es ${nf(max)}.` };
  return { value };
}
