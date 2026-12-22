// Comparación propia de una categoría: responde «qué tipo de herramienta necesito», no «qué plan es más barato».
// Precio, plan gratuito y entrenamiento salen de las fichas y de la matriz; aquí solo se añade el tipo y cómo se cobra.
export type CategoryCompare = {
  updated: string;
  title: string; intro: string;
  rows: { slug: string; type: string; billing: string }[];
  choose: { need: string; answer: string }[];
  tests: { title: string; input: string; expected: string[] }[];
};

export const categoryCompare: Record<string, CategoryCompare> = {
  programacion: {
    updated: "2026-12-22",
    title: "Tres tipos de herramienta, tres formas de pagar",
    intro: "Un asistente dentro de tu editor, un editor nuevo y un constructor web no resuelven lo mismo. Decide el tipo antes de comparar precios.",
    rows: [
      { slug: "github-copilot", type: "Asistente en tu editor", billing: "Cuota por usuario y mes" },
      { slug: "windsurf", type: "Editor propio y plugins", billing: "Cuota mensual con cuota de uso diaria o semanal" },
      { slug: "cursor", type: "Editor propio", billing: "Precio no leído en la ficha" },
      { slug: "bolt-new", type: "Constructor web en el navegador", billing: "Cuota mensual medida en tokens" },
      { slug: "lovable", type: "Constructor web en el navegador", billing: "Cuota mensual medida en créditos" },
      { slug: "replit-ai", type: "Entorno en el navegador con agente", billing: "Cuota con facturación anual" },
    ],
    choose: [
      { need: "Ya tienes un proyecto y un editor que no quieres cambiar", answer: "Empieza por un asistente que se instale en él." },
      { need: "Quieres un agente que trabaje sobre todo el proyecto y aceptas cambiar de editor", answer: "Prueba un editor propio con su plan gratuito." },
      { need: "No tienes proyecto y quieres una primera versión navegable", answer: "Un constructor web; antes, comprueba cómo se exporta el código y cómo se mide el uso." },
      { need: "El código es de un cliente", answer: "Mira primero la columna de entrenamiento y las condiciones de equipo; si no queda claro, no subas el código." },
    ],
    tests: [
      {
        title: "Para asistentes y editores: un fallo que ya conoces",
        input: "Una función que calcule el total con IVA del 21 % y devuelva 0 para un carrito vacío, con un test que falle porque hoy devuelve un error. Pide arreglar la función sin tocar el test.",
        expected: ["El test pasa y el carrito [10, 20] da 36,30.", "El diff solo cambia la función.", "No añade dependencias."],
      },
      {
        title: "Para constructores web: un formulario con reglas",
        input: "Pide un formulario de reserva con nombre obligatorio y número de personas entre 1 y 8, sin base de datos.",
        expected: ["Con el nombre vacío muestra un error y no envía.", "0 y 9 personas se rechazan; 1 y 8 se aceptan.", "Se puede usar solo con el teclado."],
      },
    ],
  },
};
