import Link from "next/link";
import { TokenCalculator } from "@/components/resources/token-calculator";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { formatEditorialDate } from "@/data/editorial";
import { rateDate, tokenRates } from "@/data/token-rates";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/recursos/calculadora-coste-tokens",
  title: "Calculadora de coste de tokens de IA",
  description: "Compara el precio de dos modelos de IA con tus tokens de entrada, salida y solicitudes al mes. Gratuita y sin registro.",
});

export default function CalculatorPage() {
  return (
    <div className="site-wrap max-w-4xl py-10">
      <Breadcrumb items={[{ label: "Inicio", href: "/" }, { label: "Recursos", href: "/recursos" }, { label: "Calculadora de tokens" }]} />
      <p className="kicker">Costes de API</p>
      <h1 className="display-title mt-3 text-5xl sm:text-7xl">Calculadora de coste de tokens</h1>
      <p className="mt-4 text-lg text-secondary">Estima cuánto cuesta ejecutar una misma tarea con dos modelos. Puedes usar los precios de referencia o introducir los de tu proveedor.</p>
      <div className="section-rule mt-8"><TokenCalculator /></div>
      <section className="article-content mt-9 border-t border-rule pt-6">
        <h2>Cómo se calcula</h2>
        <p>Coste por llamada = (tokens de entrada × precio de entrada + tokens de salida × precio de salida) ÷ 1 000 000. Para el coste mensual, multiplica por las solicitudes del mes.</p>
        <p>Con 2 000 tokens de entrada a 1 USD por millón y 300 de salida a 5 USD por millón, una llamada cuesta 0,0035 USD. Diez mil llamadas con ese consumo cuestan 35 USD.</p>
        <p>Las tarifas se aplican de forma lineal. Confirma tramo de contexto, caché, llamadas a herramientas, modalidad, impuestos y facturación del proveedor. Si el servicio factura tokens de razonamiento como salida, inclúyelos en la cifra de salida.</p>
        <p>Los cálculos se hacen en tu navegador. La herramienta no envía los datos del formulario a un proveedor de IA.</p>
      </section>
      <section className="mt-8 border-t border-rule pt-6">
        <h2 className="font-display text-2xl font-semibold">Tarifas y fuentes</h2>
        <p className="mt-2 text-secondary">Comprobadas el <time dateTime={rateDate}>{formatEditorialDate(rateDate)}</time>. Precios en USD por millón de tokens.</p>
        <ul className="mt-3 space-y-3 text-sm text-secondary">
          {tokenRates.map(({ id, title, source, rates, scope }) => (
            <li key={id}><a href={source} className="text-link">{title}</a> · {rates.input} entrada / {rates.output} salida. {scope}.</li>
          ))}
        </ul>
        <Link href="/blog/mejores-ia-gratis" className="text-link mt-5 inline-block">Guía de planes gratuitos y límites</Link>
      </section>
    </div>
  );
}
