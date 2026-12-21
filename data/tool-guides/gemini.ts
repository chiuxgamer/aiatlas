import type { EditorialImage, EditorialLink, Section } from "@/data/editorial";

export const geminiGuide = {
  title: "Google Gemini: qué es, cómo usarlo y cuánto cuesta",
  seoTitle: "Gemini: precio en España, plan gratis y cómo usarlo",
  description: "Gemini gratis o con Google AI Plus desde 4,99 €/mes en España. Precios publicados por Google, diferencias entre planes y un ejercicio con PDF que puedes repetir.",
  checked: "2026-12-03",
  image: {
    src: "/editorial/gemini-google-escritorio.webp", width: 1280, height: 720,
    alt: "Portátil y monitor externo sobre una mesa de trabajo",
    source: { title: "Kevin Bhagat / Unsplash", href: "https://unsplash.com/photos/laptop-on-desk-edMu3cQKrho" },
  } satisfies EditorialImage,
  tutorialImages: [{
    sectionId: "que-es", src: "/editorial/gemini-interfaz-publica.webp", width: 1100, height: 730,
    alt: "Página pública de Gemini con el botón para adjuntar, el cuadro de texto y el selector Automático",
    source: { title: "Interfaz pública de Google Gemini sin iniciar sesión", href: "https://gemini.google.com/app?hl=es" },
  }, {
    sectionId: "tutorial-tablas", src: "/editorial/gemini-ejercicio-pedidos.webp", width: 960, height: 540,
    alt: "Ejercicio con dos pedidos válidos por 55 euros, una fila duplicada y un importe pendiente",
    source: { title: "Ejercicio original de AIAtlas", href: "#tutorial-tablas" },
  }] satisfies (EditorialImage & { sectionId: string })[],
  comparisons: [
    { title: "ChatGPT vs Gemini con la misma tabla", href: "/comparativas/chatgpt-vs-gemini" },
    { title: "Claude vs Gemini con fuentes contradictorias", href: "/comparativas/claude-vs-gemini" },
    { title: "Gemini 4 Hydrogen: qué anunció Google", href: "/noticias/google-gemini-4-hydrogen" },
    { title: "Calcula el coste anual de tus suscripciones de IA", href: "/recursos/calculadora-suscripciones-ia" },
    { title: "Compara Gemini con otras herramientas lado a lado", href: "/recursos/comparador-herramientas-ia" },
    { title: "Alternativas gratuitas: qué ofrece cada plan", href: "/blog/mejores-ia-gratis" },
    { title: "IA para estudiar y para trabajos académicos", href: "/rankings/estudiar" },
  ] satisfies EditorialLink[],
  sources: [
    { title: "Google Design · Icono oficial y lenguaje visual de Gemini", href: "https://design.google/library/gemini-ai-visual-design" },
    { title: "Google · Planes y precios de Gemini en España", href: "https://gemini.google/es/subscriptions/?gl=ES&hl=es" },
    { title: "Google One · Comparación de planes en España", href: "https://one.google.com/intl/es_es/about/google-ai-plans/" },
    { title: "Google · Límites y disponibilidad de las aplicaciones de Gemini", href: "https://support.google.com/gemini/answer/16275805?hl=es" },
    { title: "Google · Cómo subir y analizar archivos", href: "https://support.google.com/gemini/answer/14903178?hl=es" },
    { title: "Google · Aviso de privacidad de las aplicaciones de Gemini", href: "https://support.google.com/gemini/answer/13594961?hl=es" },
    { title: "Google AI Studio · Tarifas y límites de API", href: "https://aistudio.google.com/docs/pricing#gemini-4-hydrogen" },
  ] satisfies EditorialLink[],
  content: [
    {
      id: "que-es", heading: "Qué es Gemini y con qué versión conviene empezar",
      paragraphs: [
        "Google Gemini es el asistente de Google para conversar, redactar y trabajar con materiales como imágenes o documentos. Gemini también da nombre a una familia de modelos. En la práctica, lo primero es decidir dónde vas a usarlo. Para preparar un correo, abrir un PDF o practicar un tema, empieza desde la aplicación web. Para integrar el modelo en un programa que ejecuta solicitudes por su cuenta, consulta Google AI Studio y la documentación de la API.",
        "La cuenta que eliges cambia lo que puedes hacer. Con una cuenta personal puedes comprobar el acceso inicial y las opciones que ofrece el menú. En una cuenta de empresa o centro educativo, el administrador puede decidir qué servicios y archivos están disponibles. Antes de evaluar una función, apunta en qué cuenta, dispositivo y modalidad la estás viendo. Así podrás distinguir un límite de tu plan de una configuración del centro.",
        "Para la primera conversación, lleva una tarea corta y una respuesta que puedas comprobar. Por ejemplo, copia tres líneas de un programa de actividades y pide que devuelva solo las fechas y los lugares. Revisa el resultado en el texto original. Esta prueba te enseña cómo dar contexto y qué control necesitas antes de probar una tarea más larga.",
      ],
    },
    {
      id: "precios", heading: "Precio de Gemini en España y diferencias entre planes",
      paragraphs: [
        "La aplicación tiene una modalidad sin suscripción. Google AI Plus, Pro y Ultra amplían el acceso a modelos y funciones y se comercializan desde los planes de Google. La oferta concreta puede variar con la cuenta y el canal de compra. Antes de pagar, comprueba en el resumen de contratación qué importe se cobrará cuando termine una promoción y qué límite o función resuelve tu caso.",
        "Si alternas correo, estudio y lectura de documentos, apunta cuándo el acceso gratuito se te queda corto. Un límite de uso que aparece al final de una sesión requiere una decisión distinta de la falta de una función concreta. Si la herramienta da una respuesta difícil de comprobar, dedica primero tiempo a mejorar el material y las instrucciones. Un cupo más alto te permite repetir con más frecuencia, pero las respuestas siguen necesitando revisión.",
        "La API se estima por separado. En la tabla oficial de Gemini 4 Hydrogen, Google indica una tarifa estándar de pago de 1,50 USD por millón de tokens de entrada y 7,50 USD por millón de salida, donde se incluye el razonamiento facturable. Con mil solicitudes de 2.000 tokens de entrada y 300 de salida, ese ejemplo suma 5,25 USD antes de otros cargos. La cifra es un cálculo ilustrativo con esas tarifas. Comprueba la modalidad, las herramientas y la caché si vas a presupuestar un sistema.",
      ],
      table: {
        headers: ["Plan", "Mensual en España", "Cuándo mirarlo"],
        rows: [
          ["Sin suscripción", "0 €", "Primeros borradores, pruebas con archivos y consultas ocasionales"],
          ["Google AI Plus", "4,99 €", "Si necesitas ampliar el acceso de la cuenta gratuita"],
          ["Google AI Pro", "21,99 €", "Si usas Gemini con frecuencia y el plan Plus se queda corto"],
          ["Google AI Ultra", "99,99 € o 219,99 €", "Dos niveles para cargas que requieren los límites más amplios"],
        ],
      },
      links: [{ title: "Calcula el coste de tus solicitudes de API", href: "/recursos/calculadora-coste-tokens" }],
    },
    {
      id: "tutorial-pdf", heading: "Tutorial: resume un PDF sin perder la referencia",
      paragraphs: [
        "Abre una conversación y, si aparece la opción de adjuntar archivos, sube una copia que tengas permiso para compartir. Usa como primera prueba un documento corto con encabezados reconocibles. Si el PDF contiene un escaneo o una tabla, abre una de esas páginas y comprueba si puedes copiar el texto en el orden esperado. Si es difícil leer una fila a simple vista, prepara una transcripción breve y verifica los valores con el original antes de compartirla.",
        "Para practicar, crea tres apartados. A1 indica que una jornada empieza a las nueve. A2 dice que la sala se anuncia por separado. A3 indica que solo la sesión de la tarde tiene inscripción previa. Pide un resumen que incluya el horario y las condiciones, y pregunta por la sala. La salida deberá indicar que la sala no consta. Ese punto de control es más informativo que comprobar si el texto suena natural.",
        "Al revisar la respuesta, abre cada referencia y comprueba qué afirma realmente. Si Gemini generaliza la inscripción a toda la jornada, anota que ha perdido una excepción. Si da una sala, revisa si ha añadido información sin base. Cuando el archivo es importante, pide que extraiga primero los hechos en una tabla y resume después a partir de las filas que ya hayas comprobado.",
      ],
      prompt: "Usa solo el documento adjunto. Separa hechos confirmados, condiciones y datos que no constan. Para cada hecho, indica la sección y copia un fragmento breve que lo respalde. Si no puedes localizar una página, cita el encabezado. Termina con tres elementos que una persona deba verificar antes de compartir el resumen.",
      links: [{ title: "Adapta este encargo con el generador de prompts", href: "/recursos/generador-prompts" }],
    },
    {
      id: "tutorial-tablas", heading: "Tutorial: comprueba los totales de una hoja de cálculo",
      paragraphs: [
        "Empieza con una tabla ficticia y decide qué hacer con los duplicados. Si dos filas tienen el mismo identificador, especifica si cuentan como un pedido repetido o como dos pedidos válidos. Define también qué hacer cuando falta el importe. Estos detalles cambian el total y conviene fijarlos antes de que el asistente vea los datos.",
        "Prueba con cuatro filas: P1 por 20 euros, P2 por 35, otra fila idéntica de P2 y P3 sin importe. Si solo cuentas una fila de cada pedido y dejas P3 pendiente, el total confirmado es de 55 euros. Pide a Gemini que liste primero las filas excluidas y luego entregue el total. Si devuelve 90 euros, busca el duplicado. Si declara P3 como una venta de cero euros, revisa cómo ha tratado el dato ausente.",
        "Antes de trasladar el método a una hoja real, repite con datos de otro mes y calcula el total por tu cuenta con una fórmula. Si falta una unidad o hay formatos de moneda mezclados, aclara primero esa columna. Conserva en la salida la lista de exclusiones para que quien revise la hoja pueda reconstruir el resultado.",
      ],
      links: [{ title: "Repite el mismo caso con ChatGPT y Gemini", href: "/comparativas/chatgpt-vs-gemini" }],
    },
    {
      id: "workspace", heading: "Cómo usar Gemini con Gmail, Drive y documentos de trabajo",
      paragraphs: [
        "Cuando la cuenta disponga de Gemini dentro de una aplicación de Google, empieza por una tarea reversible. En Gmail, puedes preparar un borrador y comprobar destinatario, fecha y compromisos antes de enviarlo. En Documentos, puedes pedir un esquema y conservar una copia del original. Si la conexión con Drive no aparece, consulta antes las opciones de la cuenta y la documentación de archivos. La disponibilidad puede depender del administrador o de un ajuste.",
        "Un caso sencillo es redactar una respuesta a un cliente ficticio que pide dos carteles para el viernes sin indicar tamaño ni hora de entrega. Encarga un borrador que confirme la cantidad, pregunte por los datos que faltan y deje el precio pendiente. Comprueba después que la respuesta distingue entre una fecha solicitada y una fecha aceptada. Ese mismo criterio sirve para revisar borradores de presupuestos, actas o peticiones internas.",
        "Antes de asociar un servicio o adjuntar un archivo, lee el aviso de privacidad aplicable a tu cuenta. Si trabajas con contratos o datos de terceros, comparte solo el material permitido y necesario. Para aprender el flujo suele bastar una copia ficticia. Si necesitas mantener una prueba de lo acordado, conserva el documento original y señala qué partes fueron propuestas por el asistente.",
      ],
    },
    {
      id: "limites-privacidad", heading: "Límites, privacidad y edad: lo que publica Google",
      paragraphs: [
        "Google no publica un número de mensajes por plan. Publica multiplicadores sobre los límites estándar: Google AI Plus ofrece el doble, AI Pro cuatro veces y AI Ultra entre 5 y 20 veces el límite de AI Pro, según la modalidad. Los límites se renuevan cada 5 horas hasta que alcanzas el semanal. Con un plan de pago, al agotar el límite puedes seguir con un modelo más ligero (Flash-Lite), y en Pro y Ultra puedes comprar puntos de IA adicionales.",
        "La ventana de contexto, es decir, cuánto texto puede considerar a la vez, también depende del plan: 32.000 tokens sin plan de IA, 128.000 con AI Plus y 1 millón con AI Pro y AI Ultra. Un millón de tokens permite documentos muy largos, pero no garantiza que cada dato se recupere sin error: comprueba las cifras clave con el original.",
        "Sobre tus conversaciones: con el Historial de las aplicaciones de Gemini activado, Google puede usarlo para entrenar modelos de IA generativa según tus ajustes, y lo elimina automáticamente a los 18 meses (puedes elegir 3 o 36 meses o conservarlo sin límite). Con el historial desactivado, tus futuras conversaciones no se usan para entrenar salvo que envíes comentarios, aunque se conservan unos 2 meses. Algunas conversaciones las revisan personas y esas copias se guardan hasta tres años, aunque las borres. Google recomienda no introducir información confidencial que no quieras que vea un revisor. Los chats temporales no se usan para entrenar.",
        "Sobre la edad y la cuenta: para los planes de Google AI hace falta tener 13 años o la edad que fije tu país, y 18 en el EEE, Reino Unido y Suiza. Una cuenta gestionada con Family Link no puede acceder a la aplicación web. En una cuenta de trabajo o de un centro educativo, el administrador decide si el servicio está activo. Información contrastada en las páginas de ayuda de Google el 3 de diciembre de 2026.",
      ],
      table: {
        headers: ["Plan", "Límite de uso frente al estándar", "Ventana de contexto"],
        rows: [
          ["Sin plan de IA", "Estándar", "32.000 tokens"],
          ["Google AI Plus", "2 veces", "128.000 tokens"],
          ["Google AI Pro", "4 veces", "1 millón de tokens"],
          ["Google AI Ultra", "5 o 20 veces el de AI Pro", "1 millón de tokens"],
        ],
      },
    },
    {
      id: "elegir", heading: "Cuándo elegir Gemini y cuándo comparar una alternativa",
      paragraphs: [
        "Gemini merece una primera prueba si tu tarea ya ocurre en aplicaciones de Google que tu cuenta puede conectar. Valora lo que ahorras al reunir contexto o preparar un borrador y lo que tardas en validar la salida. Para estudiar con una colección de fuentes o revisar un documento largo, compara también un servicio que te permita comprobar citas en el texto original.",
        "Haz la comparación con el mismo archivo, la misma instrucción y la misma clave de corrección. Anota los hechos correctos, las referencias útiles y el tiempo que empleas en arreglar una respuesta. Si una herramienta gana en velocidad pero te obliga a abrir tres documentos extra para confirmar una cifra, esa diferencia forma parte del resultado. Conserva la modalidad y fecha del ensayo porque los modelos y límites cambian.",
        "Para preparar una sesión de estudio, puedes dividir un temario en dos fragmentos y pedir preguntas que mezclen recuerdo y aplicación. Escribe primero qué tendría que saber responder un estudiante sin consultar el material. Después solicita que Gemini guarde las soluciones hasta que entregues tus respuestas y que indique de qué apartado procede cada corrección. Si no puedes encontrar ese apartado, conserva la pregunta solo si tienes una manera independiente de corregirla.",
        "Por ejemplo, usa un fragmento sobre interés simple y otro sobre interés compuesto. Pide dos ejercicios con el mismo capital y plazo. Antes de abrir la solución de Gemini, calcula tú ambos resultados y anota si la diferencia se explica por la reinversión de los intereses. Si da una explicación correcta pero altera el periodo, registra el error numérico por separado. Te ayudará a distinguir una pregunta útil de una respuesta que requiere revisión.",
        "Para una decisión de pago, repite el caso en dos sesiones y apunta qué paso se atasca de verdad: cargar el archivo, encontrar una referencia, corregir la salida o copiarla a tu flujo. Decide el plan después de identificar ese cuello de botella. Si el avance depende de introducir instrucciones más claras, empieza por guardar una plantilla que puedas volver a usar.",
      ],
      links: [{ title: "Guía para comprobar los límites de una IA gratis", href: "/blog/mejores-ia-gratis" }],
    },
  ] satisfies Section[],
  faq: [
    { question: "¿Cuánto cuesta Gemini en España?", answer: "Google publica en su página para España: acceso gratuito con una cuenta de Google, Google AI Plus a 4,99 € al mes, Google AI Pro a 21,99 € al mes y Google AI Ultra a 99,99 € o 219,99 € al mes según el nivel. Los precios se muestran solo como mensuales y la página no indica si incluyen IVA. Comprueba el importe en el resumen de contratación." },
    { question: "¿Gemini usa mis conversaciones para entrenar modelos?", answer: "Depende del Historial de las aplicaciones de Gemini. Con el historial activado, Google puede usarlo para entrenar según tus ajustes. Con el historial desactivado, las nuevas conversaciones no se usan para entrenar salvo que envíes comentarios, pero se guardan unos 2 meses. Algunas conversaciones las revisan personas y se conservan hasta tres años." },
    { question: "¿Qué edad hace falta para usar Gemini?", answer: "Con una cuenta personal, 13 años o la edad que fije tu país. En el Espacio Económico Europeo, Reino Unido y Suiza, los planes de pago de Google AI exigen 18 años. Las cuentas gestionadas con Family Link no pueden usar la aplicación web, y en cuentas de trabajo o de estudios decide el administrador." },
    { question: "¿Google Gemini se puede usar gratis?", answer: "Sí. Google ofrece acceso sin coste a la aplicación con límites. Si necesitas archivos o una función concreta, abre tu cuenta y comprueba que aparece antes de organizar un trabajo alrededor de ella. Los límites dependen del modelo, la función y el tipo de cuenta." },
    { question: "¿La suscripción a Gemini incluye la API?", answer: "Consulta la API por separado en Google AI Studio. Para presupuestar una integración, identifica el modelo y la modalidad, mide cuántos tokens entran y salen y calcula la frecuencia de llamadas. No uses el precio mensual de la aplicación en lugar de esa estimación." },
    { question: "¿Se puede usar Gemini para estudiar un PDF?", answer: "Sí, si la carga de archivos está disponible para tu cuenta. Empieza con un extracto autorizado, pide referencias por encabezado y formula una pregunta cuya respuesta no figure en el material. Después contrasta las respuestas con el PDF antes de guardarlas como apuntes." },
    { question: "¿Qué hago si Gemini no tiene acceso a mi Drive?", answer: "Comprueba la cuenta activa y si la conexión aparece entre las aplicaciones disponibles. En una cuenta de trabajo o de estudios, pregunta al administrador. También puedes usar un extracto autorizado y numerado para probar el encargo sin conectar todo tu espacio de trabajo." },
  ],
};
