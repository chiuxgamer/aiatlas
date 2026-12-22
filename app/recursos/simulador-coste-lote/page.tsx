import Link from "next/link";
import { BatchSimulator } from "@/components/resources/batch-simulator";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { fx, usdToEur } from "@/data/fx";
import { batchRows, excludedRates } from "@/data/batch-rates";
import { formatEditorialDate } from "@/data/editorial";
import { rank, scenarios, type Ranked } from "@/lib/batch-experiments";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/recursos/simulador-coste-lote",
  title: "Simulador de coste por lotes: audio, texto e imagen con IA",
  description: "Calcula cuánto cuesta transcribir horas de audio, procesar miles de textos o generar cientos de imágenes con tarifas publicadas y fechadas.",
});

const usd = (value: number) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "USD" }).format(value);
const eur = (value: number) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(usdToEur(value));
const span = (row: Ranked, format: (value: number) => string) => (row.low === row.high ? format(row.low) : `${format(row.low)} a ${format(row.high)}`);
const line = (row: Ranked) => `${row.label}: ${span(row, usd)} (≈ ${span(row, eur)})`;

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
  const audio = rank("audio", scenarios[0].input);
  const textBatch = rank("text", scenarios[1].input);
  const textNow = rank("text", { ...scenarios[1].input, batch: false });
  const image = rank("image", scenarios[2].input);
  const times = (rows: Ranked[]) => new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 }).format(rows.at(-1)!.low / rows[0].low);
  return (
    <div className="site-wrap max-w-5xl py-10">
      <Breadcrumb schema items={[{ label: "Inicio", href: "/" }, { label: "Recursos", href: "/recursos" }, { label: "Simulador por lotes" }]} />
      <p className="kicker">Calculadora</p>
      <h1 className="display-title mt-3 text-4xl sm:text-6xl">¿Cuánto cuesta un lote entero?</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-secondary">Las tarifas se publican por minuto, por millón de tokens o por megapíxel, y cada proveedor redondea a su manera. Indica tu trabajo y verás el coste completo, con la fórmula. No se ejecuta ningún modelo ni hace falta cuenta.</p>
      <div className="section-rule mt-8"><BatchSimulator rows={batchRows} scenarios={scenarios} usdPerEur={fx.usdPerEur} /></div>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-secondary">Las páginas de precios muestran «$» sin indicar impuestos: se trata como dólares y el impuesto se suma solo si tú lo indicas. Euros con el tipo del Banco Central Europeo del {formatEditorialDate(fx.date)} ({fx.usdPerEur} USD por euro), sin comisiones de cambio. Los descuentos promocionales y por volumen no se aplican. Menor coste no significa mejor resultado.</p>
      <section aria-labelledby="fuera" className="mt-10 max-w-3xl">
        <h2 id="fuera" className="text-xl font-semibold">Lo que no entra, y por qué</h2>
        <dl className="mt-3">{excludedRates.map((item) => <div key={item.name} className="border-t border-rule py-2"><dt className="inline font-semibold">{item.name}: </dt><dd className="inline text-secondary">{item.reason}.</dd></div>)}</dl>
      </section>

      <section aria-labelledby="experimentos" className="mt-14">
        <h2 id="experimentos" className="font-display text-2xl font-semibold">Tres cálculos que puedes repetir</h2>
        <p className="mt-2 max-w-3xl text-secondary">Son cálculos sobre tarifas publicadas, no pruebas de los servicios.</p>
        <Experiment title="100 horas de entrevistas grabadas, un canal" question="¿cuánto separa a la opción más barata de la más cara?" assumption="audio pregrabado mono, sin repeticiones ni descuentos por volumen. Si fuera estéreo, ambos proveedores cobrarían el doble."
          results={audio} finding={`La más cara cuesta ${times(audio)} veces lo que la más barata.`}
          limits="nada sobre precisión en español, separación de hablantes ni plazos." reproduce="pulsa el escenario «100 h de entrevistas»." />
        <Experiment title="1.000 documentos de 10.000 tokens resumidos en 500" question="¿cuánto cambia el modo por lotes?" assumption="10.000 tokens de entrada y 500 de salida por documento; el descuento del 50 % solo se aplica donde está comprobado."
          results={textBatch} finding={`Sin modo por lotes la opción más barata cuesta ${usd(textNow[0].low)}; con él, ${usd(textBatch[0].low)}.`}
          limits="no iguala los modelos entre sí ni cuenta reintentos, caché o tramos de contexto largo. El modo por lotes entrega con retraso." reproduce="pulsa «1.000 documentos en lote» y desmarca el modo por lotes para comparar." />
        <Experiment title="500 imágenes de 1 megapíxel" question="¿sale más barato pagar por megapíxel o por imagen?" assumption="una generación por imagen de 1024 × 1024 píxeles."
          results={image} finding={`La opción con el coste mínimo más bajo es ${image[0].label}${image[0].low === image[0].high ? "" : ", pero su factura puede doblarse según cómo cuente el megapíxel"}. La más cara cuesta ${times(image)} veces el mínimo.`}
          limits="ni calidad ni cuántos intentos necesitarás hasta una imagen útil: ese suele ser el coste real." reproduce="pulsa «500 imágenes 1024×1024». Sube las repeticiones para simular descartes." />
      </section>

      <p className="mt-12 text-sm">Relacionado: <Link className="text-link" href="/recursos/calculadora-coste-tokens">calculadora de tokens y API frente a suscripción</Link>, <Link className="text-link" href="/investigaciones/coste-de-transcribir-audio-y-sintetizar-voz-por-api">coste de transcribir audio</Link> y <Link className="text-link" href="/investigaciones/coste-de-generar-imagenes-por-api">coste de generar imágenes</Link>.</p>
    </div>
  );
}
