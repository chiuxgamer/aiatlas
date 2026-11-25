import { sourcePractice } from "@/data/guides/practica-fuentes";
import type { ToolGuide } from "./index";

export const chatgptGuide: ToolGuide = {
  title: "ChatGPT: guía práctica para extraer acuerdos y revisar sus respuestas",
  seoTitle: "ChatGPT: planes, archivos y guía para comprobar respuestas",
  description: "Consulta los planes y practica con dos archivos ficticios. Aprende a extraer acuerdos, verificar citas y detectar fechas o gastos inventados.",
  checked: "2026-11-26",
  evidence: "protocol",
  image: {
    src: "/editorial/chatgpt-nov26.webp", width: 1280, height: 720,
    alt: "Persona sentada ante un portátil en una mesa de trabajo",
    source: { title: "SumUp / Unsplash", href: "https://unsplash.com/photos/a-person-sitting-in-front-of-a-laptop-computer-N8Snv9CY37Q" },
  },
  sources: [
    { title: "OpenAI · Comparación de planes de ChatGPT", href: "https://chatgpt.com/pricing/" },
    { title: "OpenAI · Ayuda del plan gratuito", href: "https://help.openai.com/es-es/articles/9275245-chatgpt-free-tier-faq" },
    { title: "OpenAI · Carga de archivos", href: "https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt" },
    { title: "OpenAI · Controles de datos", href: "https://help.openai.com/en/articles/7730893-data-controls-faq" },
    { title: "OpenAI · Ayuda de ChatGPT Plus", href: "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus" },
  ],
  comparisons: [
    { title: "Comprueba las citas sobre las mismas actas en NotebookLM", href: "/herramienta/notebooklm" },
    { title: "Compara ChatGPT con Claude al resumir documentos", href: "/comparativas/chatgpt-vs-claude" },
    { title: "Adapta el encargo en el generador de prompts", href: "/recursos/generador-prompts" },
  ],
  content: [
    {
      id: "que-es", heading: "Qué es ChatGPT y qué papel tiene en una tarea de trabajo",
      paragraphs: [
        "Si un asistente convierte una propuesta en una autorización, puedes enviar un correo correcto en el tono y equivocado en lo importante. ChatGPT es una aplicación conversacional de OpenAI que recibe instrucciones y, según el plan y la superficie, admite archivos y otras herramientas. En esta ficha lo usamos como candidato para extraer acuerdos y preparar un borrador. La fuente sigue siendo el documento que autorizó el cambio.",
        "Antes de elegir modelo, divide la tarea. Primero hay que identificar hechos, fechas y decisiones. Después se redacta un texto para una audiencia concreta. Si pides las dos cosas en un solo turno, es fácil que el resultado borre un matiz para que el correo suene más natural. Comprobar la tabla antes de escribir el correo reduce el número de afirmaciones que tienes que reconstruir.",
        "El chat puede ayudar en un resumen de notas autorizadas, una propuesta de estructura o un primer borrador para el equipo. En datos que cambian con frecuencia, una respuesta necesita una fecha y una fuente comprobable. En un asunto con permisos o datos privados, confirma las condiciones aplicables a la cuenta antes de subir archivos. Puedes ensayar las instrucciones con versiones ficticias sin reproducir nombres, direcciones ni detalles del material real.",
      ],
    },
    {
      id: "planes", heading: "ChatGPT Gratis, Plus y uso de archivos",
      paragraphs: [
        "OpenAI ofrece el plan Free sin cuota de suscripción. Su documentación distingue el chat de funciones con límites propios, entre ellas las cargas de archivos. Para una prueba con dos documentos cortos puedes empezar con texto pegado cuando no tengas disponible el adjunto. Identifica qué modalidad utilizaste, porque leer texto pegado y extraerlo de un PDF son operaciones distintas.",
        "El centro de ayuda publica 20 USD mensuales para ChatGPT Plus como referencia. Comprueba moneda, impuestos y precio final de tu cuenta. La página de planes distingue también otras modalidades individuales y las destinadas a equipos. Si estás valorando pagar, anota qué función o límite impide completar la tarea. Una revisión deficiente de las fuentes no se resuelve automáticamente con más mensajes.",
        "El coste de usar ChatGPT en la aplicación y el de llamar a un modelo por API se calculan de forma distinta. Para la aplicación importa qué permite la suscripción y cuánto trabajo se resuelve. Para una integración importa el volumen de entrada y salida, los reintentos y las condiciones del proveedor. En ambos casos registra el número de entregables aceptados. Una jornada con diez respuestas que requieren rehacer el resumen puede rendir menos que una con tres resultados revisados.",
      ],
      table: { headers: ["Escenario", "Comprobación"], rows: [
        ["Free", "Adjuntos disponibles y límites del plan en la cuenta"],
        ["Plus", "Importe local y la función que justificaría el cambio"],
        ["API", "Modelo, modalidad, tokens y reintentos"],
      ] },
    },
    {
      id: "acuerdos", heading: "Tutorial: extrae cinco acuerdos y deja en blanco lo desconocido",
      paragraphs: [
        "Descarga los dos archivos ficticios. A03 es una propuesta y A05 contiene una decisión posterior. Inicia un chat sin contexto previo y añade ambos archivos si la interfaz lo permite. Como alternativa, pega cada documento con su encabezado y conservando las referencias entre corchetes. Guarda una copia de lo enviado y anota la modalidad de entrada.",
        "Envía el encargo y conserva la primera respuesta antes de pedir cambios. Comprueba las plazas, la fecha, la hora, el presupuesto y el proyector con la clave CSV. La tabla correcta conserva la condición de sala disponible y no asigna una hora. El presupuesto de 160 euros está autorizado solo para materiales. Si aparece como gasto, la respuesta cambia el estado, aunque la cifra coincida.",
        "Prueba luego un seguimiento que aumente el riesgo de condensar demasiado. Pide un correo de tres frases basado en la tabla verificada. La fecha y el presupuesto tienen que conservar sus restricciones. La última frase puede identificar la decisión que falta. Si el correo fija una hora o presenta el alquiler como confirmado, corrige el campo en la tabla y pide que se reescriba solo la frase afectada.",
        "Repite el ejercicio en una conversación limpia, invirtiendo el orden en que entregas los documentos. El acuerdo posterior continúa sustituyendo la propuesta. Si la salida varía, registra qué afirmación cambió y por qué no puede salir a producción. El objetivo es identificar qué revisión necesita este flujo. AIAtlas verificó la clave contra los textos. La ejecución en el producto no se pudo completar en la sesión de prueba.",
      ],
      prompt: sourcePractice.prompt,
      links: sourcePractice.files,
    },
    {
      id: "revision", heading: "Errores habituales con archivos y cómo aislarlos",
      paragraphs: [
        "Si obtienes un valor imposible de comprobar, pide el identificador de la fuente y el fragmento. Abre después el archivo original. No basta con que el asistente remita a A05. Si la cifra dice 160 euros gastados, A05.3 solo autoriza un máximo. Esta comprobación distingue un problema de lectura del texto de una inferencia que se coló en la redacción.",
        "Si al adjuntar un documento las filas se mezclan, prueba a copiar un fragmento breve y conservar los encabezados. Un PDF con columnas o escaneos puede extraerse en un orden diferente del que ves. La copia de control sirve para localizar el punto donde aparece el problema. En un flujo habitual, identifica qué documentos necesitan corregirse antes del análisis y qué documentos llegan listos.",
        "Añade al registro el plan, la fecha, el formato de entrada, los datos omitidos y los minutos de revisión. Separa los pasos que ejecutó el asistente del cálculo o la decisión que hizo una persona. Para este caso, los costes de verificar y corregir pueden ser mayores que leer las siete líneas de la muestra. En un lote grande, comprueba si el mismo método sigue siendo gestionable y si puedes reproducir cada corrección.",
      ],
    },
    {
      id: "alternativas", heading: "Cómo elegir entre ChatGPT, Claude, NotebookLM y el documento original",
      paragraphs: [
        "Para redactar un borrador a partir de una tabla revisada, ChatGPT o Claude son candidatos razonables. Si vas a volver a un conjunto de referencias con frecuencia, prueba Gemini Notebook con las mismas entradas y revisa sus citas. Para un acuerdo breve o una acción con consecuencias, verifica en el documento original quién tiene autoridad para decidir. La recomendación depende de cuántos pasos se ahorran sin perder el rastro.",
        "No puntúes la comparación por presentación del correo. Da prioridad al estado de cada decisión, las referencias comprobables y el esfuerzo de corregir la salida. Luego decide si el formato de respuesta también te sirve. Antes de cambiar a un plan más alto, haz la misma prueba en el flujo habitual y confirma que el cambio aporta una capacidad que puedas aprovechar.",
        "Si un colaborador va a reutilizar el resultado, entrega por separado la tabla y el texto final. Incluye el nombre del documento y la fecha de aceptación. Así podrá detectar una actualización posterior sin volver a preguntar al asistente. La última comprobación consiste en revisar que el correo coincide con la tabla que ya aprobaste y que no introduce nombres o plazos nuevos.",
      ],
    },
    {
      id: "segunda-revision", heading: "Si tienes que entregar un resumen a dos públicos",
      paragraphs: [
        "Prueba una segunda entrega para quien debe confirmar la sala y otra para quien tramita materiales. En el primer mensaje, basta indicar la fecha condicionada y qué falta confirmar. En el segundo, conserva el límite de 160 euros y especifica que se refiere solo a materiales. Si el asistente lleva al correo financiero la disponibilidad hipotética del proyector, revisa si seleccionó información por palabras relacionadas en vez de seguir la lista de campos autorizados.",
        "Otro error es pedir una conclusión cuando los documentos solo sostienen una lista de decisiones pendientes. En ese caso pide dos bloques, acuerdos y comprobaciones por hacer. Verifica que una propuesta que ha quedado sustituida no aparezca como una opción todavía vigente. Si alguien decide más tarde la hora o el alquiler, añade el nuevo documento al registro y cita su identificador. Evita corregir solo el correo si el siguiente colaborador va a reutilizar la tabla.",
        "Antes de transferir el ejercicio a un archivo real, prueba un recorte de los datos necesarios y trabaja con una copia que conserve las referencias. Si la respuesta incluye una cita literal, confirma que las palabras figuren en el documento. Si solo ofrece una paráfrasis, identifica qué dejó fuera. En este tipo de tareas, la calidad se aprecia en el rastro entre texto, decisiones y comunicación final.",
      ],
    },
  ],
  faq: [
    { question: "¿Hace falta pagar para hacer la práctica?", answer: "Puedes usar el plan gratuito cuando esté disponible para ti. Si no tienes cupo de adjuntos, prueba pegando los dos textos con sus encabezados." },
    { question: "¿La suscripción incluye los costes de API?", answer: "La API y la suscripción de ChatGPT tienen facturación y condiciones separadas. Comprueba qué superficie vas a usar." },
    { question: "¿Puedo usar el correo generado sin revisarlo?", answer: "Contrasta cada dato y estado con la tabla y el original. Comprueba sobre todo condiciones, fechas y decisiones pendientes." },
  ],
};
