import { guideImages } from "./guide-images";
import type { ToolGuide } from "./index";

export const comfyuiGuide: ToolGuide = {
  title: "ComfyUI: qué es y cómo construir tu primer flujo local",
  seoTitle: "ComfyUI: precios, instalación y primer flujo por nodos",
  description: "Entiende los nodos de ComfyUI y practica con una fotografía real. Compara la instalación local con Comfy Cloud y comprueba el archivo exportado.",
  checked: "2026-11-25",
  evidence: "tested",
  image: guideImages.comfyui,
  sources: [
    { title: "Comfy Org · Código, licencia e instalación de ComfyUI", href: "https://github.com/Comfy-Org/ComfyUI" },
    { title: "Comfy · Documentación de ComfyUI", href: "https://docs.comfy.org/" },
    { title: "Comfy · Precios de Comfy Cloud", href: "https://comfy.org/pricing/" },
  ],
  comparisons: [
    { title: "Compara con el retoque por selección de Adobe Firefly", href: "/herramienta/adobe-firefly" },
    { title: "Aprende a comprobar una salida por pasos en n8n", href: "/herramienta/n8n" },
    { title: "Consulta otras herramientas de imagen", href: "/categorias/imagen" },
  ],
  content: [
    {
      id: "nodos", heading: "Qué es ComfyUI y por qué se organiza en nodos",
      paragraphs: [
        "En un proyecto visual, alguien recibe una carpeta con el resultado final y pregunta cómo cambiar el tamaño sin repetir todo el trabajo. Si no hay registro de los pasos, incluso un cambio pequeño puede obligar a reconstruir el proceso. ComfyUI es una interfaz y motor de trabajo por nodos para encadenar operaciones. Cada nodo representa una acción y sus conexiones muestran qué dato recibe. Eso permite guardar y revisar cómo se obtuvo una salida.",
        "En un flujo de generación puedes encontrar nodos que cargan un modelo, preparan el texto, muestrean y convierten el resultado en imagen. En un flujo de preparación, los pasos pueden limitarse a cargar, escalar y guardar. Aprende primero con un flujo que puedas comprobar sin descargar un modelo. Así identificarás qué es una entrada de imagen, qué parámetro cambia el tamaño y a dónde va el archivo. Luego podrás añadir operaciones con un propósito concreto.",
        "El editor ayuda cuando necesitas reutilizar una cadena, inspeccionar una entrada o compartir parámetros con otra persona. Aun así, guardar el grafo no garantiza que la otra máquina tenga las mismas versiones, extensiones y archivos. Si colaboras, documenta la versión del programa y conserva un inventario separado de entradas, nodos y modelos. Una imagen que se abre en otro equipo no demuestra que el proceso entero pueda ejecutarse allí.",
      ],
    },
    {
      id: "acceso", heading: "Instalación local, coste y plan de Comfy Cloud",
      paragraphs: [
        "El repositorio oficial distribuye el software local con su licencia y documenta opciones de instalación. Puedes utilizar los nodos básicos sin cuota de Comfy Cloud. El equipo, el almacenamiento y los archivos de modelos tienen sus propios requisitos. Diferencia la licencia del programa de la de cada modelo o extensión. Si el equipo ya tiene una aplicación administrada con esos permisos, consulta la configuración existente antes de instalar otra copia.",
        "Comfy Cloud ofrece infraestructura gestionada. Su tarifa publicada en dólares muestra un nivel Free con cinco ejecuciones para nuevos registros que cumplan la condición de acceso publicada. Standard figura a 20 USD con facturación mensual o 192 USD al año. Creator muestra 35 USD al mes y Pro 100 USD al mes en la modalidad mensual. Revisa en la página cómo se gastan los créditos por tiempo activo y por nodos de terceros, además de las condiciones al contratar.",
        "Decide primero si el flujo necesita GPU o un modelo que no puedes ejecutar con tus recursos. El primer ejercicio solo escala una foto. Si tu necesidad habitual consiste en preparar tamaños para una web, cronometra ese proceso e incluye la revisión manual. Comprar capacidad de generación para cambiar dimensiones de imágenes sería presupuestar una operación que la práctica no necesita.",
      ],
      table: { headers: ["Entorno", "Acceso", "Qué presupuestar"], rows: [
        ["ComfyUI local", "Software con licencia disponible en el repositorio", "Equipo, mantenimiento y licencias de recursos"],
        ["Cloud Free", "Cinco ejecuciones para registros nuevos que cumplan las condiciones", "Prueba acotada"],
        ["Cloud Standard", "20 USD al mes o 192 USD al año", "Créditos, duración y nodos del flujo"],
      ] },
    },
    {
      id: "tutorial", heading: "Tutorial por nodos con una foto real y sin descargar modelos",
      paragraphs: [
        "Paso 1. Usa una fotografía propia en PNG, JPEG o WebP y prepara una copia de 1.280 × 720 píxeles. Evita fotos con información personal si piensas probar el flujo en la nube. Abre ComfyUI mediante una instalación que siga su documentación. Crea un lienzo vacío y añade Cargar imagen, que puede aparecer como Load Image. Selecciona la copia y comprueba que la salida representa la imagen correcta antes de conectarla.",
        "Paso 2. Conecta esa salida a Upscale Image By, el nodo integrado de cambio de tamaño por factor. Ajusta el factor a 0,5. Para una foto, prueba un método de interpolación como Lanczos si aparece en tu versión. Conecta la salida de imagen del nuevo nodo a Save Image y añade un prefijo que identifique el archivo. La palabra upscale del nombre describe una familia de operaciones. Un factor menor que uno reduce las dimensiones.",
        "Paso 3. Pon el flujo en cola y abre el archivo guardado. Para la entrada de 1.280 × 720, la salida esperada es 640 × 360. Comprueba ambas dimensiones en las propiedades del archivo. A continuación, cambia solo el factor a 0,75. La nueva copia debe medir 960 × 540. Inspecciona un borde diagonal a escala de píxel y mira la foto completa al tamaño previsto. El objetivo es conservar relación de aspecto y evitar confundir suavizado con pérdida de contenido.",
        "Paso 4. Guarda el grafo con un nombre descriptivo. Anota tamaño de entrada, método, factores y destino. Abre una copia para recrear el proceso desde la foto original. Si las dimensiones no coinciden, empieza por la entrada y sigue el orden de conexiones. Si el archivo falta, comprueba que el nodo de guardado recibe la salida del escalado y que inspeccionas el destino correcto. AIAtlas ejecutó ambas variantes con ComfyUI 0.46.3 en CPU, mediante su API local. Confirmó las dimensiones de los dos archivos PNG. El ensayo utilizó la fotografía real de esta ficha y nodos integrados, sin descargar modelos ni generar imágenes.",
      ],
      table: { headers: ["Entrada", "Factor", "Salida observada"], rows: [
        ["1.280 × 720", "0,50", "640 × 360"],
        ["1.280 × 720", "0,75", "960 × 540"],
      ] },
    },
    {
      id: "crecer", heading: "Qué cambia al incorporar modelos, extensiones y máquinas distintas",
      paragraphs: [
        "Cuando agregues un modelo, anota su nombre y versión junto al grafo y a la licencia aplicable. Si cambias el archivo, conservar los mismos valores de semilla, dimensiones y muestreo no garantiza el mismo resultado. Cambia un parámetro cada vez y guarda un caso pequeño que puedas ejecutar en cada versión. Un fallo que solo aparece tras añadir cinco nodos lleva más tiempo de localizar que uno aislado en una copia mínima.",
        "Los nodos de terceros ejecutan código en el entorno donde se instalan. Lee su procedencia, dependencias y mantenimiento antes de habilitarlos. Abre primero el flujo en un entorno de pruebas cuando te lo envíe alguien ajeno al equipo. Si falta un componente, decide si de verdad lo necesitas en lugar de instalar todo lo que un grafo enumera. Para una simple corrección local basta a menudo un nodo integrado o una herramienta de edición convencional.",
        "Para detectar falta de memoria, repite una versión con entrada menor y la misma secuencia. Si se ejecuta, ya tienes un dato para investigar qué paso crece al subir dimensiones. Si falla también con la muestra pequeña, comprueba instalación, tipo de entrada y mensajes del nodo por separado. Guarda lo que cambia en cada ensayo. La inversión en hardware tiene más sentido cuando ya sabes qué trabajo y qué tamaño lo justifican.",
      ],
    },
    {
      id: "decision", heading: "Cuándo elegir ComfyUI y cuándo basta una aplicación directa",
      paragraphs: [
        "Para un retoque puntual, Firefly u otro editor con selección visual puede tener menos pasos que construir un grafo. Para numerosos archivos que siguen la misma transformación, ComfyUI hace visibles los parámetros y posibilita guardar el orden de trabajo. Un programa de conversión por lotes también puede ser suficiente si el único requisito es cambiar tamaño o formato. Elige según la cantidad de operaciones y la necesidad de inspeccionarlas.",
        "Antes de adoptar ComfyUI en un equipo, ejecuta el ejercicio de tamaños y pasa después a dos variantes de tu proceso real. Comprueba que otra persona pueda abrir el archivo y localizar el paso que controla cada salida. La ventaja operativa está en reproducir un resultado sin volver a decidir todos sus detalles. Si tu necesidad es solo una modificación manual y el grafo añade preparación sin facilitar la revisión, utiliza el flujo que resuelva el trabajo con el material permitido.",
      ],
    },
    {
      id: "entregables", heading: "Cómo convertir el ejercicio en un flujo de tamaños para web",
      paragraphs: [
        "Una vez comprobados los dos tamaños, divide la salida del nodo de carga en dos ramas. Usa un nodo de escalado y un guardado en cada una, con prefijos diferentes. Anota qué tamaño está asociado a cada destino para que una carpeta con varias versiones siga siendo legible. Si luego cambias la imagen fuente de 1.280 × 720 a otra con formato diferente, el factor conserva la proporción original. Tendrás que definir un recorte específico si necesitas que todas las imágenes terminen en un formato fijo.",
        "Usa un segundo archivo horizontal y otro vertical como casos de control. Abre las cuatro salidas en el dispositivo donde se van a ver y comprueba si el sujeto queda bien encuadrado. Si una plantilla exige una miniatura de 640 × 360, mide el tamaño como parte de la aceptación y revisa el recorte visual por separado. El grafo puede darte valores consistentes, pero la decisión sobre qué debe quedar dentro del cuadro corresponde a quien edita.",
        "Guarda una tabla con origen, resultado y variante. Si cambias de método de interpolación, conserva ambos archivos y compara bordes y texto pequeño. En una fotografía sin rótulos, revisa líneas diagonales y detalles de alto contraste. Decide mirando el tamaño real, porque una diferencia visible con el zoom al máximo puede desaparecer en la página.",
      ],
    },
  ],
  faq: [
    { question: "¿Necesito un modelo para el primer ejercicio?", answer: "El flujo descrito usa nodos integrados de carga, escalado y guardado. No requiere un modelo generativo." },
    { question: "¿Por qué falta un nodo cuando abro un flujo ajeno?", answer: "Puede pertenecer a una extensión o versión diferente. Identifica su función y procedencia antes de instalarlo." },
    { question: "¿Local y Cloud tienen las mismas condiciones?", answer: "La instalación local sigue la licencia del programa y los recursos que instales. Comfy Cloud aplica sus planes y límites de cómputo." },
  ],
};
