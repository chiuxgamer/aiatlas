import { guideImages } from "./guide-images";
import type { ToolGuide } from "./index";

export const capcutGuide: ToolGuide = {
  title: "CapCut AI: edición, subtítulos y exportación paso a paso",
  seoTitle: "CapCut AI: subtítulos automáticos, precios y exportación",
  description: "Aprende a editar en CapCut, corregir subtítulos automáticos y comprobar la exportación. Diferencias entre el acceso gratuito y los planes de pago.",
  checked: "2026-11-25",
  evidence: "protocol",
  image: guideImages.capcut,
  sources: [
    { title: "CapCut · Planes y precios de referencia en España", href: "https://www.capcut.com/es-es/pricing/" },
    { title: "CapCut · Reconocimiento y edición de subtítulos", href: "https://www.capcut.com/es-es/help/how-to-recognise-subtitles" },
    { title: "CapCut · Herramienta de subtítulos para vídeo", href: "https://www.capcut.com/es-es/tools/add-subtitles-to-video" },
  ],
  comparisons: [
    { title: "Genera un plano de apoyo con Kling AI", href: "/herramienta/kling" },
    { title: "Explora preajustes de cámara con Higgsfield", href: "/herramienta/higgsfield" },
    { title: "Guía para evaluar herramientas con acceso gratis", href: "/blog/mejores-ia-gratis" },
  ],
  content: [
    {
      id: "entrada", heading: "Qué es CapCut AI y qué parte de la edición resuelve",
      paragraphs: [
        "Si un subtítulo cambia «quince» por «cincuenta», el vídeo puede quedar visualmente impecable y publicar un dato erróneo. CapCut reúne un editor de vídeo con funciones asistidas, entre ellas el reconocimiento de voz para subtítulos. Su función más útil en ese caso es convertir la voz en un primer borrador con tiempos. La persona que edita sigue decidiendo qué debe decir el texto, cuánto permanece en pantalla y si puede leerse en el destino final.",
        "El flujo general consiste en importar material, ordenar y recortar en la línea de tiempo, añadir subtítulos o capas y exportar. La ayuda oficial distingue el procedimiento según web, escritorio y móvil. Tus controles pueden tener otro nombre según versión e idioma. Los subtítulos automáticos ayudan cuando trabajas con voz, mientras que los ajustes de encuadre o capas sirven para preparar variantes de una misma grabación. Conviene separar esas tareas antes de añadir efectos.",
        "Una edición para redes, un vídeo interno y un tutorial breve necesitan cosas distintas. En redes, deja espacio para los controles de la plataforma. En un vídeo interno, prioriza que se lean nombres, fechas y decisiones. En un tutorial, el texto no debería tapar el control que se está enseñando. Lleva esas restricciones al proyecto antes de elegir plantilla. Así puedes revisar la exportación con más precisión que si preguntaras si el vídeo resulta vistoso.",
      ],
    },
    {
      id: "planes", heading: "Qué puedes hacer gratis y cómo comprobar el precio",
      paragraphs: [
        "La página española publica un plan Gratis de 0 € para la edición básica. CapCut también presenta una herramienta web de subtítulos que se puede probar gratis. La disponibilidad de una función en un editor y la licencia de un recurso del proyecto son dos decisiones diferentes. Comprueba ambas al exportar. Las plantillas, fuentes, efectos o funciones de IA pueden mostrar una etiqueta o exigir un plan concreto, y las condiciones dependen de la superficie y de la cuenta.",
        "En la consulta del 25 de noviembre, la vista mensual publicó 23,99 € para Pro y 68 € para Ultra. La tabla oficial muestra precios de referencia en euros y remite al inicio de sesión para confirmar impuestos, ofertas e importe final. Antes de decidir entre un plan de pago y el acceso gratuito, abre una copia pequeña del proyecto con material propio. Usa solo una función avanzada y llega hasta la pantalla de exportación. Si el editor detiene el proceso, elimina el elemento marcado en la copia o revisa la modalidad que lo incluye. Esta prueba identifica el coste de tu flujo, incluso cuando la web lista muchas herramientas bajo un mismo plan.",
        "Apunta si ves una suscripción mensual o anual y si los créditos de IA son un cupo que se renueva. Una prueba temporal puede resolver un proyecto puntual, pero revisa la fecha de renovación antes de asumir que el precio de hoy es el del próximo mes. También cuenta el tiempo de edición. Una plantilla que acelera el primer montaje y luego obliga a volver a colocar cada subtítulo puede salir cara en horas aunque esté disponible gratis.",
      ],
      table: { headers: ["Situación", "Qué probar", "Cuándo decidir"], rows: [
        ["Editar material propio", "Recorte, orden, encuadre y exportación corta", "Cuando tengas un archivo reproducible fuera de CapCut"],
        ["Subtitular voz", "Reconocimiento, corrección y presentación final", "Cuando puedas leer el texto en el móvil destino"],
        ["Añadir recursos", "Etiqueta, licencia, destino y restricciones", "Antes de confirmar pago o publicar"],
      ] },
    },
    {
      id: "subtitulos", heading: "Tutorial para crear y verificar subtítulos en español",
      paragraphs: [
        "Paso 1. Graba con tu teléfono un vídeo de entre veinte y treinta segundos. Deja un segundo de silencio y lee el texto de la muestra a velocidad natural. Pronuncia las cifras completas y haz una pausa entre frases. Evita música y sonidos de terceros. Conserva el archivo original. Obtendrás una prueba que puedes repetir cambiando el volumen, la distancia al micrófono o la posición del subtítulo sin emplear información de otras personas.",
        "Paso 2. Importa la grabación en un proyecto. Recorta solo el silencio que te sobre y activa el reconocimiento automático desde la opción de subtítulos que corresponda a tu versión. Si aparece un selector de idioma, usa español. Espera a que aparezcan los segmentos. Reproduce el vídeo con el texto visible y compara el resultado con el guion. Marca las cifras, nombres y negaciones como elementos críticos. La puntuación y los saltos se pueden ajustar en una segunda lectura.",
        "Paso 3. Edita los segmentos. Divide los subtítulos cuando una frase quede demasiado larga o el corte caiga en mitad de una cifra. Mantén juntas expresiones como «quince minutos». Reproduce con el audio silenciado y léelo como lo haría alguien que acaba de llegar al vídeo. Si necesitas pausar para entender una instrucción, acorta el texto, dale más tiempo o reorganiza el plano. Comprueba contraste cuando cambia el fondo.",
        "Paso 4. Exporta una versión breve con el mismo aspecto que usarías al publicar. Abre el archivo fuera del editor y comprueba vídeo y sonido completos. Según la superficie, puede haber distintas opciones para conservar o compartir los subtítulos. Si tu destino necesita una pista separada, confirma que tu configuración permite obtenerla. Cuando el texto se integra en la imagen, puede leerse aunque el reproductor no admita pistas, pero dependerás del vídeo para corregirlo.",
      ],
      prompt: "La reunión empieza el martes a las nueve. Reserva quince minutos para repasar el informe. No envíes la versión anterior. Cuando termine la revisión, escribe a Ada para confirmar el archivo.",
    },
    {
      id: "control", heading: "Lista de revisión para móvil y ejemplos de uso",
      paragraphs: [
        "Haz una revisión final en vertical si el vídeo se verá así. Pon el clip cerca de una pantalla real: un subtítulo centrado puede tapar una pieza de interfaz, y uno muy abajo puede quedar debajo de reacciones o descripciones. Mueve el texto a una zona libre tras ver un tramo con varios fondos. Evita confiar solo en guías superpuestas si el destino añade barras distintas según el dispositivo.",
        "En un vídeo de evento, comprueba los nombres y lugares contra el programa original. En una demostración de producto, conserva unidades y orden de pasos. Para una entrevista, separa las intervenciones de manera que quede claro quién habla. Si hay una parte inaudible, deja una marca de revisión en el proyecto antes de publicar. Recortar una frase que contiene una condición puede alterar el sentido aunque el texto restante esté bien transcrito.",
        "Puedes medir el trabajo con una tabla simple. Anota duración, número de segmentos, errores críticos y tiempo de corrección. Si el vídeo de práctica tiene ocho segmentos y arreglar dos cifras ocupa un minuto, repite con una toma más ruidosa. La diferencia indica si debes dedicar tiempo a grabar mejor la voz. Guarda el recuento junto a la plataforma y la versión del editor. AIAtlas propone este protocolo a partir de la documentación, con ejecución del reconocimiento pendiente.",
      ],
    },
    {
      id: "alternativas", heading: "Cuándo usar CapCut y cuándo separar herramientas",
      paragraphs: [
        "CapCut es una opción si quieres montar un clip corto y corregir los subtítulos en el mismo proyecto. Un editor con control local puede ajustarse mejor cuando importa manejar material restringido o guardar pistas independientes para varios destinos. Si el metraje ya está cerrado, prueba un flujo dedicado a subtítulos con un único archivo. Si aún estás montando, verifica cómo se desplaza el texto cuando recortas una toma. Ese comportamiento determina cuánto tendrás que corregir.",
        "Kling y otros generadores sirven para proponer planos que aún no tienes. CapCut trabaja sobre el material que colocas en una línea de tiempo y añade sus propias funciones asistidas. Para decidir cuál necesitas, identifica si falta un plano o si falta editar lo que ya grabaste. Empieza con un proyecto pequeño, exporta una copia en el formato real y toma la decisión de pago cuando conozcas el primer bloqueo de tu proceso.",
      ],
    },
    {
      id: "formatos", heading: "Qué comprobar al entregar subtítulos en varios formatos",
      paragraphs: [
        "Cuando un encargo pide una copia subtitulada para redes y otra para un reproductor que admite una pista independiente, prepara primero un archivo maestro corto y conserva el texto revisado. En la copia con subtítulos incrustados comprobarás posición, contraste y duración. En la copia con pista separada, si tu superficie deja exportarla, revisa que los tiempos se correspondan con el mismo corte de vídeo. Un subtítulo que llega tarde después de suprimir una pausa puede estar bien escrito y seguir siendo inutilizable.",
        "Para simular una corrección después de exportar, sustituye «martes» por «jueves» en el guion de práctica y cuenta cuántos archivos tendrías que actualizar. Si el día también aparece escrito dentro de un rótulo, la revisión debe cubrir ambas capas. Haz que el nombre del archivo identifique la versión y el destino, como ensayo-vertical-v2. Antes de publicar, abre la copia que enviarías y confirma que contiene la revisión. En un equipo, esta comprobación reduce la posibilidad de sustituir un archivo correcto por un borrador.",
      ],
    },
  ],
  faq: [
    { question: "¿CapCut AI es gratis?", answer: "Hay un plan gratuito y herramientas web que se pueden probar sin pago. Revisa la disponibilidad concreta, los recursos usados y el resultado de exportación en tu cuenta." },
    { question: "¿Puedo corregir un subtítulo generado?", answer: "Sí. La ayuda documenta la edición manual. Revisa palabras y sincronización tras ajustar los cortes." },
    { question: "¿Qué debo revisar si el vídeo va a redes?", answer: "Prueba un archivo exportado, con el aspecto real y en un móvil. Comprueba que los controles del destino no tapen los subtítulos." },
  ],
};
