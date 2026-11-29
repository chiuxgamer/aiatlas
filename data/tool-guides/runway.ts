import type { ToolGuide } from "./index";

export const runwayGuide: ToolGuide = {
  title: "Runway: créditos, vídeo de prueba y coste por segundo útil",
  seoTitle: "Runway IA: precios, créditos y cómo probar un plano",
  description: "Consulta el acceso gratuito de Runway y prepara un plano de prueba con una foto real. Calcula créditos y revisa el recorte antes de gastar.",
  checked: "2026-11-26",
  evidence: "protocol",
  image: {
    src: "/editorial/runway-nov26.webp", width: 1280, height: 720,
    alt: "Cámara con monitor y micrófono en un puesto de grabación",
    source: { title: "Detail .co / Unsplash", href: "https://unsplash.com/photos/camera-monitor-and-microphone-setup-for-recording-JrhuWchYQOQ" },
  },
  sources: [
    { title: "Runway · Precios y créditos por modelo", href: "https://runway.com/pricing" },
    { title: "Runway · Condiciones del plan gratuito", href: "https://help.runwayml.com/hc/en-us/articles/50404627334547-Free-plan-details" },
    { title: "Runway · Cómo funcionan los créditos", href: "https://help.runwayml.com/hc/en-us/articles/15124877443219-How-do-credits-work" },
  ],
  comparisons: [
    { title: "Compara el mismo plano con Kling AI", href: "/herramienta/kling" },
    { title: "Revisa los controles de cámara de Higgsfield", href: "/herramienta/higgsfield" },
    { title: "Edita la versión final y revisa subtítulos en CapCut", href: "/herramienta/capcut-ai" },
  ],
  content: [
    {
      id: "decidir", heading: "Qué es Runway y qué conviene preparar antes de generar",
      paragraphs: [
        "En un anuncio corto se puede generar una toma convincente y descubrir después que el encuadre tapa el espacio para el precio. Es un error de producción, no una razón para comprar más créditos. Runway ofrece herramientas creativas de generación y edición de imagen y vídeo. Su catálogo incluye varios modelos con tarifas diferentes. Antes de pedir movimiento, define qué parte de la toma debe funcionar en el montaje.",
        "Para un plano de producto, registra qué elementos tienen que conservar su forma. Para una toma de transición, apunta lo que quieres revelar y en qué dirección. Si la referencia parte de una foto, conserva el original y prepara una copia en el formato que necesitará el vídeo. Un encuadre horizontal y uno vertical pueden exigir referencias distintas. En algunas modalidades hay controles específicos por modelo, así que consulta los ajustes que muestra tu cuenta.",
        "El servicio puede servir para previsualizar una idea, fabricar un plano de apoyo claramente identificado o probar una transición creativa. Un plano que va a documentar un proceso real exige material que acredite lo sucedido. Para un clip ya rodado que solo necesita reenmarcarse, un editor tradicional puede resolver la tarea sin regenerar la imagen. Decide según qué material tienes y qué falta en la secuencia.",
      ],
    },
    {
      id: "credito", heading: "Runway gratis y tarifas de referencia",
      paragraphs: [
        "Runway documenta 125 créditos en Free como asignación única sin renovación. El cupo no caduca según la ayuda, pero cuando lo agotas no vuelve a cargarse. El catálogo accesible puede cambiar y los vídeos generados en Free llevan marca de Runway. Antes de empezar, comprueba si tu cuenta tiene el modelo y los ajustes que vas a evaluar. Un precio publicado para un modelo en Standard no significa que puedas ejecutarlo en Free.",
        "En su página de planes, Standard figura a 12 USD por usuario y mes con facturación anual y 625 créditos mensuales. La misma tabla compara los costes por operación. Por ejemplo, el tarifario de referencia muestra 60 créditos por cinco segundos de Gen-4.5. Confirma precio total, impuestos y periodicidad de tu cuenta antes de contratar. Consulta la tarifa vigente en la pantalla de generación cuando cambies modelo o resolución.",
        "Tres intentos de 60 créditos suman 180. Si de las tres tomas conservas cuatro segundos utilizables en total, estás presupuestando 45 créditos por segundo aceptado. Es un cálculo ilustrativo. No presupone disponibilidad gratuita ni que el modelo entregue cuatro segundos sin fallos. Anota cuánto tardó la revisión y el coste de las tomas descartadas. Las cuotas de otras plataformas usan sus propias unidades y no se pueden comparar como si un crédito valiera lo mismo.",
      ],
      creditExample: [125, 60, 3],
      table: { headers: ["Dato", "Qué significa"], rows: [
        ["125 créditos Free", "Asignación única y modelos limitados"],
        ["60 créditos por 5 s", "Ejemplo publicado de Gen-4.5. Consulta si tu plan lo incluye"],
        ["12 USD por usuario y mes", "Referencia de Standard con facturación anual"],
      ] },
    },
    {
      id: "tutorial", heading: "Prueba reproducible con espacio reservado para texto",
      paragraphs: [
        "Fotografía un objeto sin marca, como un vaso sobre una mesa. Colócalo a la izquierda y deja la derecha vacía para un rótulo. Haz dos copias: una horizontal y otra vertical. Abre ambas en el editor donde montarías el resultado y coloca un rótulo de prueba. Comprueba que el rectángulo del texto no cruza el objeto en ningún formato. Guarda las dos versiones antes de abrir Runway.",
        "Si tu cuenta permite pasar de imagen a vídeo, carga solo la copia del formato que estés evaluando. Elige duración corta y comprueba el saldo y el cargo antes de generar. Describe un movimiento sencillo y la zona que debe quedar libre. Si el modelo se bloquea en tu plan, detén la prueba y conserva la preparación. La posibilidad de abrir el programa no acredita que tengas acceso a una operación concreta.",
        "En la revisión, mira el primer fotograma, la mitad y el último. Comprueba que el vaso no cambia de forma, que el movimiento coincide con el encargo y que puedes leer el rótulo con el fondo de cada momento. Lleva la toma al editor y mide el segmento usable. Una deformación breve puede eliminarse con un corte, siempre que queden los segundos que necesita tu secuencia. Guarda la razón por la que aceptaste o rechazaste el plano.",
        "Para comparar, conserva el mismo archivo y cambia solo la instrucción de movimiento. Empieza con una cámara fija y una sombra que se desplaza. En una segunda versión solicita un acercamiento suave, sin desplazar el objeto hacia la zona del texto. Si necesitas trabajar con el formato vertical, vuelve a la referencia vertical y registra el cambio de entrada. Mantenerlo identificado evita confundir el efecto del encuadre con el efecto del modelo.",
      ],
      prompt: "Usa la foto como encuadre de partida. Mantén la forma del vaso y deja libre el tercio derecho durante todo el plano. La cámara queda fija. Solo se desplaza lentamente la sombra sobre la mesa. No añadas letras ni objetos.",
    },
    {
      id: "control", heading: "Qué validar localmente antes de consumir créditos",
      paragraphs: [
        "Para comprobar el encuadre, coloca una guía central de 9:16 sobre la fotografía horizontal. Si vas a exportar a 720 píxeles de alto, una copia estrictamente vertical puede usar 405 píxeles de ancho. Sobre una referencia de 1.280 × 720 quedan 875 píxeles fuera del recorte. Un objeto lateral puede desaparecer aunque la foto horizontal siga intacta. AIAtlas comprobó este paso el 26 de noviembre con FFmpeg: recortó la fotografía de portada a 405 × 720 sin modificar su altura. Es una prueba de encuadre local, previa a abrir el generador. Mira el área de texto y el objeto antes de decidir desde qué imagen generar.",
        "Si no puedes cambiar el destino, ajusta la referencia mediante un encuadre nuevo y vuelve a poner el rótulo. Para preservar la foto completa en un formato vertical, prueba una composición con márgenes y verifica que el resultado siga legible. Haz esta prueba con el tamaño final del teléfono. En un clip de cinco segundos, también puedes simular el movimiento de encuadre con un recorte animado del original. Si la maqueta ya resuelve el objetivo, evita un intento innecesario.",
        "Guarda los parámetros junto a cada archivo y conserva una captura cuando un objeto quede fuera. Anota el tamaño final y el motivo de descarte. Antes de adoptar el flujo para un cliente, repite con un elemento que no se pueda deformar y marca los defectos con un tiempo. Cuando solo se cuenta el número de vídeos, una toma aprovechable y una que no sirve quedan mezcladas en el mismo recuento.",
      ],
    },
    {
      id: "eleccion", heading: "Cuándo elegir Runway y cómo contrastar una alternativa",
      paragraphs: [
        "Runway puede encajar si quieres probar distintos modelos dentro del mismo flujo. Kling tiene una ficha de continuidad de la referencia e Higgsfield otra de controles de cámara. Para compararlos, usa el mismo objetivo, los mismos segundos previstos y criterios aplicados al archivo final. Anota costes en la unidad de cada servicio y calcula el precio efectivo en tu moneda cuando tengas datos de contratación.",
        "Si el objetivo es un plano que conserva geometría y color de forma estricta, contrasta un recorte de la foto original o una toma grabada. Si necesitas una pieza creativa, valora el tramo que pasa el control de forma, encuadre y legibilidad. La elección depende del uso y del margen para corregir. Este protocolo documenta un ensayo reproducible y un cálculo de créditos. AIAtlas no ejecutó generación de vídeo en Runway.",
      ],
    },
    {
      id: "registro", heading: "Una ficha de toma que puedas reutilizar",
      paragraphs: [
        "Escribe una fila por toma con nombre de la foto, relación de aspecto, objeto, espacio de texto, duración objetivo, cargo mostrado, segundos utilizables y motivo de aprobación. Añade un límite de reintentos. Si tres variantes fallan porque la cámara cruza la zona del texto, cambia primero la referencia o la instrucción. Volver a pedir la misma toma consume saldo sin resolver el requisito.",
        "Cuando el plano se entrega a otra persona, comparte el original autorizado y una exportación con el rótulo de prueba. Si esa persona necesita volver a encuadrar, comprobará qué espacio existe en lugar de deducirlo de la miniatura. Si el canal aplica controles sobre el vídeo, prueba en el reproductor final. Un plano puede pasar la revisión de imagen y seguir teniendo texto tapado en móvil.",
        "En un presupuesto cerrado, reserva créditos para repetir la toma más importante y anota cuándo aceptarías una alternativa grabada. Registra también el coste de editar y revisar por separado, porque incluso una generación válida necesita comprobarse en el montaje completo.",
      ],
    },
  ],
  faq: [
    { question: "¿Cómo se recargan los créditos gratuitos?", answer: "El proveedor indica que los 125 créditos se conceden una vez. No se renuevan de forma periódica." },
    { question: "¿Por qué aparece una solicitud de actualizar el plan?", answer: "Puede deberse a que el modelo o la función quedan fuera de tu plan o a que no tienes saldo suficiente." },
    { question: "¿Cómo comparo costes con otra plataforma?", answer: "Usa el mismo encargo y calcula cuánto cuesta un segundo que supera la revisión, contando las tomas descartadas y la edición pendiente." },
  ],
};
