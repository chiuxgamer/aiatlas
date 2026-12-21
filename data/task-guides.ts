// Guías prácticas por tarea para las páginas de alta intención (IA para escribir, para programar y para estudiar).
// Son métodos de comprobación para el lector, no resultados: AIAtlas no ha probado estas herramientas con cuentas propias.
// Las cifras de las tablas salen de las fichas verificadas (tool-profiles) y de la calculadora (subscription-plans).
/** Fecha en que se añadieron las tablas y las pruebas de estas páginas (para el sitemap y la fecha visible). */
export const taskGuidesUpdated = "2026-12-21";

export type TaskPractice = { title: string; steps: string[]; observe: string };
export type TaskGuide = { tools: string[]; practice: TaskPractice; beforePaying: string[] };

export const taskGuides: Record<"escribir" | "programar" | "estudiar", TaskGuide> = {
  escribir: {
    tools: ["chatgpt", "claude", "grammarly"],
    practice: {
      title: "Prueba de corrección con errores conocidos",
      steps: [
        "Toma un texto propio de unas 300 palabras y añade a propósito cinco errores que conozcas: dos de ortografía, uno de concordancia, una fecha incorrecta y una frase ambigua.",
        "Pide a cada herramienta, con la misma instrucción, que corrija el texto y explique cada cambio.",
        "Cuenta cuántos de los cinco errores corrige, cuántos cambios innecesarios introduce y si inventa datos al «arreglar» la fecha.",
        "Repite con un texto que no puedas compartir solo después de revisar en la ficha si la herramienta usa tus textos para entrenar y cómo desactivarlo.",
      ],
      observe: "Para textos que vas a publicar o vender, mira primero la columna de derechos: si no consta, la herramienta puede servir para borradores, pero conviene leer sus términos antes de usar el resultado.",
    },
    beforePaying: ["Si el plan gratuito no publica cifras de uso, haz la prueba en un día normal de trabajo antes de pagar.", "Comprueba si el precio está en dólares: el importe en euros depende del tipo de cambio y de los impuestos."],
  },
  programar: {
    tools: ["github-copilot", "windsurf", "claude", "bolt-new", "lovable", "replit-ai"],
    practice: {
      title: "Prueba con un test que falla",
      steps: [
        "Prepara un repositorio de prueba sin código de clientes ni claves, con una función pequeña y un test que falle por un error conocido.",
        "Pide a cada asistente que haga pasar el test sin modificar el propio test, con la misma instrucción.",
        "Ejecuta toda la batería de tests, revisa el diff línea a línea y anota si tocó archivos que no debía o añadió dependencias.",
        "Mide cuánta cuota del plan gratuito gastó la tarea para estimar si te basta o necesitas un plan de pago.",
      ],
      observe: "Antes de usarlo con código de tu empresa, revisa la columna de entrenamiento: varios planes individuales usan tu código para entrenar salvo que lo desactives.",
    },
    beforePaying: ["Bolt mide el uso en tokens y Lovable en créditos: un proyecto largo puede agotar la cuota antes de fin de mes.", "Si trabajas en equipo, compara el plan por usuario: el precio individual no incluye controles de organización."],
  },
  estudiar: {
    tools: ["chatgpt", "claude", "gemini", "perplexity"],
    practice: {
      title: "Prueba con un tema que ya domines",
      steps: [
        "Elige un tema que ya hayas aprobado y prepara cinco preguntas con su respuesta correcta y la página de tus apuntes donde aparece.",
        "Pide a cada herramienta que te explique el tema y que genere cinco preguntas de repaso con la solución.",
        "Compara sus explicaciones con tus apuntes: anota los errores, las afirmaciones sin fuente y si las preguntas cubren lo que te van a evaluar.",
        "Solo después úsala con un tema nuevo, y contrasta cada dato importante con tus apuntes o la bibliografía de la asignatura.",
      ],
      observe: "Si vas a entregar un trabajo, comprueba antes qué permite tu centro y cómo documentar el uso de la IA.",
    },
    beforePaying: ["Los planes gratuitos de estas herramientas no publican cifras fijas de uso: prueba en una semana de estudio real antes de pagar.", "La tabla muestra el plan de pago más barato de cada una con su fuente y su fecha; si está en dólares, el importe en euros depende del tipo de cambio y de los impuestos."],
  },
};
