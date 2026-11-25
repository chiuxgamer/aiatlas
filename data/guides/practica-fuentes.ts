import type { EditorialLink } from "@/data/editorial";

export const sourcePractice = {
  files: [
    { title: "Descargar acta A03 (.txt)", href: "/recursos/practica-fuentes/acta-03.txt", download: true },
    { title: "Descargar acuerdo A05 (.txt)", href: "/recursos/practica-fuentes/acuerdo-05.txt", download: true },
    { title: "Descargar encargo (.txt)", href: "/recursos/practica-fuentes/encargo.txt", download: true },
    { title: "Descargar clave de corrección (.csv)", href: "/recursos/practica-fuentes/clave.csv", download: true },
  ] satisfies EditorialLink[],
  prompt: "Usa únicamente los dos documentos. Devuelve cinco filas, para plazas, fecha, hora, presupuesto de materiales y proyector. En cada fila indica valor, estado y referencia. Deja vacío el valor que no conste. Conserva las condiciones y distingue una autorización de un gasto. Explica qué cambió entre A03 y A05.",
};
