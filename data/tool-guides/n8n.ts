import type { ToolGuide } from "./index";

export const n8nGuide: ToolGuide = {
  title: "n8n: qué es, cuánto cuesta y cómo empezar",
  seoTitle: "n8n: qué es, para qué sirve, precio y primer flujo",
  description: "Aprende qué es n8n y cuándo elegir la edición gratuita o Cloud. Crea un flujo de revisión de pedidos sin conectar cuentas ni usar una API de IA.",
  checked: "2026-11-25",
  evidence: "tested",
  image: {
    src: "/editorial/n8n-escritorio-pedidos.webp",
    width: 1280,
    height: 720,
    alt: "Portátil, teléfono y hojas de papel sobre un escritorio",
    source: { title: "Chu CHU / Unsplash", href: "https://unsplash.com/photos/a-cluttered-desk-with-laptop-phone-and-papers-EiKKUU7FR4o" },
  },
  comparisons: [
    { title: "Elige herramientas para cada tarea de trabajo", href: "/rankings/trabajo" },
    { title: "Evalúa un asistente gratuito antes de añadirlo al flujo", href: "/blog/mejores-ia-gratis" },
    { title: "Presupuesta las llamadas a un modelo", href: "/recursos/calculadora-coste-tokens" },
  ],
  sources: [
    { title: "n8n · Planes y precios", href: "https://n8n.io/pricing/" },
    { title: "n8n · Uso permitido de Community Edition", href: "https://support.n8n.io/article/can-i-use-your-license-for-my-use-case" },
    { title: "n8n · Instalación con npm", href: "https://docs.n8n.io/deploy/host-n8n/install-options/install-with-npm" },
    { title: "n8n · Disparador manual", href: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.manualworkflowtrigger" },
    { title: "n8n · Nodo Edit Fields", href: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set" },
    { title: "n8n · Nodo If", href: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if" },
    { title: "Make · Créditos y planes", href: "https://www.make.com/pricing" },
    { title: "Zapier · Tareas y planes", href: "https://zapier.com/pricing" },
  ],
  content: [
    {
      id: "que-es", heading: "Qué es n8n y para qué sirve",
      paragraphs: [
        "n8n es una plataforma de automatización. Un flujo de trabajo empieza con un disparador y pasa datos por una serie de pasos que el editor representa como nodos. Una tienda puede recoger un pedido, validar que tenga importe y dejarlo en la bandeja adecuada. Un equipo de soporte puede seleccionar los campos de una solicitud, agruparla por categoría y crear un borrador para que alguien lo revise. Cada paso tiene una entrada y una salida que puedes inspeccionar en el editor.",
        "Puedes empezar con una ejecución manual. Al trasladar el flujo a un proceso habitual, la señal de inicio podría ser un horario o una petición que llega a un webhook. El disparador define cuándo tiene derecho a actuar el proceso. Los pasos siguientes deciden qué campos conservar, qué regla aplicar y a qué destino enviarlos. Conviene comprobar un paso cada vez: si falta el identificador en la entrada, cualquier problema que veas en la hoja de destino empezó antes de llegar allí.",
        "La IA encaja en decisiones que dependen de texto libre, como proponer una categoría a partir de la descripción de un incidente. Para condiciones que puedes escribir de forma exacta, como determinar si un importe alcanza un umbral, usa la regla directamente. Puedes ensayar los cambios de categoría con ejemplos y comprobar resultados repetibles cuando la entrada y la regla son las mismas.",
      ],
    },
    {
      id: "precio", heading: "Precio de n8n y qué incluye el acceso gratuito",
      paragraphs: [
        "Community Edition es la edición autohospedada sin cuota de licencia para los usos que permite la Sustainable Use License. Puedes evaluarla en tu propio equipo y asumir el coste de operación cuando necesites un servidor permanente. La licencia distingue entre operar flujos internos y comercializar acceso alojado a n8n. Consulta al proveedor si tu proyecto incorpora el editor o la automatización a un servicio para terceros.",
        "Para Cloud, la tarifa publicada en euros distingue el precio mensual equivalente con compromiso anual de lo que pagarías con otra modalidad. Verifica el total, impuestos y modalidad en la contratación. La prueba de Cloud es temporal. Elige Community si quieres practicar con tu propia instalación y puedes encargarte del mantenimiento. Para un servicio que debe seguir ejecutándose cuando apagas tu ordenador, compara alojamiento, copias y quién atiende fallos.",
        "El cupo de Cloud se expresa en ejecuciones del flujo, con independencia del número de pasos. Un único flujo que se dispara cada diez minutos sin interrupción durante 30 días tiene 4.320 oportunidades de ejecución. Un flujo que arranca una vez al día tiene 30. Dibuja el calendario antes de elegir plan y mide qué ocurre cuando reintentas una ejecución o descompones un proceso en varios flujos. Calcula también los cargos de servicios externos que conectes.",
      ],
      table: {
        headers: ["Modalidad", "Precio de referencia", "Qué presupuesta"],
        rows: [
          ["Community Edition", "0 € de licencia", "Instalación y mantenimiento por tu cuenta"],
          ["Cloud Starter", "20 €/mes con facturación anual", "2.500 ejecuciones mensuales"],
          ["Cloud Pro", "50 €/mes con facturación anual", "10.000 ejecuciones mensuales en el nivel de entrada"],
          ["Business autohospedado", "667 €/mes con facturación anual", "40.000 ejecuciones mensuales e infraestructura por tu cuenta"],
        ],
      },
    },
    {
      id: "primer-flujo", heading: "Tutorial: separa pedidos que necesitan revisión",
      paragraphs: [
        "Abre una instancia de n8n a la que tengas acceso. Para la edición local, sigue las instrucciones de instalación del proveedor con una versión de Node compatible. Para este caso solo necesitas el editor y un flujo nuevo. Crea un nodo Manual Trigger para poder repetir el ensayo a voluntad. Conecta después un nodo Edit Fields y elige Manual Mapping. El flujo usa un único pedido ficticio por ejecución y no requiere credenciales.",
        "Añade un campo de texto pedido con valor PED-001 y un campo numérico importe con valor 120. Ejecuta el paso y abre su salida. Comprueba que importe sea un número, pues una cadena puede llegar desde una hoja como texto. En ese caso tendrías que convertirla y validar los campos obligatorios antes de usarla en una operación de negocio. Guarda el dato de prueba dentro del flujo mientras trabajas sin un sistema de pedidos conectado.",
        "Conecta un nodo If después de Edit Fields. Añade una condición numérica de tipo mayor o igual. Selecciona importe de la entrada como valor izquierdo y escribe 100 en el derecho. Puedes leer el valor izquierdo con la expresión de la muestra. Ejecuta el flujo completo y abre la salida del nodo If. Repite cambiando solo el importe y verifica que cada pedido aparece en una sola rama. Cien pertenece a la revisión aunque no supere el umbral.",
        "AIAtlas ejecutó el flujo el 25 de noviembre de 2026 con n8n Community 2.49.6 y obtuvo las tres salidas de la tabla. Una vez comprobada esa decisión, puedes conectar un nodo de preparación de datos a cada rama e introducir un campo estado. Usa pendiente_revision en la salida verdadera y tramitar en la falsa. En una ampliación con datos reales, valida primero que exista un identificador, que el importe sea finito y no negativo y que la divisa sea la que espera la regla. Reserva una salida para los casos incompletos y revisa que el flujo nunca trate un importe vacío como un pedido aprobado.",
      ],
      prompt: "{{ $json.importe }}",
      table: {
        headers: ["Importe", "Rama observada", "Qué comprueba"],
        rows: [
          ["120", "true", "Un pedido por encima del umbral llega a revisión"],
          ["100", "true", "El límite exacto también requiere revisión"],
          ["99", "false", "Un pedido por debajo del umbral se puede tramitar"],
        ],
      },
    },
    {
      id: "entrega", heading: "Cómo comprobar que un pedido llegó a su destino",
      paragraphs: [
        "Separa la decisión de negocio de la entrega. El nodo If puede encaminar bien un pedido mientras el sistema que recibe los datos está caído. Antes de integrar un destino real, simula una bandeja local con estas columnas: identificador del pedido, importe, estado, intento y confirmación de destino. Cuando falta la confirmación, el estado de negocio puede seguir siendo pendiente de revisión. El estado de entrega permanece abierto hasta que verifiques qué recibió la otra aplicación.",
        "Ensaya este fallo sobre papel con el pedido PED-001. La aplicación de destino guarda el pedido, pero la respuesta tarda demasiado y el flujo da el intento por fallido. Si la segunda ejecución solo sabe crear filas, acabas con dos pedidos. Una forma de comprobar la recuperación es buscar primero PED-001 en el destino. Si ya existe, concilia el estado con ese registro. Si no existe, repite la operación con la misma clave y verifica que el destino acepta esa clave de forma única. El resultado esperado tras ambos intentos es una sola fila.",
        "Prueba después qué ocurre cuando el destino rechaza un importe y devuelve un error explícito. Reintentar con el mismo valor no corrige un campo inválido. Envía el caso a la persona responsable con suficiente información para localizar el pedido, el paso que falló y la razón que devolvió el destino. Cierra la práctica cuando alguien pueda corregir el dato y confirmar el resultado sin volver a recorrer todo el historial del flujo.",
      ],
    },
    {
      id: "produccion", heading: "Ventajas, límites y cómo pasar de un ensayo a un proceso diario",
      paragraphs: [
        "El editor facilita localizar qué paso ha cambiado un dato. Aprovecha esa ventaja con un caso normal, uno de frontera y uno incompleto antes de conectar un destino. Por ejemplo, si la misma tienda envía dos veces PED-001, decide qué identificador debe usar el destino para actualizar un registro en vez de insertar otra fila. En procesos en paralelo, la protección contra duplicados debe aplicarse también en el destino, donde se puede controlar que un identificador solo se guarde una vez.",
        "Un historial de ejecuciones puede contener los datos que entran al flujo. Revisa qué se guarda, quién tiene acceso y cuánto tiempo se conserva antes de utilizar correos, facturas o fichas de clientes. Usa una cuenta limitada al buzón o carpeta que toque y conserva una copia exportada del flujo de prueba sin credenciales. Comprueba también cómo detectarías que el flujo ha dejado de recibir eventos. Un registro de errores no sirve para descubrir por sí solo que el disparador lleva una semana sin activarse.",
        "Si añades IA, prueba primero con varias descripciones conocidas y reserva una salida para las que no tengan una categoría válida. Pide al modelo una etiqueta de un conjunto cerrado y comprueba ese valor en un paso posterior. Un cambio en el proveedor puede alterar las salidas y los costes. Conserva la entrada que usaste, las opciones válidas y la corrección esperada para repetir la evaluación cuando cambies el modelo.",
      ],
    },
    {
      id: "alternativas", heading: "Cuándo elegir n8n, Make o Zapier",
      paragraphs: [
        "n8n Community es una opción si necesitas controlar el entorno y puedes mantenerlo. n8n Cloud te permite trabajar con el editor y delegar la infraestructura. Make y Zapier permiten montar flujos alojados. Make mide el uso en créditos y Zapier usa tareas según sus condiciones. Una ejecución de n8n, un crédito y una tarea se contabilizan de maneras distintas, así que comparar los cupos como si fueran unidades intercambiables da una estimación engañosa.",
        "Antes de decidir, prepara una petición y la misma salida esperada para los tres servicios. Cuenta pasos, frecuencia y llamadas a proveedores, y comprueba si la integración permite buscar o actualizar por identificador. Un flujo que solo crea registros te puede obligar a reconciliar duplicados manualmente. Si el trabajo empieza con una tabla ya revisada y termina en otra, una regla de hoja de cálculo puede servir mientras la frecuencia y el coste de revisión sigan siendo bajos.",
      ],
    },
  ],
  faq: [
    { question: "¿Hace falta contratar una API de IA para usar n8n?", answer: "El flujo de pedidos utiliza nodos básicos y condiciones numéricas. Un servicio de IA solo interviene cuando lo añades al flujo. Comprueba los límites y cargos del modelo si decides conectarlo." },
    { question: "¿Puedo ejecutar los flujos si cierro el portátil?", answer: "Un proceso alojado en el portátil necesita que el equipo y el servicio sigan funcionando. Para ejecuciones continuas, cuenta con un servidor o con alojamiento gestionado y comprueba cómo se recupera el servicio tras un reinicio." },
    { question: "¿Qué hago si un pedido con importe 100 sale por la rama falsa?", answer: "Confirma que el operador sea mayor o igual, abre la entrada del nodo y verifica que importe sea numérico. Ejecuta todo el flujo para comprobar que recibe el valor actual." },
  ],
};
