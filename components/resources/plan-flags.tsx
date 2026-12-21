import { formatEditorialDate } from "@/data/editorial";
import type { PlanPreset } from "@/data/subscription-plans";

// Avisos visibles de un plan: promociones temporales (con su fecha de fin) y tarifas que no se pudieron revalidar.
// Se pinta igual en el servidor y en el cliente (sin depender de la fecha actual) para no romper la hidratación.
export function PlanFlags({ plan }: { plan: PlanPreset }) {
  if (!plan.promo && !plan.notRechecked) return null;
  return (
    <span className="mt-1 flex flex-col gap-1 text-xs">
      {plan.promo && (
        <span><strong className="text-ink">Promoción temporal:</strong> {plan.promo.text}{plan.promo.until && <> hasta el <time dateTime={plan.promo.until}>{formatEditorialDate(plan.promo.until)}</time></>}. El cálculo usa el precio habitual.</span>
      )}
      {plan.notRechecked && (
        <span><strong className="text-ink">Sin revalidar:</strong> importe consultado el <time dateTime={plan.checked}>{formatEditorialDate(plan.checked)}</time>. {plan.notRechecked}.</span>
      )}
    </span>
  );
}
