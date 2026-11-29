type Processing = {
  basis: string;
  recipients: string;
  retention: string;
  transfers: string;
};

type LegalNotice = {
  operator: {
    name: string;
    nif: string;
    address: string;
    email: string;
    registration?: string;
  };
  contact: Processing;
  analytics?: Omit<Processing, "basis">;
  hosting?: Processing & { purpose: string };
};

function requireText(value: unknown, keys: readonly string[], section: string) {
  if (!value || typeof value !== "object" || keys.some((key) => {
    const field = Reflect.get(value, key);
    return typeof field !== "string" || !field.trim();
  })) {
    throw new Error(`AIATLAS_LEGAL_PUBLIC_JSON incompleto en ${section}`);
  }
}

// Only publish information that the operator has entered for use in these notices.
export function getLegalNotice(): LegalNotice | undefined {
  const source = process.env.AIATLAS_LEGAL_PUBLIC_JSON;
  if (!source) return;

  let notice: LegalNotice;
  try {
    notice = JSON.parse(source);
  } catch {
    throw new Error("AIATLAS_LEGAL_PUBLIC_JSON debe contener un objeto JSON válido");
  }

  requireText(notice?.operator, ["name", "nif", "address", "email"], "operator");
  if (!/^[\w.+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(notice.operator.email)) {
    throw new Error("AIATLAS_LEGAL_PUBLIC_JSON contiene un correo de contacto no válido");
  }
  if (notice.operator.registration !== undefined) {
    requireText(notice.operator, ["registration"], "operator.registration");
  }
  const details = ["recipients", "retention", "transfers"];
  requireText(notice.contact, ["basis", ...details], "contact");
  if (notice.analytics !== undefined) requireText(notice.analytics, details, "analytics");
  if (notice.hosting !== undefined) requireText(notice.hosting, ["purpose", "basis", ...details], "hosting");
  return notice;
}
