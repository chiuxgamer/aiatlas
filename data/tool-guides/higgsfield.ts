import { guideImages } from "./guide-images";
import type { ToolGuide } from "./index";

export const higgsfieldGuide: ToolGuide = {
  title: "Higgsfield AI: movimientos de cámara y coste por toma",
  seoTitle: "Higgsfield AI: precios y tutorial de cámara para vídeo",
  description: "Distingue los planes de Higgsfield AI y compara dos movimientos de cámara sobre la misma foto con una hoja de revisión por fotograma.",
  checked: "2026-11-25",
  evidence: "protocol",
  image: guideImages.higgsfield,
  sources: [
    { title: "Higgsfield · Planes y precios", href: "https://higgsfield.ai/pricing" },
    { title: "Higgsfield · Tarifas de referencia y créditos", href: "https://higgsfield.ai/blog/higgsfield-pricing-explained" },
    { title: "Higgsfield · Qué incluye el plan gratuito", href: "https://higgsfield.ai/creator-hub/help-center/plans/what-does-the-free-plan-include" },
    { title: "Higgsfield · Controles de cámara", href: "https://higgsfield.ai/camera-controls" },
  ],
  comparisons: [
    { title: "Prueba continuidad de imagen a vídeo con Kling", href: "/herramienta/kling" },
    { title: "Monta un plano de apoyo en CapCut", href: "/herramienta/capcut-ai" },
    { title: "Consulta la ficha de Runway", href: "/herramienta/runway" },
  ],
  content: [
    {
      id: "movimiento", heading: "Qué es Higgsfield y por qué importa elegir el movimiento",
      paragraphs: [
        "En un plano de entrada a una habitación, un acercamiento lleva la atención hacia el objeto del centro. Un desplazamiento lateral puede revelar algo que estaba fuera de campo. Si el vídeo cambia el objeto en mitad del movimiento, ninguno de los dos planos cumple su cometido. Higgsfield AI reúne herramientas generativas de imagen y vídeo, entre ellas controles de cámara que el proveedor ofrece para producir movimientos reconocibles a partir de una referencia.",
        "En esta guía el interés está en el movimiento de cámara. Los preajustes sirven para pedir una dirección o efecto visual, y la disponibilidad depende del modelo y la modalidad elegidos. Seleccionar un movimiento indica cómo debería cambiar la visión de la escena. Como el material se genera, los objetos y la perspectiva pueden variar. Por eso es importante fijar qué debe seguir visible, qué puede quedar fuera de campo y cuándo tiene que llegar el cambio.",
        "Un creador puede usarlo para ensayar un plano de apoyo, una entrada de producto o una transición estilizada. En un rodaje, la misma prueba puede servir para explicar a otra persona qué movimiento se busca. Para una demostración técnica, exige continuidad geométrica y conserva el control de la escala. Si tienes metraje y solo necesitas un acercamiento simple, un recorte animado en un editor puede evitar cambios en la escena.",
      ],
    },
    {
      id: "acceso", heading: "Cuánto cuesta Higgsfield y qué permite el plan gratuito",
      paragraphs: [
        "Según la ayuda de Higgsfield, las cuentas empiezan en Free, con acceso a una selección de modelos y una generación a la vez. Ese nivel carece de asignación diaria o mensual de créditos. Generar requiere créditos o generaciones disponibles en la cuenta, y las exportaciones pueden llevar marca. La presencia de un modelo en un plan y la posibilidad de iniciar una tarea con el saldo actual son dos comprobaciones distintas.",
        "La guía oficial de tarifas publica 19 USD al mes para Starter, 59 USD al mes para Plus y Ultra desde 129 USD al mes. Es una referencia en dólares. Consulta la compra para conocer importe en tu moneda, impuestos, periodo y renovación. Algunos controles dependen del modelo o del plan. Antes de contratar, localiza el ajuste que necesitas y verifica las condiciones de uso del resultado. El proveedor distingue el acceso Free de las condiciones comerciales de niveles de pago.",
        "Para presupuestar una toma, apunta el coste de una generación con el modelo y la resolución ya elegidos. Incluye variaciones y margen. En un ejemplo ficticio, si cada intento consume 18 créditos y necesitas cuatro pruebas, el presupuesto es de 72. Si solo apruebas una toma, esos cuatro intentos siguen formando parte del coste. Repite el cálculo cuando suba la resolución o cambies el modelo. Los créditos y el tiempo de espera son costes distintos.",
      ],
      creditExample: [270, 18, 4],
      table: { headers: ["Plan individual", "Referencia publicada", "Créditos mensuales"], rows: [
        ["Free", "0 USD", "Sin asignación mensual"],
        ["Starter", "19 USD al mes", "270"],
        ["Plus", "59 USD al mes", "1.200"],
        ["Ultra", "Desde 129 USD al mes", "3.000, 6.000 o 9.000 según nivel"],
      ] },
    },
    {
      id: "ensayo", heading: "Tutorial: compara dos movimientos sobre la misma escena",
      paragraphs: [
        "Paso 1. Coloca dos objetos sin marca en una mesa. Sitúa una caja en el centro, cerca del móvil, y una segunda detrás a la izquierda. Pon un papel vertical al fondo para que puedas distinguir tres planos. Toma una foto horizontal con ambas cajas completas. El ensayo mide si se entiende la separación entre objetos cuando la cámara se acerca o se desplaza. El material puede prepararse en pocos minutos sin imágenes de otras personas.",
        "Paso 2. Elige una modalidad que acepte la foto y consulta qué controles están disponibles. Selecciona un acercamiento sencillo si tu cuenta lo ofrece. Fija duración, formato y resolución. Escribe que ambas cajas permanecen inmóviles y que debe verse el borde de la delantera al terminar. Conserva la foto, la instrucción y la referencia del preajuste. Apunta el coste que muestra la pantalla antes de hacer el intento.",
        "Paso 3. Si tienes acceso y saldo, pide una segunda variante con un movimiento lateral pequeño. Usa la misma imagen y conserva los otros ajustes. Comprueba que la caja trasera cambia de posición relativa con respecto a la delantera y que no aparece una tercera caja. Si el modelo de tu cuenta no ofrece ambas opciones, compara solo los controles accesibles y registra esa diferencia. El experimento aporta una base para investigar, sin atribuir a AIAtlas resultados de generación.",
        "Paso 4. Reproduce los clips sin sonido y detén cada uno el inicio, la mitad y el final. Busca cambios de tamaño bruscos, objetos duplicados y bordes que aparecen o se borran. Marca el fotograma desde el que el defecto se hace visible. Si la toma será parte de una secuencia, coloca antes y después los planos vecinos y comprueba que ambos cortes se entiendan. Guarda el tramo útil y la decisión de aceptar, recortar o repetir.",
      ],
      prompt: "Las dos cajas de la foto permanecen inmóviles sobre la mesa. Conserva sus formas y la luz. Ejecuta un movimiento suave y breve con el control elegido. Mantén visible el borde exterior de la caja delantera hasta el final. No incorpores nuevos objetos.",
    },
    {
      id: "revision", heading: "Cómo usar la hoja de revisión en una pieza real",
      paragraphs: [
        "Para cada toma crea una fila con foto de partida, modelo, preajuste, defecto, momento del defecto y tramo aprovechable. Anota también el objetivo narrativo. Si un clip debía revelar la caja del fondo pero la deja oculta, el fallo existe aunque la imagen parezca limpia. Una prueba útil refleja si el movimiento comunica lo que querías. En el ejemplo, puedes añadir una línea de referencia en el editor para comparar en qué momento cruza el borde de la segunda caja.",
        "El tipo de entrega cambia el criterio de aceptación. Un adelanto publicitario puede necesitar un producto idéntico al de catálogo y un movimiento ajustado al ritmo de la voz. Una animática puede tolerar una textura alterada si transmite la relación espacial. Examina primero escenas cortas. Cuando una variación funciona, tendrás una muestra de referencia para revisar tomas parecidas y explicar qué tolerancia se aceptó. Conserva el original antes de integrar el vídeo en un montaje.",
        "Antes de compartir, verifica derechos de la foto, de las personas que aparezcan y del uso previsto en la cuenta. Separa la aprobación creativa de la aprobación de la representación. La generación puede servir para ensayar una idea, pero presentar una escena ficticia como prueba de cómo se filmó o de cómo funciona un objeto vulnera esa distinción. El tutorial de la caja está documentado como práctica propuesta y no requiere material identificable.",
      ],
    },
    {
      id: "comparacion", heading: "Higgsfield, Kling o edición de un plano rodado",
      paragraphs: [
        "Higgsfield encaja si el elemento diferencial es un movimiento con preajuste y quieres ver varias propuestas. Kling es otra vía de imagen a vídeo, con una prueba de continuidad centrada en la identidad del sujeto. CapCut u otro editor puede bastar cuando necesitas mover el encuadre en una toma ya registrada. Elige un candidato según lo que falte en el proyecto. Para comparar dos generadores, usa la misma foto y registra puntos de control visibles.",
        "Si los clips fallan siempre al cambiar la perspectiva, reduce la distancia o prepara una foto con más margen y menos oclusiones. Si aun así una forma importante se deforma, considera rodar ese plano. El coste de insistir incluye regeneraciones, tiempo de revisión y riesgo de que un defecto escape al montaje. Toma la decisión con el tramo que realmente usarías y la versión que puede reproducirse fuera del editor.",
      ],
    },
    {
      id: "montaje", heading: "Cómo cuantificar el tramo útil de un movimiento",
      paragraphs: [
        "Marca el minuto y el segundo de entrada y salida en la línea de tiempo del editor. Si el movimiento queda limpio durante tres segundos de una toma de cinco, prepara una segunda versión del montaje con el corte de tres. Mira las dos piezas lado a lado. El recorte puede resolver una deformación tardía, pero también puede dejar sin tiempo la transición o la locución. Anota la razón de aceptación en una línea que pueda usar otra persona al revisar el vídeo.",
        "Para entender si falla la cámara o la escena, registra por separado el borde de la caja delantera y el fondo. Una deriva de todo el cuadro puede corresponder al movimiento buscado. Una deformación que afecta solo a una de las cajas delata otra clase de cambio. Si repites el ensayo, sustituye primero el movimiento y deja intacta la foto. Si los defectos se concentran donde se superponen los objetos, prepara una nueva referencia con más separación y etiqueta esa prueba como una escena distinta.",
      ],
    },
  ],
  faq: [
    { question: "¿Puedo probar todos los movimientos en Free?", answer: "La ayuda indica que Free abre solo parte de los modelos y funciones. Revisa qué ajustes muestra tu cuenta y si puedes ejecutarlos con el saldo disponible." },
    { question: "¿Se elimina una marca de agua que ya está en mi archivo al contratar?", answer: "Higgsfield indica que los archivos anteriores conservan la marca y que el plan de pago se aplica a nuevas generaciones." },
    { question: "¿Cómo sé si un acercamiento es útil?", answer: "Define qué objeto debe conservarse, dónde termina el encuadre y si hay un tramo limpio suficiente para el montaje. Compruébalo en el archivo final." },
  ],
};
