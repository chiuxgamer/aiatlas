import { guideImages } from "./guide-images";
import type { ToolGuide } from "./index";

export const klingGuide: ToolGuide = {
  title: "Kling AI: cómo crear vídeo y controlar los reintentos",
  seoTitle: "Kling AI: qué es, precios y cómo crear tu primer vídeo",
  description: "Aprende a usar Kling AI de imagen a vídeo, compara opciones de acceso y evalúa continuidad, movimiento y coste por plano con un ejercicio.",
  checked: "2026-11-25",
  evidence: "protocol",
  image: guideImages.kling,
  sources: [
    { title: "Kling AI · Guía de Kling 4.0", href: "https://kling.ai/quickstart/kling-4-model-user-guide" },
    { title: "Kling AI · Acceso y planes", href: "https://kling.ai/app/page-pricing" },
    { title: "Kling AI · Condiciones de pago", href: "https://kling.ai/docs/payment-policy" },
    { title: "Kling AI · Precios de API", href: "https://kling.ai/dev/pricing" },
  ],
  comparisons: [
    { title: "Edita y subtitula el metraje con CapCut", href: "/herramienta/capcut-ai" },
    { title: "Compara controles de cámara con Higgsfield", href: "/herramienta/higgsfield" },
    { title: "Consulta las opciones de vídeo en Runway", href: "/herramienta/runway" },
  ],
  content: [
    {
      id: "inicio", heading: "Qué es Kling AI y para qué tipo de plano sirve",
      paragraphs: [
        "Un plano de cinco segundos puede fallar aunque la primera imagen parezca perfecta. El asa de una taza cambia de lado, la sombra se despega de la mesa o la cámara se mueve cuando solo debía moverse el objeto. Kling AI genera vídeo a partir de texto o de material visual. Esta guía parte de un encargo pequeño que permite reconocer esos fallos antes de dedicar créditos a piezas que requieren más tomas.",
        "De texto a vídeo sirve para explorar el encuadre de una escena todavía indefinida. De imagen a vídeo resulta más útil cuando ya has elegido sujeto, luz y posición. En este segundo caso, la foto es una referencia visual y el texto describe qué debe ocurrir después. La guía de Kling 4.0 documenta controles adicionales, como referencias y fotogramas, cuya disponibilidad depende de la configuración elegida. Añade cada control cuando tengas un problema concreto que resolver.",
        "Piensa en el clip como un plano dentro de un montaje. Puedes aprovechar un fondo en movimiento para abrir una presentación o ensayar el ritmo de una transición entre dos planos rodados. Si el encargo exige conservar el tamaño exacto de un producto, representar una operación real o mostrar un texto sin cambios, fija esas exigencias antes de generar. Para un plano de catálogo puede ser más directo grabar el producto con la cámara inmóvil y animar solo los rótulos en el editor.",
      ],
    },
    {
      id: "precio", heading: "Precio, créditos y acceso gratuito de Kling AI",
      paragraphs: [
        "Kling documenta acceso inicial con créditos en su oferta gratuita. La página pública sirve para comprobar la existencia del acceso y la aplicación muestra qué modelo, resolución y modalidad puede elegir cada cuenta. Confirma el cargo que aparece al preparar una generación. La vista pública consultada no permite acreditar un importe final único en euros para España. Para comparar Standard, Pro o Premier, anota periodicidad, moneda, créditos de renovación y condiciones del tramo que verías al contratar.",
        "Distingue los créditos que llegan con una membresía de los que compras aparte. Comprueba la vigencia que establece la política de pago para cada tipo. Si el equipo necesita editar muchos clips en un día, mira también las condiciones de cola y disponibilidad. La API tiene su propio tarifario y unidad de cobro. Una tarifa de la API puede ser útil para una integración, mientras que el usuario que genera a mano necesita calcular el coste de la membresía y de los intentos.",
        "Ejemplo de presupuesto, con números ficticios. Tu saldo es de 240 créditos y la pantalla indica 30 por intento para un ajuste particular. Quedan ocho intentos a ese coste. Con tres planos que admiten dos variaciones cada uno, reservarías 180 para producción y 60 para repetir dos tomas. Si cambias resolución o modelo, rehace el cálculo con el cargo mostrado. Apunta también los intentos descartados. Distribuir 180 créditos entre dos planos aceptados da 90 por plano entregable, aunque cada pulsación se anunciara a 30.",
      ],
      creditExample: [240, 30, 6],
      table: { headers: ["Modalidad", "Qué confirmar", "Dato de control"], rows: [
        ["Acceso inicial", "Cupo, modelos y condiciones de exportación", "Saldo antes del primer intento"],
        ["Membresía", "Cargo de renovación, créditos y derechos de uso", "Total del periodo y caducidad"],
        ["API", "Tarifa, modelo y parámetros de vídeo", "Coste de la operación concreta"],
      ] },
    },
    {
      id: "practica", heading: "Tutorial para animar una foto de producto sin perder continuidad",
      paragraphs: [
        "Paso 1. Haz con tu móvil una foto de una taza lisa sobre una mesa. Coloca el asa hacia la derecha y pon un papel blanco sin texto detrás. Fotografía en horizontal y deja margen alrededor. Usa una mesa bien iluminada y guarda el original. Esa escena ofrece tres referencias fáciles de inspeccionar: la silueta de la taza, la unión del asa y el borde horizontal de la mesa. Evita personas y marcas para que el ensayo se pueda compartir.",
        "Paso 2. Abre la modalidad de imagen a vídeo, carga la foto y selecciona una duración corta que puedas repetir con el mismo ajuste. Mantén el encuadre horizontal para comparar con la captura original. Desactiva audio si tu configuración ofrece esa elección y tu encargo es solo visual. Guarda la configuración antes de enviar. Identifica el primer vídeo con una letra y escribe cuánto costaría repetirlo. La segunda variante tendrá la misma entrada.",
        "Paso 3. Pide en la primera variante que la cámara permanezca fija mientras se mueve una sombra proyectada muy suave. Observa el primer y último fotograma y dos puntos intermedios. Marca qué pasa con el asa y cuándo varía el borde de la mesa. Si el clip rompe la forma del sujeto, apunta el instante en el que se observa y describe la alteración. Esta revisión se hace sobre la exportación o la vista previa a tamaño comparable, no sobre una miniatura.",
        "Paso 4. En la segunda variante cambia únicamente la instrucción sobre la cámara: solicita un acercamiento leve, manteniendo el resto. Usa la misma salida, duración y fuente cuando la interfaz lo permita. Revisa si el aparente acercamiento cambia la geometría o recorta el asa. Acepta una versión si conserva las tres referencias y el movimiento responde al encargo. Si las dos fallan en la misma zona, vuelve a la foto y mejora la iluminación o el margen antes de repetir.",
      ],
      prompt: "La taza de la foto conserva su forma y el asa queda a la derecha. Cámara fija, misma mesa y mismo encuadre. Solo una sombra suave se desplaza lentamente por detrás de la taza. La toma termina con la taza completamente visible.",
    },
    {
      id: "revision", heading: "Qué revisar al montar el clip con metraje real",
      paragraphs: [
        "En el montaje, observa cómo entra y sale el plano. Un clip puede servir si los primeros cuatro segundos resultan coherentes aunque el final se deforme. Marca el último fotograma que usarías y compara ese corte con la duración que necesita tu edición. Si necesitas cinco segundos limpios para una locución y solo hay cuatro, una transición breve puede resolver el montaje, pero no convierte la toma en una versión válida del encargo original.",
        "Para un plano de contexto, fija una tolerancia distinta de la que aplicarías a un producto. En un fondo abstracto puede bastar un movimiento estable. En una demostración de una máquina, una sombra extraña puede pasar, pero una palanca que cambia de sitio invalida la toma. Apunta las zonas que tienen que conservarse y escala las no conformidades a quien aprueba la pieza antes de exportarla.",
        "Conserva la foto original y el historial de ajustes si el vídeo se entrega a un cliente. Revisa que puedas usar la entrada y el resultado según contrato y condiciones de la cuenta. Cuando el plano represente un producto que aún no existe, ofrécelo como visualización. Un plano generado no acredita una característica física, una prueba industrial ni la presencia de alguien en un lugar.",
      ],
      links: [{ title: "Prepara el montaje final en CapCut", href: "/herramienta/capcut-ai" }],
    },
    {
      id: "alternativas", heading: "Cuándo elegir Kling AI y cuándo usar otra solución",
      paragraphs: [
        "Kling tiene sentido para tantear uno o varios movimientos partiendo de una foto que ya esté bien compuesta. Higgsfield es un candidato si tu decisión gira alrededor de preajustes de cámara y quieres comparar dos movimientos visuales con la misma referencia. Runway merece una prueba separada si el flujo del equipo ya pasa por sus herramientas. Usa el mismo material y fija una sola exigencia principal. Las versiones y los costes cambian, por lo que una comparación válida identifica qué configuración participó.",
        "Si ya tienes un vídeo que solo necesita corte, subtítulos o un cambio de formato, un editor convencional resuelve ese trabajo conservando la toma. En un proyecto mixto, genera únicamente las partes que no tienes rodadas y reserva la revisión más exigente para los clips que introducen información nueva. La ficha contrasta la guía oficial y propone la prueba anterior. AIAtlas no ha ejecutado generaciones en Kling para esta revisión.",
      ],
    },
    {
      id: "comercio", heading: "Cómo preparar una comparación para una pieza comercial",
      paragraphs: [
        "Escribe una ficha de plano antes del ensayo. Incluye duración mínima, formato, zona que debe quedar libre para el título, color que debe conservarse y momento del corte. Para una tienda que necesita una portada vertical y un anuncio horizontal, prueba los encuadres por separado. La versión vertical puede perder el asa de la taza al aplicar un recorte a la versión horizontal. Anota ese fallo como problema de composición y no como un error del modelo para evitar repetir una toma que ya era válida.",
        "Antes de aceptar una toma destinada a colocarse entre dos clips reales, exporta un montaje corto con las tres piezas y escucha el sonido del conjunto. Si el clip intermedio no requiere audio, comprueba que la pista del montaje no se interrumpa al entrar. Si lleva voz, decide si una discontinuidad de volumen impide publicar. Guarda el tramo exacto que encaja. Una buena hoja de costes registra los créditos de prueba, los segundos realmente utilizables y los cambios que quedan para una revisión humana.",
      ],
    },
  ],
  faq: [
    { question: "¿Puedo usar Kling AI gratis?", answer: "El proveedor documenta acceso gratuito limitado. Consulta el saldo y el cargo de tu configuración antes de generar y revisa las condiciones de uso de la cuenta." },
    { question: "¿Es mejor partir de texto o de una foto?", answer: "Parte de texto si estás decidiendo la escena. Usa una referencia visual si el encuadre, la forma del sujeto o la luz son el punto de partida de tu prueba." },
    { question: "¿Qué hago si el resultado tiene un salto?", answer: "Localiza el primer fotograma defectuoso. Recorta si el plano sirve antes de ese punto. Si empieza deformado, simplifica el movimiento y verifica una sola variación." },
  ],
};
