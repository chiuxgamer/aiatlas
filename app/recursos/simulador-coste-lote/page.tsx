import Link from "next/link";
import { BatchSimulator } from "@/components/resources/batch-simulator";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { usdToEur } from "@/data/fx";
import { audioResult, imageResult, textResult, type Ranked } from "@/lib/batch-experiments";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/recursos/simulador-coste-lote",
  title: "Simulador de coste por lotes: audio, texto e imagen con IA",
  description: "Calcula cuánto cuesta transcribir horas de audio, procesar miles de textos o generar cientos de imágenes con tarifas publicadas y fechadas.",
});

const usd = (value: number) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "USD" }).format(value);
const eur = (value: number) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(usdToEur(value));
const line = (row: Ranked) => `${row.label}: ${usd(row.usd)} (≈ ${eur(row.usd)})`;

function Experiment({ title, question, assumption, results, finding, limits, reproduce }: { title: string; question: string; assumption: string; results: Ranked[]; finding: string; limits: string; reproduce: string }) {
  return (
    <section className="mt-8 border-t border-rule pt-5">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2"><strong>Pregunta:</strong> {question}</p>
      <p className="mt-2 text-secondary"><strong className="text-ink">Supuestos:</strong> {assumption}</p>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-secondary">{results.map((row) => <li key={row.label}>{line(row)}</li>)}</ol>
      <p className="mt-3 text-ink"><strong>Lo que dice el cálculo:</strong> {finding}</p>
      <p className="mt-2 text-secondary"><strong className="text-ink">Lo que no dice:</strong> {limits}</p>
      <p className="mt-2 text-secondary"><strong className="text-ink">Para repetirlo:</strong> {reproduce}</p>
    </section>
  );
}

export default function Page() {
  const audio = audioResult();
  const textNow = textResult(false);
  const textBatch = textResult(true);
  const image = imageResult();
  const times = (rows: Ranked[]) => new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 }).format(rows.at(-1)!.usd / rows[0].usd);
  return (
    <div className="site-wrap max-w-5xl py-10">
      <Breadcrumb items={[{ label: "Inicio", href: "/" }, { label: "Recursos", href: "/recursos" }, { label: "Simulador por lotes" }]} />
      <p className="kicker">Calculadora</p>
      <h1 className="display-title mt-3 text-4xl sm:text-6xl">¿Cuánto cuesta un lote entero?</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-secondary">Las tarifas se publican por minuto, por millón de tokens o por megapíxel. Indica tu trabajo y mira lo que cuesta completo, al mes y en euros. No se ejecuta ningún modelo ni hace falta cuenta.</p>
      <div className="section-rule mt-8"><BatchSimulator /></div>

      <section aria-labelledby="experimentos" className="mt-14">
        <h2 id="experimentos" className="font-display text-2xl font-semibold">Tres cálculos que puedes repetir</h2>
        <p className="mt-2 max-w-3xl text-secondary">Son cálculos sobre tarifas publicadas, no pruebas de los servicios.</p>
        <Experiment title="100 horas de entrevistas grabadas" question="¿cuánto separa a la opción más barata de la más cara?" assumption="audio pregrabado, sin repeticiones ni descuentos por volumen."
          results={audio} finding={`La más cara cuesta ${times(audio)} veces lo que la más barata.`}
          limits="nada sobre precisión en español, separación de hablantes ni plazos." reproduce="tipo «Transcribir audio», 100 horas, 0 % de repeticiones." />
        <Experiment title="1.000 documentos de 10.000 tokens resumidos en 500" question="¿cuánto cambia el modo por lotes?" assumption="10.000 tokens de entrada y 500 de salida por documento; el descuento del 50 % solo se aplica donde está comprobado."
          results={textBatch} finding={`Sin modo por lotes la opción más barata cuesta ${usd(textNow[0].usd)}; con él, ${usd(textBatch[0].usd)}.`}
          limits="no iguala los modelos entre sí ni cuenta reintentos, caché o tramos de contexto largo. El modo por lotes entrega con retraso." reproduce="tipo «Procesar textos», 1.000 documentos, y marca o desmarca el modo por lotes." />
        <Experiment title="500 imágenes de 1 megapíxel" question="¿sale más barato pagar por megapíxel o por imagen?" assumption="una sola generación por imagen, tamaño de hasta 1 megapíxel."
          results={image} finding={`La opción más barata es ${image[0].label}; la más cara cuesta ${times(image)} veces más.`}
          limits="ni calidad ni cuántos intentos necesitarás hasta una imagen útil: ese suele ser el coste real." reproduce="tipo «Generar imágenes», 500 imágenes, 1 megapíxel. Sube las repeticiones para simular descartes." />
      </section>

      <p className="mt-12 text-sm">Relacionado: <Link className="text-link" href="/recursos/calculadora-coste-tokens">calculadora de tokens y API frente a suscripción</Link>, <Link className="text-link" href="/investigaciones/coste-de-transcribir-audio-y-sintetizar-voz-por-api">coste de transcribir audio</Link> y <Link className="text-link" href="/investigaciones/coste-de-generar-imagenes-por-api">coste de generar imágenes</Link>.</p>
    </div>
  );
}
