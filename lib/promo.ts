// Vigencia de promociones. La fecha «until» es el último día incluido, en hora peninsular española:
// una promoción hasta el 29 de diciembre deja de mostrarse el 30 a las 00:00 de Madrid.
export const PROMO_TIME_ZONE = "Europe/Madrid";

/** Día natural (AAAA-MM-DD) en la zona indicada. */
export function dayIn(now: Date = new Date(), timeZone: string = PROMO_TIME_ZONE): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/** Una promoción sin fecha de fin se considera vigente hasta la próxima revisión de precios. */
export function promoActive(promo: { until?: string } | undefined, day: string = dayIn()): boolean {
  return Boolean(promo) && (!promo?.until || day <= promo.until);
}
