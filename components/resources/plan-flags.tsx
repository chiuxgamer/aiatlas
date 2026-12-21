"use client";

import { useSyncExternalStore } from "react";
import { formatEditorialDate } from "@/data/editorial";
import type { PlanPreset } from "@/data/subscription-plans";
import { dayIn, promoActive } from "@/lib/promo";

const noop = () => () => {};

// Avisos visibles de un plan: promociones temporales y tarifas que no se pudieron revalidar.
// serverDay es el día (hora de Madrid) en que se generó la página: el HTML y la hidratación usan ese día,
// y en el navegador se vuelve a comprobar con el día real, así que una promoción vencida desaparece
// aunque la página estática se generase antes.
export function PlanFlags({ plan, serverDay }: { plan: PlanPreset; serverDay: string }) {
  const day = useSyncExternalStore(noop, () => dayIn(), () => serverDay);
  const promo = promoActive(plan.promo, day) ? plan.promo : undefined;
  if (!promo && !plan.notRechecked) return null;
  return (
    <span className="mt-1 flex flex-col gap-1 text-xs">
      {promo && (
        <span><strong className="text-ink">Promoción temporal:</strong> {promo.text}{promo.until && <> hasta el <time dateTime={promo.until}>{formatEditorialDate(promo.until)}</time> (hora peninsular española)</>}. El cálculo usa el precio habitual.</span>
      )}
      {plan.notRechecked && (
        <span><strong className="text-ink">Sin revalidar:</strong> importe consultado el <time dateTime={plan.checked}>{formatEditorialDate(plan.checked)}</time>. {plan.notRechecked}.</span>
      )}
    </span>
  );
}
