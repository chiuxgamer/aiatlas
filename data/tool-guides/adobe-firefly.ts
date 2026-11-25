import { guideImages } from "./guide-images";
import type { ToolGuide } from "./index";

export const fireflyGuide: ToolGuide = {
  title: "Adobe Firefly: retoque, créditos y control de la imagen",
  seoTitle: "Adobe Firefly: precios, créditos y relleno generativo",
  description: "Entiende los planes de Adobe Firefly y practica con una foto propia. Aprende a limitar el retoque y comprobar bordes, sombras y derechos.",
  checked: "2026-11-25",
  evidence: "protocol",
  image: guideImages.firefly,
  sources: [
    { title: "Adobe · Comparación de planes de Firefly en España", href: "https://www.adobe.com/es/products/firefly/plans.html" },
    { title: "Adobe · Preguntas sobre créditos generativos", href: "https://helpx.adobe.com/es/creative-cloud/apps/generative-ai/generative-credits-faq.html" },
    { title: "Adobe · Eliminar objetos con relleno generativo", href: "https://helpx.adobe.com/firefly/mobile/edit-images/transform-images-using-generative-fill/remove-objects.html" },
  ],
  comparisons: [
    { title: "Controla la preparación local de una imagen con ComfyUI", href: "/herramienta/comfyui" },
    { title: "Compara dos enfoques para crear imágenes", href: "/comparativas/midjourney-vs-leonardo-ai" },
    { title: "Contrasta los límites de las herramientas gratis", href: "/blog/mejores-ia-gratis" },
  ],
  content: [
    {
      id: "funcion", heading: "Qué es Firefly y cuándo ayuda en un retoque",
      paragraphs: [
        "En una buena foto de producto, un cable distrae en el fondo. Eliminarlo parece una operación pequeña hasta que descubres que su sombra también desaparece, cambia el color de la pared o se desdibuja el borde del producto. Adobe Firefly agrupa modelos y funciones generativas de imagen, vídeo y audio. En retoque, el relleno generativo permite delimitar una zona donde completar, retirar o sustituir elementos. Esa selección es la primera decisión de calidad.",
        "Firefly puede referirse a la aplicación web, a modelos de Adobe o a funciones accesibles desde aplicaciones de Creative Cloud. Empieza identificando qué superficie, modelo y herramienta tienes delante. Una opción que aparece en Photoshop puede tener controles distintos en la aplicación web. En un equipo, anota los tres datos junto al archivo, así se puede repetir la parte relevante del proceso y entender qué cubre la suscripción.",
        "Un caso razonable es preparar un fondo neutro para una composición de prueba. También puedes explorar cuánto margen falta alrededor de una foto para una maqueta horizontal. Si trabajas con imágenes cuyo propósito es documentar cómo era una escena, la edición puede cambiar su significado. Conserva el original y decide con quien encarga la pieza qué cambios son admisibles. Si solo necesitas recortar, ajustar exposición o quitar una mota, compara primero con una corrección convencional.",
      ],
    },
    {
      id: "precio", heading: "Plan gratuito, niveles de pago y créditos generativos",
      paragraphs: [
        "Adobe ofrece acceso gratuito limitado y describe planes Firefly Standard, Pro y Pro Plus en la comparativa pública española. Los cupos, funciones estándar, opciones prémium y modelos incluidos se explican en su página española y en las preguntas frecuentes de créditos. Los precios de referencia de la tabla incluyen IVA. Consulta los importes del periodo y las condiciones de renovación en la pantalla del proveedor. Si ya pagas Creative Cloud, revisa en la cuenta qué créditos aporta tu plan y qué ocurre tras agotarlos.",
        "Una suscripción puede dar acceso a varias funciones sin que todas tengan el mismo coste. Antes de empezar, selecciona la operación concreta y consulta cómo la contabiliza Adobe. Un retoque de imagen, una secuencia de vídeo y el acceso a un modelo de terceros pueden tener condiciones diferentes. Guarda el nombre exacto del plan junto al cargo o saldo observado. Si tienes un abono heredado, usa la tabla para ese abono o pide confirmación al proveedor.",
        "Para estimar un lote, separa el trabajo previsto de las repeticiones. Si hay 14 imágenes, esperas dos variantes por cada una y quieres reservar ocho ensayos extra, prepara presupuesto para 36 intentos. Esta cifra es una cantidad de operaciones hipotética. Aplica el cargo documentado de la operación escogida y registra cuánto tiempo exige escoger y revisar las variantes. La utilidad del plan depende del coste por imagen aceptada y del tiempo que libere.",
      ],
      table: { headers: ["Nivel", "Precio de referencia", "Créditos o condiciones"], rows: [
        ["Gratis", "0 €", "Acceso limitado"],
        ["Standard", "11,17 €/mes", "2.000 al mes"],
        ["Pro", "22,36 €/mes antes de promociones", "4.000 al mes"],
        ["Pro Plus", "55,91 €/mes antes de promociones", "10.000 al mes"],
      ] },
    },
    {
      id: "prueba", heading: "Tutorial de relleno generativo con una fotografía propia",
      paragraphs: [
        "Paso 1. Fotografía un libro liso cerrado junto a un lápiz, sobre una mesa con luz lateral. Coloca el lápiz separado unos centímetros del libro. Busca un fondo que muestre una línea reconocible, como la junta entre dos tablas. El ensayo consiste en quitar el lápiz dejando intactos la forma del libro, la junta y el sentido de la luz. Guarda una copia original y usa otra para el ensayo.",
        "Paso 2. Abre la herramienta de relleno o retirada de objetos en la superficie que tengas disponible. Sube la copia, activa el modo de quitar y pinta sobre el lápiz y su sombra inmediata. Deja un margen pequeño alrededor. Si quieres probar otra selección, hazlo sobre el mismo original. Cambiar la zona y las instrucciones a la vez dificulta saber qué alteró el resultado.",
        "Paso 3. Valora dos selecciones. La primera encierra lápiz y sombra sin tocar la junta. La segunda incluye solo el lápiz. Según la posición y el modo utilizado, puede que el cambio de textura o la sombra residual se noten. Abre el antes y el después al mismo zoom. Examina los puntos donde la máscara termina y mira la imagen completa para comprobar si el retoque llama la atención. Escribe qué variante usarías y dónde se ve una discontinuidad.",
        "Paso 4. Si la primera variante resulta coherente, prueba un recorte con el formato real del encargo y exporta una copia identificada. Verifica por separado el color y el contenido. Si el original contenía una referencia que presenta un producto de una manera determinada, confirma que el archivo conserva esa propiedad. Una foto de prueba puede aprobarse para una maqueta y necesitar una revisión distinta antes de llegar a un catálogo.",
      ],
      prompt: "Criterio de aceptación: el lápiz y su sombra dejan de verse, la madera conserva la dirección de la veta, la junta continúa y el contorno del libro permanece intacto.",
    },
    {
      id: "control", heading: "Cómo conservar un original y detectar un cambio indebido",
      paragraphs: [
        "Usa tres puntos de comparación que se puedan nombrar. En este ejercicio, la esquina inferior del libro sirve para observar contorno, la junta de la mesa para observar continuidad y la sombra del libro para observar dirección. Repite la comprobación en cada variante. Si el lápiz desaparece pero la junta cambia de inclinación, registra un defecto concreto antes de decidir si merece otra generación o un retoque manual.",
        "Evalúa el tamaño final de publicación. En una miniatura quizá se pierda una textura extraña. En una foto de detalle, la repetición de una veta resulta más visible y puede afectar la presentación. Haz el mismo recorte de las dos versiones y compara en el tamaño de lectura previsto. Si la pieza tiene variantes para distintos canales, conserva un original de trabajo y deriva de él cada exportación. Así no tienes que reconstruir un archivo pequeño si se necesita un formato mayor.",
        "Si interviene un modelo de terceros, identifica el modelo y revisa las condiciones pertinentes antes de prometer al cliente un uso. Guarda copia de la licencia de la entrada, de la configuración y de la aprobación. Para imágenes editoriales, una etiqueta sobre la intervención puede ser necesaria según las normas del medio y el contexto. Esta ficha se apoya en documentación de Adobe. AIAtlas no ejecutó el paso generativo ni usó imágenes generadas para ilustrarla.",
      ],
    },
    {
      id: "elegir", heading: "Firefly, edición manual o un flujo local",
      paragraphs: [
        "Firefly merece una prueba cuando la selección es pequeña, el fondo deja margen creativo y necesitas proponer variantes con rapidez. Un editor con clonación o capas es una alternativa si debes conservar una composición de forma estricta y ya cuentas con textura suficiente del original. ComfyUI es una opción cuando quieres encadenar preparaciones de imagen y registrar cada parámetro de un proceso local. La tarea, el tipo de material y el destino deciden qué prueba tiene sentido.",
        "Para comparar, trabaja con la misma foto y la misma zona. Mide tiempo hasta una copia aceptada, variantes descartadas y facilidad de corregir un detalle después de exportar. Si la superficie web te permite resolver la maqueta pero las correcciones posteriores necesitan una herramienta con capas, calcula ambas partes. Toma la decisión sobre qué flujo usar después de verificar el archivo en su destino y comprobar que el tratamiento respeta el material.",
      ],
    },
    {
      id: "entrega", heading: "Cómo revisar un lote de retoques y su trazabilidad",
      paragraphs: [
        "Si recibes un lote de fotos que comparten composición, trabaja primero sobre una muestra que incluya dos fondos distintos. Una mesa lisa y una con vetas exigen comprobaciones diferentes. Para cada variante escribe qué zona se editó y qué rasgos tienen que sobrevivir intactos. Así una persona puede revisar después el lote sin adivinar la intención. Si en una foto la veta se duplica, decide antes de continuar si es un caso aislado o si hay que cambiar el método para todo el fondo.",
        "Para entregar el trabajo a otra persona, conserva la imagen fuente, una copia que muestre la máscara y el archivo final. Una captura sencilla de selección basta para que quien aprueba la pieza entienda qué parte se trató. Si hay que corregir otra zona, vuelve a la versión de trabajo y decide si la segunda operación se añade o sustituye la anterior. Haz una última revisión a tamaño de salida y compara color y silueta con la fuente original. Así podrás documentar exactamente qué cambios se aprobaron.",
      ],
    },
  ],
  faq: [
    { question: "¿Necesito Photoshop para probar Firefly?", answer: "Adobe ofrece la aplicación Firefly como superficie independiente. Consulta la ayuda de la función concreta y el plan desde el que la usarías." },
    { question: "¿Los créditos cubren por igual imagen y vídeo?", answer: "El consumo depende de la función y el modelo. Adobe distingue funciones y planes en la documentación de créditos." },
    { question: "¿Qué hago si desaparece parte del producto?", answer: "Vuelve al original y reduce la selección. Si el borde sigue cambiando, usa una operación localizada que te permita conservar la forma." },
  ],
};
