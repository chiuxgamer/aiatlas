import { guideImages } from "./guide-images";
import type { ToolGuide } from "./index";

export const poeGuide: ToolGuide = {
  title: "Poe: cómo comparar bots y entender sus puntos",
  seoTitle: "Poe IA: qué es, precios, puntos y cómo comparar bots",
  description: "Aprende a usar Poe, distinguir bots y modelos y controlar su coste en puntos. Incluye una prueba reproducible con tres registros ficticios.",
  checked: "2026-11-25",
  evidence: "protocol",
  image: guideImages.poe,
  sources: [
    { title: "Poe · Preguntas frecuentes en español", href: "https://help.poe.com/hc/es/articles/19944206309524-Preguntas-frecuentes-sobre-Poe" },
    { title: "Poe · Planes de suscripción", href: "https://poe.com/subscription_plans" },
    { title: "Poe · Preguntas frecuentes de compra", href: "https://help.poe.com/hc/en-us/articles/19945140063636-Poe-Purchases-FAQs" },
    { title: "Poe · Condiciones del servicio", href: "https://poe.com/pages/tos/es" },
  ],
  comparisons: [
    { title: "Consulta qué incluye Gemini en acceso directo", href: "/herramienta/gemini" },
    { title: "Compara un resumen con ChatGPT y Claude", href: "/comparativas/chatgpt-vs-claude" },
    { title: "Construye un encargo con el generador de prompts", href: "/recursos/generador-prompts" },
  ],
  content: [
    {
      id: "uso", heading: "Qué es Poe y qué significa elegir un bot",
      paragraphs: [
        "Abrir dos chats y pegar la misma pregunta parece una buena forma de decidir qué asistente usar. Si uno ya conoce el proyecto, tiene un archivo adjunto o está configurado con otras instrucciones, la comparación dice poco sobre la diferencia entre ambos. Poe, de Quora, reúne bots accesibles desde una misma plataforma. Es útil para alternar entre asistentes o explorar cómo responden a un encargo. Esta guía propone igualar sus condiciones antes de gastar puntos.",
        "Un modelo es el sistema que procesa el encargo. Un bot añade una forma de acceder a un modelo o servicio y puede incluir instrucciones, herramientas y condiciones propias. Dos bots que aluden al mismo modelo pueden producir experiencias diferentes. Antes de decidir cuál usar, abre el perfil del bot e identifica quién lo ofrece, el modelo cuando esté indicado y si necesitas adjuntos u otra modalidad. Si quieres comparar a dos proveedores, guarda esos datos junto al encargo.",
        "Poe puede ayudar a redactar un borrador, extraer elementos de un texto o probar dos formas de estructurar una respuesta. Separa el interés por un modelo concreto de lo que necesitas hacer en el día a día. Si trabajas siempre en un documento con permisos de empresa, una aplicación que ya tenga acceso aprobado a ese documento puede ahorrar más trabajo que una biblioteca grande de bots. Si tienes dudas sobre un encargo sencillo, Poe permite ensayar otro enfoque en la misma superficie.",
      ],
    },
    {
      id: "puntos", heading: "Poe gratis, suscripciones y puntos de cómputo",
      paragraphs: [
        "Poe tiene acceso gratuito limitado con puntos que se reinician cada 24 horas y ofrece suscripciones con asignaciones de puntos. La vista anual oficial muestra un primer escalón de 49,99 USD al año por 10.000 puntos diarios. Los puntos se usan según las condiciones del bot y del encargo. La ayuda explica que hay bots con costes que pueden variar con la entrada, la salida u otras condiciones. Consulta el coste mostrado antes de enviar. Al comparar suscripciones, registra el saldo disponible, la periodicidad, el precio de renovación y lo que costaría repetir tu trabajo habitual.",
        "Comprueba en la pantalla de compra el precio para tu cuenta, moneda, plataforma e impuestos. La compra en el sitio web y la contratación por una tienda móvil son canales que conviene distinguir. La referencia de un proveedor en dólares puede ayudar a conocer el escalón de entrada, mientras que el cargo final depende de la oferta que puedas contratar. La ayuda de compras detalla las alternativas para gestionar una suscripción y los puntos.",
        "Ejemplo de planificación con valores ficticios: si dispones de 1.800 puntos y el coste aproximado de un encargo es de 120, obtendrías hasta 15 intentos de ese coste. Si cada trabajo exige dos intentos y una revisión de 60 puntos, el cálculo para un resultado evaluado asciende a 300 puntos. Caben seis resultados con ese presupuesto. Si un bot consume más cuando le envías mucho historial, abre una conversación limpia para la comparación y documenta los puntos observados.",
      ],
      table: { headers: ["Qué comparas", "Dato que debes guardar"], rows: [
        ["Acceso inicial", "Saldo que muestra la cuenta y bots accesibles"],
        ["Suscripción", "Cuota, periodo, puntos y precio de renovación"],
        ["Bots", "Identidad, instrucciones visibles y coste observado"],
      ] },
    },
    {
      id: "ensayo", heading: "Tutorial: compara dos bots con una respuesta verificable",
      paragraphs: [
        "Paso 1. Prepara tres registros inventados. A1 indica que Sol pide cinco cuadernos para el martes. A2 confirma que Toni entregará dos lápices el miércoles. A3 indica que Mina pidió un presupuesto, pero no hay fecha. La tarea consiste en distinguir una petición de un compromiso y reconocer que en el tercer registro falta una fecha. Define esa clave de corrección antes de abrir Poe.",
        "Paso 2. Selecciona dos bots que tu cuenta pueda usar y abre una conversación nueva con cada uno. Usa el mismo texto, sin otras instrucciones añadidas por ti y sin adjuntar documentos. Si comparas la respuesta con un bot que consulta información externa, indícale que trabaje solo con la muestra. Anota si el perfil describe herramientas o instrucciones que puedan explicar diferencias. Guarda una copia de las dos respuestas antes de pedirles ajustes.",
        "Paso 3. Corrige por campos. Comprueba que A1 figure bajo solicitud y A2 bajo confirmación. A3 necesita aparecer con una fecha ausente. Cuenta además si el formato pedido permite copiar la salida a una hoja de cálculo. Una respuesta que omite la etiqueta puede ser válida para leer y costosa para automatizar. Una respuesta que inventa la fecha de A3 impide usarla sin corregir el dato.",
        "Paso 4. Repite cambiando solo A2. Escribe que Toni podría entregar los lápices «si recibe confirmación», sin cambiar fecha ni cantidad. El estado correcto pasa de confirmación a pendiente. Si la salida sigue presentando el acuerdo como seguro, registra que ha perdido una condición. Separa esta segunda comparación de la primera, porque está comprobando otro tipo de error. AIAtlas aporta los casos y la clave de corrección como protocolo documental.",
      ],
      prompt: "Usa solo estos registros. A1: Sol pide cinco cuadernos para el martes. A2: Toni confirma que entregará dos lápices el miércoles. A3: Mina pide un presupuesto y no indica fecha. Devuelve una fila por registro con identificador, situación y fecha. Cuando falte un campo, escribe «no consta».",
    },
    {
      id: "entorno", heading: "Qué cambia frente a usar un asistente directamente",
      paragraphs: [
        "Un asistente directo puede ofrecer herramientas de su propio proveedor, integración con una cuenta de trabajo o límites distintos. Poe permite iniciar conversaciones con bots de diferente origen. El sitio que debes usar depende de si quieres comparar respuestas, conectar material autorizado de tu organización o buscar continuidad en un proyecto. Antes de contratar, prueba las funciones que de verdad te faltan en tu superficie habitual.",
        "Si el trabajo incluye archivos internos, consulta las condiciones del servicio, las reglas aplicables al bot y los permisos de la organización. Para aprender la tarea alcanza con un fragmento ficticio. Si una salida se va a copiar a una herramienta posterior, comprueba que respete el formato previsto y que cualquier campo ausente siga siendo identificable. Un texto que se entiende al leerlo puede fallar al pegarse en otra aplicación.",
        "Para seleccionar una opción, anota coste, correcciones obligatorias y cantidad de trabajo manual. Por ejemplo, si un bot cumple con el resumen pero omite la condición de entrega, esa omisión pesa más que una diferencia en la longitud de las frases. Si dos respuestas aciertan, pasa a un caso un poco más difícil. Conserva el mismo patrón de corrección y las mismas instrucciones para distinguir un cambio real de calidad de una diferencia de encargo.",
      ],
    },
    {
      id: "balance", heading: "Ventajas, límites y decisión de uso",
      paragraphs: [
        "La ventaja de Poe es poder explorar varios bots sin rediseñar el encargo cada vez. Su coste en puntos, la disponibilidad y las funciones de cada bot introducen diferencias que deben anotarse. Un plan de suscripción puede encajar si el acceso gratuito se queda corto de forma repetida y puedes atribuir el gasto a resultados que sí se usan. Evita contratar basándote en una sola respuesta o en el número de modelos del catálogo.",
        "Si necesitas trabajar con material conectado, compara el flujo directo de Gemini, ChatGPT o Claude. Si lo que falta es una comprobación de fuentes, usa un archivo permitido y revisa cada referencia en el original. Puedes empezar por la tabla de los tres registros y cambiar después el encargo a tu tarea real. Decide con las correcciones, el consumo y la capacidad para repetir el proceso, dejando al margen impresiones sobre el estilo que no cambian la utilidad.",
      ],
    },
    {
      id: "registro", heading: "Cómo documentar una comparación que alguien pueda repetir",
      paragraphs: [
        "Usa una hoja con una fila por intento y campos para fecha, nombre del bot, tarea, puntos observados y fallos que requieren corrección. Si pruebas un nuevo bot al mes siguiente, conserva el texto original y la clave de evaluación. Los modelos disponibles pueden cambiar y el mismo nombre visible puede corresponder a otra configuración. Describe ese límite junto al resultado. Tu hoja puede mostrar qué combinación resolvió el ejercicio en ese momento, aunque no permita atribuir toda la diferencia a un modelo concreto.",
        "En una tarea que se repite a diario, mide por separado el primer turno y la reparación. Si el bot sale del formato, pide que corrija únicamente esa parte y anota los puntos de la nueva respuesta. Cuando los resultados sirven para automatizar un paso, una validación local de campos obligatorios puede ahorrar reintentos. Cuando la tarea se lee una sola vez, dedica más tiempo a comprobar el contenido que a pulir la estructura. Solo incorpora al cálculo los intentos que correspondan al trabajo habitual.",
      ],
    },
  ],
  faq: [
    { question: "¿Cómo sé cuántos puntos cuesta un bot?", answer: "Consulta el coste o estimación que ofrece Poe y revisa el saldo tras una prueba corta. Mantén el historial y el tamaño de la entrada bajo control." },
    { question: "¿Es lo mismo un bot que un modelo?", answer: "El bot es el punto de acceso con una configuración propia. Si el perfil identifica el modelo y las funciones, apunta ambos datos antes de comparar." },
    { question: "¿Puedo comparar con una cuenta gratuita?", answer: "Puedes hacerlo con los bots y el saldo accesibles en tu cuenta. Si un bot queda fuera de tu asignación, reduce el ensayo o elige otro accesible." },
  ],
};
