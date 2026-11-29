import { newsroom, type EditorialPost } from "@/data/editorial";
import { editorialImages } from "@/data/editorial-images";

export const freeGuide: EditorialPost = {
  slug: "mejores-ia-gratis",
  title: "Qué IA gratis elegir y cómo comprobar los límites de cada plan",
  seoTitle: "Mejores IA gratis según tu tarea: guía de planes y límites",
  excerpt: "Elige un asistente gratuito para escribir, estudiar o programar. Usa un caso ficticio, revisa las condiciones y compara el trabajo que te queda por hacer.",
  author: newsroom.name,
  publishedAt: "2026-07-29",
  updatedAt: "2026-11-25",
  format: "guia",
  topics: ["gratis", "herramientas", "negocios"],
  image: editorialImages.gratis,
  sources: [
    { title: "OpenAI · Preguntas frecuentes sobre ChatGPT Free", href: "https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq" },
    { title: "Anthropic · Planes de Claude", href: "https://claude.com/pricing" },
    { title: "Google · Límites y disponibilidad de Gemini", href: "https://support.google.com/gemini/answer/16275805?hl=es" },
    { title: "GitHub · Planes de GitHub Copilot", href: "https://github.com/features/copilot/plans" },
  ],
  related: [
    { title: "Busca por categoría y acceso gratuito verificado", href: "/herramientas" },
    { title: "Calcula el coste de tokens para una aplicación", href: "/recursos/calculadora-coste-tokens" },
    { title: "Estudia con IA sin perder la referencia de tus apuntes", href: "/blog/mejor-ia-para-estudiar" },
  ],
  content: [
    {
      id: "tipo-de-acceso",
      heading: "Distingue un plan gratuito de una prueba o un saldo inicial",
      paragraphs: [
        "Busca el nombre del plan, la modalidad de acceso y la condición que pone fin al uso gratuito. Un plan con cupo renovable puede servir para una tarea semanal. Una prueba con fecha de vencimiento sirve para ensayar el flujo antes de decidir si pagas. Un saldo de bienvenida se consume con el uso. Los tres pueden permitir un primer intento a coste cero y dejarte en situaciones distintas la semana siguiente.",
        "Antes de crear una cuenta, abre la página oficial de precios y anota el país, la fecha y las funciones que necesitas. Comprueba si se pide un medio de pago, cuánto dura el acceso y cómo se renuevan los límites. Si la página describe solo el servicio de chat, busca por separado las condiciones de la API antes de planificar una integración.",
        "Localiza también el límite que puede interrumpirte. Para alguien que escribe informes, podría ser el número o tamaño de los archivos. Para quien desarrolla software, quizá sea el acceso desde un editor compatible. Anotar la limitación concreta sirve más que calificar toda la plataforma como gratuita o de pago.",
      ],
    },
    {
      id: "opciones",
      heading: "Cuatro puntos de partida según la tarea",
      paragraphs: [
        "Consulta primero qué entradas admite cada plan con tu cuenta. La documentación de ChatGPT Free describe límites separados para algunas herramientas. Anthropic publica una modalidad gratuita de Claude. Google mantiene una página de límites y disponibilidad de Gemini. GitHub muestra qué modalidades de Copilot tienen acceso gratuito y remite a sus condiciones. Confirma el detalle vigente cuando vayas a usarlo.",
        "La comparación siguiente te ayuda a elegir un primer ensayo. Cada fila propone algo que puedes hacer con un texto o proyecto ficticio. El objetivo es obtener un resultado que puedas comprobar sin dedicar la tarde a configurar cuatro plataformas.",
      ],
      table: {
        headers: ["Opción", "Ensayo inicial", "Qué confirmar en tu cuenta"],
        rows: [
          ["ChatGPT Free", "Redactar un correo a partir de un caso breve", "Límites de archivos si necesitas adjuntar documentos"],
          ["Claude Free", "Extraer decisiones de una nota corta y citar el texto", "Qué archivos y tamaño acepta la modalidad"],
          ["Gemini", "Crear preguntas a partir de un tema de estudio", "Disponibilidad de funciones en tu región y tipo de cuenta"],
          ["GitHub Copilot Free", "Pedir un caso de prueba para una función pequeña", "Compatibilidad con el editor y límites del plan"],
        ],
      },
      links: [{ title: "Compara ChatGPT y Claude con un documento de ejemplo", href: "/comparativas/chatgpt-vs-claude" }],
    },
    {
      id: "muestra",
      heading: "Prepara una muestra que puedas corregir tú mismo",
      paragraphs: [
        "Elige una tarea que se repita. Por ejemplo, responder correos de presupuesto que llegan con datos incompletos. Escribe un caso ficticio que contenga tres datos confirmados y dos que falten. Define también el entregable: un correo breve que recuerde los hechos, pida lo que falta y deje el precio pendiente.",
        "Para texto, una respuesta aceptable conserva nombres ficticios, fechas, unidades y condiciones. En programación, prepara un ejemplo que puedas ejecutar y una prueba que falle antes de la corrección. En estudio, numera el apartado del que sale cada respuesta. Estas referencias hacen visible cuándo el resultado parece correcto pero se apoya en una interpretación inventada.",
        "Si el flujo habitual incluye información de clientes o de un centro educativo, crea un material de muestra equivalente. Conserva la estructura, las restricciones y el nivel de dificultad. Puedes medir si una herramienta te ayuda sin trasladar detalles de un correo real a un servicio externo.",
      ],
      prompt: "Trabaja con este correo ficticio: necesitamos dos carteles en A3 para un taller el jueves, con texto en español. Devuelve un correo de hasta 120 palabras que confirme solo esos datos, pregunte por el material y la hora de entrega, y deje el importe pendiente. Añade después una lista de los datos que faltan y de las suposiciones que evitaste.",
    },
    {
      id: "evaluar",
      heading: "Mide el tiempo de revisión y el trabajo pendiente",
      paragraphs: [
        "Pon la misma instrucción en dos asistentes bajo condiciones comparables. Desactiva el contexto previo o abre conversaciones nuevas. Usa el mismo material, la misma fecha y un solo intento inicial. Si una función cambia la prueba, como acceso a archivos o navegación, apúntalo junto al resultado.",
        "Separa tres momentos. Anota cuánto tardaste en preparar el material, cuánto en obtener una respuesta utilizable y cuánto en corregirla o pasarla a otra aplicación. Para una prueba rápida puedes usar un reloj corriente. El dato que interesa es el tiempo completo con tus criterios, no una comparación aislada de la velocidad de generación.",
        "Marca cada corrección como menor o bloqueante. Cambiar un saludo puede ser menor. Confirmar un presupuesto inventado es bloqueante. Si la herramienta resuelve la redacción pero te obliga a verificar todas las cifras manualmente, la ventaja dependerá de qué parte solías hacer a mano y de cómo detectes un error antes de enviar el trabajo.",
      ],
    },
    {
      id: "limites",
      heading: "Prueba la condición más parecida a tu semana real",
      paragraphs: [
        "Una buena respuesta el primer día no resuelve el problema de capacidad. Repite con el tipo de archivo que sueles recibir, en el dispositivo que usas y cerca de la frecuencia normal de trabajo. Anota qué ocurre al llegar al límite: si el servicio te pide esperar, cambia de modalidad o permite seguir de otra forma.",
        "Comprueba la salida antes de depender del servicio. Copia el texto a tu editor y revisa si se pierden tablas o listas. Si vas a descargar imágenes o audio, verifica el tamaño, el formato y los permisos del plan. Para un pequeño equipo, comprueba quién puede acceder al resultado y qué ocurre si la cuenta que lo generó deja de estar disponible.",
        "Guarda una ruta de respaldo para las tareas urgentes. Puede ser una plantilla local, una alternativa que ya hayas probado o un procedimiento manual. Si el flujo falla cuando termina una promoción, podrás decidir con calma si el precio, el acceso y las condiciones del plan de pago justifican el cambio.",
      ],
    },
    {
      id: "pagar",
      heading: "Cuándo tiene sentido comparar un plan de pago",
      paragraphs: [
        "Anota cuántas veces al mes puedes terminar una tarea con el plan actual y cuál es el paso que te impide seguir. Si el principal problema es de precisión, revisa antes el material y el encargo. Pagar solo por disponer de más intentos puede aumentar el volumen de trabajo que debes revisar.",
        "Si decides automatizar mediante una API, estima cuánto texto enviarás y cuánto producirás por solicitud. Incluye repeticiones, historiales y llamadas extra. Una suscripción al chat y la factura de una API responden a usos diferentes. Obtén el precio por millón de tokens de la documentación y registra las condiciones para que tu equipo pueda repetir el cálculo.",
        "Prueba además un escenario con un error frecuente. En el correo ficticio, cambia el jueves de entrega por una fecha que aún no se haya acordado. Una respuesta útil pregunta cuándo lo necesitan y evita confirmar un plazo. Si con cada versión de la muestra tienes que corregir la misma frase, reescribe el encargo antes de comparar planes. El coste de revisar ese fallo se repetirá cada vez que uses el flujo.",
        "Para llevar la decisión a un equipo, deja una ficha breve con la tarea, la herramienta, el coste que sí conoces, el límite pendiente de confirmar y la persona que validará el resultado antes de enviarlo. La ficha también sirve para volver a la decisión cuando cambie el volumen o el proveedor.",
        "Imagina que el equipo recibe encargos por dos canales: correos breves y archivos adjuntos. Si la modalidad gratuita cubre los primeros, todavía puedes usarla para generar borradores de esos correos y crear una plantilla manual para el segundo canal. Anota por separado cuántos casos corresponden a cada grupo. Una decisión basada en todos los encargos juntos puede ocultar que un límite solo afecta a una parte del trabajo.",
        "Si el acceso requiere instalar una extensión, revisa antes qué permisos pide y en qué equipo vas a usarla. Valora si puede trabajar con un proyecto de prueba o si tendría acceso a archivos de otras tareas. Una comparación de precio que excluya el tiempo necesario para configurar permisos, revisar accesos y preparar material de prueba deja fuera parte del trabajo de adopción.",
      ],
      links: [{ title: "Calcula una estimación mensual a partir de tus tokens", href: "/recursos/calculadora-coste-tokens" }],
    },
    {
      id: "preguntas",
      heading: "Preguntas frecuentes sobre el acceso gratuito",
      paragraphs: [
        "Si comparas condiciones en distintos dispositivos o cuentas, conserva una captura privada de lo que te muestra la cuenta de prueba. Vuelve a la fuente oficial cuando el dato influya en una decisión de compra o adopción para un equipo.",
      ],
      details: [
        { heading: "¿Hay una IA gratis que sirva para todo?", text: "Empieza por un asistente conversacional para las primeras pruebas y elige alternativas especializadas a partir del resultado. Un editor de código o una herramienta de estudio puede facilitar un paso concreto que el chat deja manual." },
        { heading: "¿Puedo usar el resultado en un negocio?", text: "Depende de las condiciones del producto, del tipo de salida y del material que hayas aportado. Revisa las condiciones comerciales aplicables a tu plan y el tratamiento de datos antes de usar documentos de clientes o incorporar un resultado a un encargo." },
        { heading: "¿Qué reviso si la herramienta cambia su plan?", text: "Comprueba si la función que usabas sigue disponible, qué sucede con los trabajos guardados y si puedes exportarlos. Después compara un caso realista con una alternativa que puedas verificar." },
      ],
    },
  ],
};
