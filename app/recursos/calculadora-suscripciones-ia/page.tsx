import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SubscriptionCalculator } from "@/components/resources/subscription-calculator";
import { dayIn } from "@/lib/promo";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/recursos/calculadora-suscripciones-ia",
  title: "Calculadora de suscripciones de IA: coste mensual y anual",
  description: "Suma lo que pagas por herramientas de IA y calcula el coste al mes y al año con precios oficiales con fuente y fecha.",
});

export default function Page() {
  return (
    <div className="site-wrap max-w-5xl py-10">
      <Breadcrumb schema items={[{ label: "Inicio", href: "/" }, { label: "Recursos", href: "/recursos" }, { label: "Calculadora" }]} />
      <p className="kicker">Calculadora</p>
      <h1 className="display-title mt-3 text-5xl sm:text-7xl">Calculadora de suscripciones de IA</h1>
      <p className="mt-4 text-lg text-secondary">Suma tus suscripciones y descubre cuánto pagas al mes y al año. Usa precios oficiales con fuente o introduce el tuyo.</p>
      <div className="section-rule mt-8"><SubscriptionCalculator serverDay={dayIn()} /></div>
      <section className="article-content mt-9 border-t border-rule pt-6">
        <h2>Cómo se calcula</h2>
        <p>Coste anual = suma de los precios mensuales × 12. Los totales se separan por moneda porque AIAtlas no aplica tipos de cambio. El cálculo se hace en tu navegador y no se guarda ni se envía.</p>
        <p>Los precios con facturación anual se muestran como importe mensual equivalente, según los publica el proveedor. Revisa impuestos, promociones y la moneda de tu país antes de contratar.</p>
      </section>
    </div>
  );
}
