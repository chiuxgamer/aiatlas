// Tipo de cambio de referencia del Banco Central Europeo, leído en https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml.
// Solo sirve para dar un orden de magnitud: el importe real lo fija el proveedor, con su propio cambio, impuestos y comisiones.
export const fx = {
  date: "2026-12-02",
  usdPerEur: 1.0856,
  source: "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml",
} as const;

export const usdToEur = (usd: number) => usd / fx.usdPerEur;
