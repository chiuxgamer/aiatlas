import Link from "next/link";
import { TokenCalculator } from "@/components/resources/token-calculator";
import { ApiVsSubscription } from "@/components/resources/api-vs-subscription";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { formatEditorialDate } from "@/data/editorial";
import { rateDate, tokenRates } from "@/data/token-rates";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/recursos/calculadora-coste-tokens",
  title: "Coste de tokens de IA y API frente a suscripción",
  description: "Calcula el coste por tokens de dos modelos y a partir de cuántos mensajes al día compensa la suscripción frente a la API. Sin registro.",
});

export default function CalculatorPage() {
  return (
    <div className="site-wrap max-w-4xl py-10">
      <Breadcrumb schema items={[{ label: "Inicio", href: "/" }, { label: "Recursos", href: "/recursos" }, { label: "Calculadora de tokens" }]} />
      <p className="kicker">Costes de API</p>
      <h1 className="display-title mt-3 text-5xl sm:text-7xl">Calculadora de coste de tokens</h1>
      <p className="mt-4 text-lg text-secondary">Estima cuánto cuesta ejecutar una misma tarea con dos modelos. Puedes usar los precios de referencia o introducir los de tu proveedor.</p>
      <div className="section-rule mt-8"><TokenCalculator /></div>
      <section id="api-o-suscripcion" aria-labelledby="api-sub" className="mt-12 border-t border-rule pt-6">
        <h2 id="api-sub" className="font-display text-2xl font-semibold">¿Pagar por tokens o suscribirte?</h2>
        <p className="mb-5 mt-2 max-w-3xl leading-7 text-secondary">Para quien usa el modelo como un chat. La API se factura aparte de la suscripción (lo indican los centros de ayuda de <a className="text-link" href="https://help.openai.com/en/articles/8156019" rel="noopener">OpenAI</a> y <a className="text-link" href="https://support.claude.com/en/articles/9876003" rel="noopener">Anthropic</a>) y no trae la aplicación: necesitas un programa que la use.</p>
        <ApiVsSubscription />
        <p className="mt-4 max-w-3xl text-sm leading-6 text-secondary">Supuestos: tarifa base de las fuentes de abajo; en una conversación larga cada mensaje reenvía el historial, así que sube los tokens de entrada; los modelos y los límites de la suscripción no son equivalentes; no se incluyen impuestos ni comisiones por cambio de moneda. El resultado compara coste, no calidad.</p>
      </section>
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
