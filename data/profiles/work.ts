// Lectura de páginas oficiales el 3 de diciembre de 2026. Análisis documental, sin pruebas propias.
import type { ToolProfile } from "../tool-profiles.ts";
const checked = "2026-12-03";

export const workProfiles: Record<string, ToolProfile> = {
  "fireflies-ai": {
    "slug": "fireflies-ai",
    "kind": "Transcripción de reuniones",
    "does": "Graba, transcribe y resume reuniones de Zoom, Google Meet y Microsoft Teams con un bot o una extensión de Chrome. Genera resúmenes y notas con IA.",
    "forWho": [
      "Equipos que quieren actas y resúmenes de reuniones en inglés.",
      "Equipos de ventas o soporte que necesitan notas conectadas con CRM, en planes de pago."
    ],
    "notFor": [
      "Quien necesite transcripción principal en español: la FAQ indica que el inglés es el idioma principal.",
      "Quien no pueda obtener el consentimiento de todos los participantes, que exigen los términos."
    ],
    "useCases": [
      "Resumen automático de reuniones con recap por correo.",
      "Búsqueda dentro de transcripciones y creación de clips.",
      "Transcripción de archivos de audio y vídeo subidos."
    ],
    "plans": [
      {
        "name": "Free",
        "usd": 0,
        "note": "Publicado con símbolo $. Incluye 20 créditos de IA de un solo uso al registrarse."
      },
      {
        "name": "Pro",
        "usd": 10,
        "period": "por usuario y mes, facturado anualmente",
        "note": "Facturado mensualmente: 18 por usuario y mes. 20 créditos de IA de un solo uso."
      },
      {
        "name": "Business",
        "usd": 19,
        "period": "por usuario y mes, facturado anualmente",
        "note": "Facturado mensualmente: 29 por usuario y mes. 30 créditos de IA de un solo uso."
      },
      {
        "name": "Enterprise",
        "usd": 39,
        "period": "por usuario y mes, facturado anualmente",
        "note": "Solo facturación anual según la guía. 50 créditos de IA de un solo uso."
      }
    ],
    "priceNote": "Precios publicados con símbolo $ (código de moneda no indicado) por asiento, anual o mensual según la guía de facturación; los términos indican que los precios excluyen impuestos salvo indicación.",
    "free": [
      "20 créditos de IA de un solo uso al registrarse (guía de facturación).",
      "Resúmenes, transcripción y correos de recap no consumen créditos, según la guía.",
      "Límite de minutos de transcripción del plan gratuito: no consta en las páginas leídas."
    ],
    "paid": [
      "Pro y Business: sin límite mensual de uso del bot o de la extensión, según la FAQ; la API y la carga masiva tienen límites propios.",
      "Créditos de IA adicionales desde 50 créditos por 5 al mes (facturación mensual), según la guía."
    ],
    "spanish": "La FAQ indica que el inglés es el principal; el español se admite en beta junto con más de 100 idiomas. La interfaz en español no consta.",
    "platforms": "Web, aplicación de escritorio, aplicación móvil (Android e iOS) y extensión de Chrome, según la página de precios.",
    "privacy": [
      "Entrenamiento: los términos (sección 5(c)(ii)) indican que no se usa el contenido del usuario para entrenar modelos de IA generativa; la política indica que no se usan datos personales para entrenamiento.",
      "Retención: la política indica «Zero Data Retention» para contenido de reuniones (audio, vídeo, transcripciones y resúmenes); la cuenta se borra en 30 días al cerrarla.",
      "Certificaciones citadas en la página de precios: SOC 2 Type II, ISO 42001 y GDPR; HIPAA con BAA y FERPA en Enterprise con almacenamiento privado. Opt-out: la política describe ajustes de privacidad por reunión y desactivación de publicidad."
    ],
    "commercial": [
      "Según la sección 5(b) de los términos, el usuario conserva sus derechos sobre su contenido y concede a Fireflies una licencia no exclusiva y sublicenciable para operar el servicio; la sección 10(a) dice «Your Inputs and Outputs are your User Content».",
      "Uso comercial por plan: la sección 9(b) limita el uso a «your own personal and internal business use»; los planes Business y Enterprise se rigen además por los Business Terms (sección 8)."
    ],
    "strengths": [
      "Graba Zoom, Google Meet y Microsoft Teams, según la página de precios.",
      "Compromisos publicados: no entrenamiento con contenido del usuario y retención cero para contenido de reuniones."
    ],
    "limits": [
      "Los créditos de IA no se acumulan en los planes de créditos y su consumo depende de la consulta (guía de facturación).",
      "La responsabilidad total queda limitada al mayor entre $100 y las tarifas de los seis meses previos (sección 18(b))."
    ],
    "alternatives": [],
    "specifics": [
      {
        "label": "Minutos u horas por plan",
        "value": "Pro y Business: sin límite mensual de bot o extensión (FAQ). Límite del plan gratuito: no consta."
      },
      {
        "label": "Idiomas de transcripción",
        "value": "Inglés principal; español, francés, portugués, italiano y más de 100 idiomas en beta (FAQ)."
      },
      {
        "label": "Integraciones",
        "value": "Zoom, Google Meet y MS Teams; integraciones de apps y CRM en planes de pago (FAQ)."
      },
      {
        "label": "Quién ve y retiene",
        "value": "Cada reunión admite compartir por enlace, con el equipo o solo con el propietario; retención cero de contenido según la política."
      },
      {
        "label": "Consentimiento",
        "value": "Los términos (sección 5(d)) exigen que cada participante consienta la grabación."
      },
      {
        "label": "Entrenamiento y almacenamiento",
        "value": "No entrena con contenido del usuario (sección 5(c)); almacenamiento privado en Enterprise (página de precios)."
      }
    ],
    "verdict": "Si tu caso es actas de reuniones en inglés para ventas o soporte, Pro o Business pueden encajar, con precios de la guía de facturación. Si necesitas transcripción principal en español o grabar sin avisar, no es el caso. Si la prioridad es el control de datos, revisa Enterprise con almacenamiento privado.",
    "pending": [
      "Límite de minutos del plan gratuito; interfaz en español; precios de la página de precios (su texto leído no muestra importes, se usan los de la guía de facturación); certificaciones HIPAA y FERPA en detalle; Enterprise sin precio público"
    ],
    "sources": [
      {
        "title": "Fireflies Pricing",
        "href": "https://fireflies.ai/pricing"
      },
      {
        "title": "Fireflies Billing Terms (guía)",
        "href": "https://guide.fireflies.ai/articles/9606045468-fireflies-billing-terms"
      },
      {
        "title": "Fireflies Terms of Service",
        "href": "https://fireflies.ai/terms-of-service"
      },
      {
        "title": "Fireflies Privacy Policy",
        "href": "https://fireflies.ai/privacy-policy"
      }
    ],
    "checked": checked
  },
  "otter-ai": {
    "slug": "otter-ai",
    "kind": "Transcripción de reuniones",
    "does": "Transcribe y resume reuniones y audios, y se conecta a Zoom, MS Teams y Google Meet para tomar y compartir notas.",
    "forWho": [
      "Equipos que quieren notas automáticas de reuniones con un plan gratuito.",
      "Estudiantes y docentes con correo .edu: la FAQ menciona un 20% de descuento en Pro para cuentas individuales."
    ],
    "notFor": [
      "Usos comerciales o flujos de transcripción de pago: los términos (sección 11(c)) lo prohíben.",
      "Organizaciones que necesiten HIPAA sin coste extra: aparece como add-on en Enterprise."
    ],
    "useCases": [
      "Notas y resúmenes automáticos de reuniones de Zoom, Meet o Teams.",
      "Transcripción de archivos de audio o vídeo importados.",
      "Chat de IA sobre reuniones y sincronización de notas con Salesforce o HubSpot en planes Pro y superiores."
    ],
    "plans": [
      {
        "name": "Basic",
        "usd": 0,
        "period": "gratis",
        "note": "300 minutos mensuales de transcripción por usuario; 3 importaciones de archivos de por vida."
      },
      {
        "name": "Pro",
        "usd": 8.33,
        "period": "por usuario y mes, facturado anualmente",
        "note": "Mensual publicado: 16.99 por usuario y mes. La página muestra además una promoción limitada."
      },
      {
        "name": "Business",
        "usd": 19.99,
        "period": "por usuario y mes, facturado anualmente",
        "note": "Mensual publicado: 30 por usuario y mes; la página muestra una promoción de 24 con 20% durante 3 meses o más."
      }
    ],
    "priceNote": "Precios publicados en USD por usuario y mes, mensuales o anuales; los términos (sección 4.2) indican que los importes incluyen impuestos aplicables.",
    "free": [
      "300 minutos mensuales de transcripción por usuario; 3 importaciones de archivos de por vida.",
      "Historial de 25 conversaciones, 30 minutos máximo por conversación y 5 términos de vocabulario.",
      "Chat de IA: 20 consultas mensuales por usuario (3 por conversación)."
    ],
    "paid": [
      "Pro: 1.200 minutos mensuales por usuario, hasta 90 minutos por reunión, 10 importaciones mensuales y almacenamiento ilimitado.",
      "Business: transcripción de reuniones ilimitada, hasta 4 horas por reunión, 6.000 minutos de archivos por usuario y 3 reuniones simultáneas."
    ],
    "spanish": "La página lista 17 idiomas de transcripción con IA, incluido Spanish. La interfaz en español no consta.",
    "platforms": "Web, aplicaciones para iOS y Android, aplicación de escritorio para Mac y Windows, y extensión de Chrome, según la página de precios.",
    "privacy": [
      "Entrenamiento: la política indica que se entrena la tecnología propia con «de-identified audio recordings and on transcriptions (which may contain Personal Information)», con base en consentimiento o interés legítimo. No consta un opt-out específico de entrenamiento.",
      "Retención: la política dice que se guarda «for as long as necessary»; no consta un plazo fijo.",
      "Certificaciones: la política no cita SOC 2 ni ISO; la página de precios menciona HIPAA como add-on y cifrado AES-256 para contenido en tiempo real. Derechos: acceso, borrado y oposición (sección 6), y opt-out de venta o publicidad desde el pie de la web."
    ],
    "commercial": [
      "Según la sección 9.3 de los términos, el usuario conserva la titularidad de su contenido, y concede una licencia mundial, no exclusiva y sublicenciable para operar el servicio.",
      "Uso comercial por plan: la sección 5.1 concede una licencia «solely for your personal, non-commercial use» y la sección 11(c) prohíbe usos comerciales directos o indirectos; el texto no distingue por plan."
    ],
    "strengths": [
      "Plan gratuito con transcripción en vivo y reuniones de Zoom, Teams y Meet, según la página de precios.",
      "Transcripción con IA en 17 idiomas, incluido español, según la página de precios."
    ],
    "limits": [
      "Basic limita a 300 minutos al mes, 30 minutos por conversación y 25 conversaciones recientes.",
      "Los términos (sección 16) no garantizan la exactitud de las transcripciones."
    ],
    "alternatives": [],
    "specifics": [
      {
        "label": "Minutos u horas por plan",
        "value": "Basic 300 min/mes por usuario; Pro 1.200 min/mes; Business con grabaciones ilimitadas, 6.000 min/usuario de archivos y hasta 4 h por reunión."
      },
      {
        "label": "Idiomas de transcripción",
        "value": "17 idiomas con IA, incluido español; el resto de la lista no consta."
      },
      {
        "label": "Integraciones",
        "value": "Zoom, MS Teams y Google Meet en todos los planes; Salesforce, HubSpot y Zapier desde Pro."
      },
      {
        "label": "Quién ve y retiene",
        "value": "Retención «for as long as necessary» sin plazo fijo; en Business la organización controla los datos (términos, sección 3.2)."
      },
      {
        "label": "Consentimiento",
        "value": "Los términos (sección 9.2) hacen responsable al usuario de avisar y obtener el consentimiento."
      },
      {
        "label": "Entrenamiento y almacenamiento",
        "value": "La política indica entrenamiento con grabaciones y transcripciones desidentificadas; almacenamiento ilimitado desde Pro."
      }
    ],
    "verdict": "Si tu caso es tomar notas de reuniones con un plan gratuito, Basic puede bastar para probar. Si necesitas más horas o integración con CRM, mira Pro o Business. Si te preocupa el entrenamiento con tus grabaciones, revisa la política antes de subir contenido sensible.",
    "pending": [
      "Opt-out específico del entrenamiento con IA; plazo de retención; certificaciones SOC 2 o ISO (no citadas en la política leída); precio de Enterprise (a medida); interfaz en español"
    ],
    "sources": [
      {
        "title": "Otter.ai Pricing",
        "href": "https://otter.ai/pricing"
      },
      {
        "title": "Otter.ai Privacy Policy",
        "href": "https://otter.ai/privacy-policy"
      },
      {
        "title": "Otter.ai Terms of Service",
        "href": "https://otter.ai/terms-of-service"
      }
    ],
    "checked": checked
  },
  "beautiful-ai": {
    "slug": "beautiful-ai",
    "corrected": { "date": "2026-12-22", "scope": "titularidad y uso comercial releídos en las condiciones (revisión del 22 de agosto de 2025): se separa la licencia del servicio de los derechos sobre la presentación" },
    "kind": "Presentaciones con IA",
    "does": "Crea y edita presentaciones con IA y diseño automático (Smart Slides), con temas de marca y uso compartido en el plan Team.",
    "forWho": [
      "Profesionales que preparan presentaciones con plantillas y marca propia.",
      "Equipos de 2 a 20 personas que editan juntos y comparten bibliotecas de activos."
    ],
    "notFor": [
      "Quien necesite un plan gratuito permanente: la web ofrece una prueba de 14 días con tarjeta.",
      "Organizaciones de más de 20 puestos sin contacto comercial: Enterprise es a medida."
    ],
    "useCases": [
      "Presentación para clientes con temas de marca (Pro o Team).",
      "Diapositivas de informes con datos enlazados a gráficos y tablas (Team).",
      "Traducción de diapositivas bajo demanda (Team)."
    ],
    "plans": [
      {
        "name": "Pro (facturado anualmente)",
        "usd": 14.5,
        "period": "por mes, facturado anualmente",
        "note": "Individual. Prueba de 14 días con tarjeta."
      },
      {
        "name": "Pro (proyecto puntual, facturado mensualmente)",
        "usd": 45,
        "period": "mensual",
        "note": "Para una presentación puntual; la página indica «Everything in Pro plan (billed monthly)»."
      },
      {
        "name": "Team",
        "usd": 40,
        "period": "por usuario y mes, facturado anualmente",
        "note": "Facturado mensualmente: 50 por usuario y mes. Para 2 a 20 puestos."
      }
    ],
    "priceNote": "Precios publicados con símbolo $ por usuario y mes, anuales o mensuales; los términos (sección 4.3) indican que los impuestos los paga el cliente.",
    "free": [
      "Prueba de 14 días de Pro o Team con acceso completo; requiere tarjeta.",
      "No consta plan gratuito permanente en las páginas leídas.",
      "Un año gratis para estudiantes con correo .edu válido (FAQ de precios)."
    ],
    "paid": [
      "Pro: diapositivas ilimitadas con IA, más de 300 diseños Smart Slide e importación de PowerPoint (FAQ).",
      "Team: edición colaborativa en tiempo real, biblioteca compartida, analítica de visualización y traducción bajo demanda (página de precios)."
    ],
    "spanish": "Interfaz en español no consta. El plan Team indica crear presentaciones en más de 100 idiomas.",
    "platforms": "Aplicación de escritorio, plataforma web y reproductor de escritorio (Desktop Player), según la FAQ y la página de precios.",
    "privacy": [
      "Entrenamiento: la sección 2.6 de los términos prohíbe al cliente usar los resultados para entrenar modelos; no consta una cláusula de entrenamiento con datos de clientes en las páginas leídas.",
      "Retención: la política no fija plazos; los términos (sección 6.3(c), según resumen) indican que los datos de presentación se borran no antes de 14 días tras la terminación.",
      "Certificaciones: la política no las cita; la página de precios lista CCPA, PCI, SOC 2 Type II y GDPR para Enterprise. Opt-out: solo para cookies y comunicaciones de marketing; no hay opt-out de entrenamiento descrito."
    ],
    "commercial": [
      "Según la sección 5.2 de los términos, el cliente conserva sus derechos sobre sus datos y sobre el «Output based specifically on Customer Content».",
      "La sección 2.2 limita la licencia del servicio a «internal business or personal, non-commercial purposes», sin distinguir plan; la 5.2 cede el uso de los recursos incluidos en tus presentaciones sin ese límite. El uso comercial de una presentación terminada no queda claro: pregúntalo antes de venderla."
    ],
    "strengths": [
      "Más de 300 diseños Smart Slide y ajuste automático de diseño (FAQ).",
      "Plan Team con edición colaborativa, control de permisos y analítica de visualización (página de precios).",
      "Certificaciones SOC 2 Type II y GDPR citadas para Enterprise (página de precios)."
    ],
    "limits": [
      "Las mensualidades no son reembolsables; las anuales solo pueden tener reembolso parcial si se pide en 24 horas (FAQ).",
      "Sin plan gratuito permanente; la prueba de 14 días requiere tarjeta.",
      "Los términos (sección 2.6) indican que el cliente debe verificar la exactitud del resultado de la IA."
    ],
    "alternatives": [],
    "specifics": [
      {
        "label": "Exportación",
        "value": "La tabla de distribución lista PDF y PowerPoint editable; las marcas por plan no se leen en el texto. La FAQ menciona importación y exportación de PowerPoint en Pro."
      },
      {
        "label": "Plantillas",
        "value": "Más de 300 Smart Slide en Pro; biblioteca de plantillas de espacio de trabajo en Team y Enterprise (tabla de planes)."
      },
      {
        "label": "Colaboración",
        "value": "Edición en tiempo real, permisos y analítica de visualización en Team; SSO y SCIM en Enterprise."
      },
      {
        "label": "Puestos",
        "value": "Pro para 1 usuario; Team de 2 a 20; Enterprise sin límite publicado."
      },
      {
        "label": "Idiomas",
        "value": "Crear presentaciones en más de 100 idiomas y traducción bajo demanda en Team."
      }
    ],
    "verdict": "Si tu caso es una presentación puntual, la opción mensual de $45 evita un compromiso anual. Si trabajas con 2 a 20 personas que comparten plantillas, el plan Team encaja. Si necesitas SSO o SCIM, el caso es Enterprise, con precio a medida.",
    "pending": [
      "Plan gratuito permanente (no consta); interfaz en español; marcas por plan de exportación PDF y PowerPoint; cláusula de entrenamiento con datos de clientes; SOC 2 para Team"
    ],
    "sources": [
      {
        "title": "Beautiful.ai Pricing",
        "href": "https://www.beautiful.ai/pricing"
      },
      {
        "title": "Beautiful.ai Terms of Service",
        "href": "https://www.beautiful.ai/terms-of-service"
      },
      {
        "title": "Beautiful.ai Privacy Policy",
        "href": "https://www.beautiful.ai/privacy-policy"
      }
    ],
    "checked": checked
  },
  "magicschool": {
    "slug": "magicschool",
    "kind": "IA para educación",
    "does": "Plataforma de IA para docentes con más de 80 herramientas de planificación, cuestionarios y retroalimentación de escritura; también ofrece herramientas para alumnado.",
    "forWho": [
      "Docentes individuales que quieren planificar clases, rúbricas o cuestionarios.",
      "Distritos y centros que buscan integración con SIS/LMS, SSO y acuerdo de tratamiento de datos (plan Enterprise a medida)."
    ],
    "notFor": [
      "Usos fuera del ámbito docente: los términos indican que los servicios no son para uso personal.",
      "Centros que quieran introducir datos de alumnos sin acuerdo de tratamiento: los términos desaconsejan hacerlo sin DPA."
    ],
    "useCases": [
      "Planificación de clases y generación de rúbricas con herramientas para docentes.",
      "Cuestionarios y retroalimentación de redacciones por lotes (Quizzes, Class Writing Feedback).",
      "Salas de estudiantes con herramientas y objetivos de aprendizaje (Student Rooms)."
    ],
    "plans": [
      {
        "name": "Free",
        "usd": 0,
        "period": "sin fecha de caducidad indicada",
        "note": "Para docentes individuales. La tabla no indica la moneda del plan gratuito."
      },
      {
        "name": "Plus",
        "usd": 8.33,
        "period": "por usuario y mes, facturado anualmente",
        "note": "Mensual: 12.99 USD por usuario y mes. La FAQ indica 99,96 USD al año en facturación anual."
      }
    ],
    "priceNote": "Plus en USD por usuario y mes, anual o mensual; la página no menciona impuestos y el plan gratuito no indica moneda.",
    "free": [
      "Más de 80 herramientas para docentes, chatbot Raina, cuestionarios y retroalimentación de escritura en clase (página de precios).",
      "Soporte básico y desarrollo profesional básico (página de precios).",
      "Límites concretos no constan; la página no los cifra."
    ],
    "paid": [
      "Plus: generaciones, historial de resultados y edición ilimitados; más de 50 herramientas para alumnado; analítica de aprendizaje del alumno.",
      "Enterprise: precio a medida, con acuerdo de tratamiento de datos personalizado, SSO, integraciones SIS/LMS y panel de datos."
    ],
    "spanish": "No consta. El centro de ayuda tiene versión en español, pero la interfaz del producto en español no consta.",
    "platforms": "Plataforma web, extensiones de navegador y, en Enterprise, integración con LMS, según los términos y la página de precios.",
    "privacy": [
      "Entrenamiento: la política para menores indica que no se usan datos de alumnos para entrenar modelos de IA con fines generales o comerciales; los proveedores de IA tienen prohibido entrenar con datos de clientes (términos).",
      "Retención: según el resumen extraído de la política para alumnos, los datos se eliminan o devuelven en 60 días tras terminar el contrato, con certificado si se pide.",
      "Certificaciones citadas: FERPA, COPPA (iKeepSafe Safe Harbor), SOC 2, GDPR, Ed Law 2-D, 1EdTech y Common Sense Privacy. Opt-out: los padres deben pedirlo a la escuela, que controla los datos del menor."
    ],
    "commercial": [
      "Según la sección 3.2 de los términos, MagicSchool no reclama la propiedad de «Your Content»; el usuario conserva sus derechos sobre su contenido.",
      "Uso comercial por plan: la sección 1.3(a) prohíbe «commercially exploit any of the Services»; los términos no distinguen por plan."
    ],
    "strengths": [
      "Certificaciones de privacidad citadas en su página de privacidad (FERPA, COPPA, SOC 2, GDPR).",
      "Plan gratuito permanente para docentes individuales, según la página de precios.",
      "Compromisos publicados de no entrenar modelos con datos de alumnos (política para menores)."
    ],
    "limits": [
      "Límites concretos del plan gratuito: no constan.",
      "Enterprise sin importes publicados; requiere contacto comercial.",
      "La página de precios enlaza funciones con fin de vista previa el 30 de junio de 2026; no se verificó su estado actual."
    ],
    "alternatives": [],
    "specifics": [
      {
        "label": "Precio para docentes y centros",
        "value": "Docentes: gratis y Plus 8.33 USD por usuario y mes (anual) o 12.99 (mensual). Centros: Enterprise a medida, sin importes."
      },
      {
        "label": "Cumplimiento",
        "value": "FERPA, COPPA, SOC 2, GDPR y Ed Law 2-D citados en su página de privacidad; DPA personalizado en Enterprise."
      },
      {
        "label": "Edad del alumnado",
        "value": "La política para menores aplica a menores de 13 años en EE. UU. y, en otras jurisdicciones, a menores de 18; no consta edad mínima general."
      },
      {
        "label": "Qué ve el estudiante",
        "value": "Docentes y otros alumnos del mismo centro pueden ver la información del alumno si la escuela activa esas funciones."
      },
      {
        "label": "Entrenamiento con datos de alumnos",
        "value": "La política dice que no se usan datos de alumnos para entrenar modelos de IA con fines generales o comerciales."
      },
      {
        "label": "Control del centro",
        "value": "El centro gestiona el acceso, la eliminación y la configuración de herramientas; Enterprise añade panel de control."
      }
    ],
    "verdict": "Si tu caso es un docente que prueba herramientas para clase, el plan gratuito o Plus puede encajar sin tratar datos de alumnos. Si tu caso es un distrito o centro, la ficha no tiene precio: revisa Enterprise y el acuerdo de tratamiento de datos. Si quieres que los alumnos usen la herramienta, revisa antes la política de datos de alumnos.",
    "pending": [
      "Límites del plan gratuito; importe de Enterprise; interfaz en español; edad mínima general; moneda del plan gratuito; el final de la política de alumnos se leyó como resumen extraído (retención de 60 días y controles por rol)"
    ],
    "sources": [
      {
        "title": "MagicSchool Pricing",
        "href": "https://www.magicschool.ai/pricing"
      },
      {
        "title": "MagicSchool AI Data Privacy",
        "href": "https://www.magicschool.ai/privacy"
      },
      {
        "title": "MagicSchool Student Data Policy",
        "href": "https://www.magicschool.ai/privacy-security/student-data-policy"
      },
      {
        "title": "MagicSchool Terms of Service",
        "href": "https://www.magicschool.ai/privacy-security/terms-of-service"
      },
      {
        "title": "MagicSchool Help Center",
        "href": "https://help.magicschool.ai/en/"
      }
    ],
    "checked": checked
  },
  "grammarly": {
    "slug": "grammarly",
    "kind": "Corrector y asistente de escritura",
    "does": "Revisa ortografía, gramática, claridad y tono del texto del usuario, y ofrece un asistente de IA que genera texto a partir de prompts. Funciona en navegador, escritorio, móvil y Google Docs.",
    "forWho": [
      "Personas que escriben mucho en inglés o español y quieren revisión en tiempo real.",
      "Equipos que necesitan una guía de estilo y tonos de marca compartidos (plan Pro, con límites de uno por función)."
    ],
    "notFor": [
      "Quien necesite un generador de textos largos o de contenido a gran escala.",
      "Quien necesite un contrato de empresa: el plan Enterprise es a consulta con ventas."
    ],
    "useCases": [
      "Revisar correos y mensajes antes de enviarlos.",
      "Reescribir frases o párrafos en español, inglés, francés, alemán, portugués o italiano (funciones de pago).",
      "Comprobar textos con el detector de texto generado por IA y el de plagio (plan Pro)."
    ],
    "plans": [
      {
        "name": "Free",
        "eur": 0,
        "period": "mes",
        "note": "100 prompts de IA al mes"
      },
      {
        "name": "Pro",
        "eur": 12,
        "note": "Periodo de facturación no visible en la extracción; prueba de 14 días; 2.000 prompts de IA por miembro al mes"
      }
    ],
    "priceNote": "Importes publicados en EUR en la sesión leída; los precios excluyen impuestos según los Términos (cláusula 8.5), y el periodo del plan Pro no consta en la extracción.",
    "free": [
      "100 prompts de IA al mes en el plan Free.",
      "Corrección ortográfica y gramatical básica en los idiomas soportados.",
      "Sugerencias avanzadas («azules») limitadas a 3 al día, según la página de idiomas."
    ],
    "paid": [
      "Pro: 2.000 prompts de IA por miembro al mes, reescritura de frases, ajuste de tono y detección de plagio y de texto generado por IA.",
      "Pro: 1 guía de estilo, 1 tono de marca y 2 grupos de usuarios, según la tabla de planes."
    ],
    "spanish": "Español en tres variantes (España, México y Argentina) para corrección básica en todos los planes; sugerencias avanzadas, reescritura de párrafos y traducción son de pago. Interfaz en español: no consta.",
    "platforms": "Navegador (Chrome, Safari, Firefox, Edge), Windows, Mac, Microsoft Office, Google Docs, iPhone, iPad y Android, según la lista de descargas de la página.",
    "privacy": [
      "Entrenamiento: la política de privacidad indica que el usuario puede decidir en los ajustes de la cuenta si Superhuman usa su contenido para entrenar modelos de IA.",
      "Retención: la política dice que se conservan los datos «mientras sea necesario» y no fija plazos concretos.",
      "Certificación: la página de planes cita el informe SOC 2 (Type 2)."
    ],
    "commercial": [
      "Derechos: según la cláusula 7.1, el usuario posee «all right, title, and interest» sobre su User Content, que la cláusula 4.1 extiende a los Inputs y Outputs de IA.",
      "Uso comercial por plan: los Términos no lo distinguen por plan; el plan Enterprise se rige por el Customer Business Agreement."
    ],
    "strengths": [
      "Revisión en tiempo real en más de 20 idiomas, con tres variantes de español.",
      "Plan gratuito con corrección básica y generación de IA limitada.",
      "Detección de plagio y de texto generado por IA incluida en el plan Pro, según la tabla de planes."
    ],
    "limits": [
      "El plan Free tiene 100 prompts de IA al mes y 3 sugerencias avanzadas al día.",
      "Grammarly no distingue variantes regionales del español, según su página de idiomas.",
      "Según la cláusula 10.2, los resultados de IA se entregan «AS IS» sin garantía de exactitud."
    ],
    "alternatives": [],
    "specifics": [
      {
        "label": "Idiomas soportados",
        "value": "Más de 20 idiomas, incluido español en tres variantes; sugerencias avanzadas en español son de pago."
      },
      {
        "label": "Límite de prompts de IA",
        "value": "Free: 100 al mes; Pro: 2.000 por miembro al mes; Enterprise: ilimitados."
      },
      {
        "label": "Guía de estilo y tonos de marca",
        "value": "Pro: 1 de cada; Enterprise: ilimitados."
      },
      {
        "label": "Plagio y detector de IA",
        "value": "Incluidos en Pro, no en Free."
      },
      {
        "label": "Integraciones",
        "value": "Extensión de navegador, Word/Office, Google Docs y apps móviles."
      },
      {
        "label": "Entrenamiento y retención",
        "value": "Control de entrenamiento en la cuenta; sin plazos de retención publicados."
      }
    ],
    "verdict": "Si tu caso es corregir y pulir textos propios en español o inglés, la herramienta encaja. Si necesitas generar textos largos desde cero, conviene valorar una herramienta de redacción con IA. Si necesitas un plan de empresa, pide presupuesto a ventas.",
    "pending": [
      "Periodo de facturación del Pro no visible en la extracción",
      "Interfaz en español: no consta",
      "Centro de ayuda (support.grammarly.com) no leído",
      "La URL grammarly.com/privacy-policy redirige a superhuman.com/legal/privacy-policy (leída en esa URL)",
      "Plazos de retención: no consta",
      "Precios solo en EUR en la sesión leída"
    ],
    "sources": [
      {
        "title": "Grammarly - Plans and Pricing",
        "href": "https://www.grammarly.com/plans"
      },
      {
        "title": "Grammarly - Terms of Service (efectivos 29 oct 2025)",
        "href": "https://www.grammarly.com/terms"
      },
      {
        "title": "Grammarly - Languages",
        "href": "https://www.grammarly.com/languages"
      },
      {
        "title": "Superhuman - Privacy Policy (destino de redirección desde grammarly.com)",
        "href": "https://superhuman.com/legal/privacy-policy"
      }
    ],
    "checked": checked
  },
  "jasper-ai": {
    "slug": "jasper-ai",
    "kind": "Plataforma de contenido para marketing",
    "does": "Genera y edita textos e imágenes de marketing con IA, con voz de marca, guías de estilo y un editor de documentos. Está orientada a equipos de marketing.",
    "forWho": [
      "Equipos de marketing que quieren mantener voz de marca y guía de estilo en todos los canales.",
      "Agencias o marketers que gestionan varias marcas (Pro incluye 2 voces de marca; Business, voces ilimitadas)."
    ],
    "notFor": [
      "Quien busque un plan gratuito permanente: solo hay prueba de 7 días.",
      "Quien necesite interfaz o soporte claramente en español: no consta."
    ],
    "useCases": [
      "Generar entradas de blog, correos y textos para redes con voz de marca.",
      "Reescribir o adaptar un texto a otro tono o canal desde el editor.",
      "Generar, editar o quitar el fondo de imágenes de campaña (funciones listadas en la página de precios)."
    ],
    "plans": [
      {
        "name": "Pro (mensual)",
        "usd": 69,
        "period": "mes por puesto",
        "note": "Facturación mensual sin compromiso"
      },
      {
        "name": "Pro (anual)",
        "usd": 59,
        "period": "mes por puesto, facturado anualmente",
        "note": "Compromiso de 12 meses; ahorro aproximado del 20%"
      }
    ],
    "priceNote": "Importes en USD por puesto, según la página de precios y su FAQ; impuestos no mencionados (no consta), y el plan Business es a medida.",
    "free": [
      "No hay plan gratuito en la página de precios.",
      "Prueba gratuita de 7 días del plan Pro, según la página de precios."
    ],
    "paid": [
      "Pro: 1 puesto incluido; más usuarios requieren contacto con ventas, según la FAQ; 2 voces de marca, 5 activos de conocimiento y 3 audiencias.",
      "Business: precio a medida, con agentes avanzados, API, SSO y controles de administración."
    ],
    "spanish": "No consta. La página indica «30+ Languages» para crear o reutilizar contenido, pero no nombra el español.",
    "platforms": "Aplicación web; extensión para Chrome y Edge; integraciones listadas con Google Docs, Slack, Webflow y API, según la página.",
    "privacy": [
      "Entrenamiento: la FAQ de precios dice que Jasper «does not use your data to train AI models», pero la cláusula 3a de los Términos concede una licencia para «improving artificial intelligence models». Hay contradicción que conviene verificar.",
      "Retención: la Política de privacidad no fija plazos concretos y no consta un opt-out de entrenamiento.",
      "Certificaciones: la FAQ de precios cita SOC 2 Tipo II, GDPR, CCPA, datos alojados en EE. UU., TLS 1.2 o superior y AES-256."
    ],
    "commercial": [
      "Derechos: la cláusula 3a dice «We claim no ownership rights over Customer Property», y la cláusula 1 incluye el Output dentro de Customer Property.",
      "Uso comercial por plan: los Términos aplican a los planes Creator y Pro sin distinguir usos comerciales; Business se rige por su propio SaaS Agreement."
    ],
    "strengths": [
      "Voz de marca, guía de estilo y base de conocimiento como partes del producto, según la página.",
      "Plan Business con SSO SAML 2.0 y registro de auditoría de IA, según la FAQ.",
      "Certificación SOC 2 Tipo II citada en la FAQ."
    ],
    "limits": [
      "Sin plan gratuito; solo prueba de 7 días.",
      "Pro limita voces de marca (2), activos de conocimiento (5) y audiencias (3).",
      "Las tarifas de créditos para Agentes y GEO en Business están en otra URL (credits-rate-card) que no se leyó."
    ],
    "alternatives": [],
    "specifics": [
      {
        "label": "Idiomas",
        "value": "«30+ Languages» sin nombrar el español."
      },
      {
        "label": "Límites por plan",
        "value": "Pro: 2 voces de marca, 5 activos de conocimiento, 3 audiencias; Business: ilimitados."
      },
      {
        "label": "Voz de marca y guías",
        "value": "Incluidas; Business con guía de estilo y voces ilimitadas."
      },
      {
        "label": "Integraciones",
        "value": "Extensión de navegador, Google Docs, Slack, Webflow y API en Business."
      },
      {
        "label": "Entrenamiento y retención",
        "value": "Contradicción entre FAQ y Términos; sin plazos de retención."
      },
      {
        "label": "Precio por puesto",
        "value": "Pro: 59 o 69 USD por puesto; más puestos requieren contacto con ventas."
      }
    ],
    "verdict": "Si tu caso es producir contenido de marketing con voz de marca para un equipo, Pro puede servir para una persona y Business para equipos. Si solo necesitas redactar textos sueltos, un plan más sencillo puede bastar. Si la privacidad es crítica, revisa primero la contradicción sobre entrenamiento.",
    "pending": [
      "Precio del plan Creator no publicado en las páginas leídas",
      "Tarifa de créditos (jasper.ai/credits-rate-card) no leída",
      "Centro de ayuda (help.jasper.ai) no leído",
      "Español no nombrado",
      "Retención y opt-out de entrenamiento: no consta",
      "Contradicción entrenamiento: FAQ frente a cláusula 3a de los Términos"
    ],
    "sources": [
      {
        "title": "Jasper - Plans & Pricing",
        "href": "https://www.jasper.ai/pricing"
      },
      {
        "title": "Jasper - Terms of Service (v4.1, efectiva 30 may 2025)",
        "href": "https://www.jasper.ai/legal/terms"
      },
      {
        "title": "Jasper - Privacy Policy (v2, efectiva 30 may 2025)",
        "href": "https://www.jasper.ai/legal/privacy"
      },
      {
        "title": "Jasper - Legal Information",
        "href": "https://www.jasper.ai/legal"
      }
    ],
    "checked": checked
  },
  "copy-ai": {
    "slug": "copy-ai",
    "kind": "Plataforma de flujos GTM con IA",
    "does": "Crea textos con IA y encadena acciones en flujos de trabajo de ventas y marketing, con créditos de workflow en los planes de pago. La página la presenta como plataforma GTM además de redacción.",
    "forWho": [
      "Equipos de ventas y marketing que quieren automatizar flujos con IA.",
      "Equipos que quieren usar modelos de OpenAI, Anthropic y Gemini desde un mismo espacio (plan Chat)."
    ],
    "notFor": [
      "Quien solo quiere redactar textos sueltos con un coste bajo y sin flujos.",
      "Quien necesite un plan gratuito permanente: no consta."
    ],
    "useCases": [
      "Chat para generar y revisar textos con proyectos de chat ilimitados (plan Chat).",
      "Flujos de trabajo con créditos mensuales para ventas y marketing (Growth, Expansion, Scale).",
      "Integración con sistemas GTM por API (planes Enterprise, según la página)."
    ],
    "plans": [
      {
        "name": "Chat (mensual)",
        "usd": 29,
        "period": "mes, facturado mensualmente",
        "note": "5 puestos; palabras ilimitadas en chat; proyectos de chat ilimitados"
      },
      {
        "name": "Chat (anual)",
        "usd": 24,
        "period": "mes, facturado anualmente",
        "note": "Facturado 288 USD al año; ahorro del 20%"
      },
      {
        "name": "Growth",
        "usd": 1000,
        "period": "mes, facturado anualmente",
        "note": "Facturado 12.000 USD al año; 75 puestos; 20.000 créditos de workflow al mes"
      },
      {
        "name": "Expansion",
        "usd": 2000,
        "period": "mes, facturado anualmente",
        "note": "Facturado 24.000 USD al año; 150 puestos; 45.000 créditos al mes"
      },
      {
        "name": "Scale",
        "usd": 3000,
        "period": "mes, facturado anualmente",
        "note": "Facturado 36.000 USD al año; 200 puestos; 75.000 créditos al mes"
      }
    ],
    "priceNote": "Tarifas en USD según la página de precios y la cláusula 6a de los Términos; los impuestos corren a cargo del cliente, y Enterprise es a medida.",
    "free": [
      "No consta plan gratuito en la página de precios.",
      "Los Términos (cláusula 6d) mencionan pruebas gratuitas sin detallar límites ni plazos."
    ],
    "paid": [
      "Plan Chat: acceso a modelos de OpenAI, Anthropic y Gemini, con palabras ilimitadas en chat.",
      "Growth a Scale: créditos de workflow mensuales y puestos según plan; Enterprise con API y soporte dedicado."
    ],
    "spanish": "No consta. Las páginas leídas no mencionan el español.",
    "platforms": "Aplicación web y API en planes Enterprise, con integraciones con sistemas de ventas y CRM según la página. Móvil y escritorio: no constan.",
    "privacy": [
      "Entrenamiento: el aviso de privacidad no dice si se entrena con el contenido; la cláusula 7b concede una licencia perpetua para usarlo en «providing, operating, securing, and improving» los servicios. No consta opt-out.",
      "Retención: el aviso no fija plazos y dice que se conserva la información «as long as you use the Services».",
      "Certificaciones: el aviso cita el EU-U.S. Data Privacy Framework; SOC 2 no verificado en las páginas leídas."
    ],
    "commercial": [
      "Derechos: la cláusula 17a dice que OpenAI LLC «exclusively owns all right, title and interest» en el Generated Content y que Copy.ai no reclama propiedad; la 7e concede licencia para uso en «lawful business purposes».",
      "Uso comercial por plan: la cláusula 7e no distingue por plan. Los Términos están fechados el 12 de octubre de 2023."
    ],
    "strengths": [
      "Flujos de trabajo y tablas para automatizar procesos de ventas y marketing, según la página.",
      "Precios publicados en USD para los planes Chat a Scale.",
      "Plan Chat con palabras ilimitadas en chat y proyectos ilimitados."
    ],
    "limits": [
      "Los créditos de workflow dependen de los pasos y del contenido generado; cada ejecución muestra su coste.",
      "Términos y aviso de privacidad fechados en 2023; pueden no reflejar el producto actual.",
      "La cláusula 17a atribuye a OpenAI la titularidad del Generated Content, lo que conviene revisar antes de un uso comercial."
    ],
    "alternatives": [],
    "specifics": [
      {
        "label": "Idiomas",
        "value": "No consta el español en las páginas leídas."
      },
      {
        "label": "Puestos y créditos por plan",
        "value": "Chat 5 puestos; Growth 75 y 20.000 créditos; Expansion 150 y 45.000; Scale 200 y 75.000."
      },
      {
        "label": "Uso comercial",
        "value": "Licencia para uso comercial en la cláusula 7e; titularidad del Generated Content en 17a."
      },
      {
        "label": "Entrenamiento y retención",
        "value": "Licencia amplia en 7b; sin plazos de retención ni opt-out."
      },
      {
        "label": "Precio por puesto",
        "value": "Chat: 29 USD al mes por puesto, con 5 puestos; planes superiores por volumen de créditos."
      }
    ],
    "verdict": "Si tu caso es automatizar flujos de ventas y marketing con créditos, Copy.ai encaja. Si solo necesitas redactar con poco volumen, el plan Chat puede bastar. Si necesitas garantías contractuales claras sobre el contenido, revisa antes la cláusula 17a.",
    "pending": [
      "Español no consta",
      "Plan gratuito no consta",
      "Centro de ayuda (support.fullcast.com/copy-ai) no leído",
      "SOC 2 no verificado",
      "Términos y privacidad de 2023",
      "Precio mensual de Growth a Scale no visible",
      "Trust center (trust.copy.ai) no leído"
    ],
    "sources": [
      {
        "title": "Copy.ai - Plans & Pricing",
        "href": "https://www.copy.ai/prices"
      },
      {
        "title": "Copy.ai - Terms of Service (actualizados 12 oct 2023)",
        "href": "https://www.copy.ai/terms-of-service"
      },
      {
        "title": "Copy.ai - Privacy Notice (actualizado 27 nov 2023)",
        "href": "https://www.copy.ai/privacy-notice"
      }
    ],
    "checked": checked
  },
  "writesonic": {
    "slug": "writesonic",
    "kind": "Plataforma de visibilidad en IA y SEO",
    "does": "Mide cómo aparece una marca en respuestas de ChatGPT, Gemini y Google AI Overviews, y genera artículos y auditorías de sitio para corregir los fallos detectados. Las páginas leídas describen un producto de visibilidad más que un redactor.",
    "forWho": [
      "Equipos de marketing y SEO que quieren medir su visibilidad en buscadores con IA.",
      "Agencias que gestionan varias marcas (plan Growth con 3 usuarios; Enterprise a medida)."
    ],
    "notFor": [
      "Quien busque solo un redactor de textos sin análisis de visibilidad: no se encontró ese producto en las páginas leídas.",
      "Quien necesite un plan gratuito: solo hay prueba de 7 días."
    ],
    "useCases": [
      "Ver qué prompts recomiendan a competidores en lugar de la marca y priorizar acciones.",
      "Generar artículos con IA para SEO: 15 al mes en Starter, 25 en Basic y 50 en Growth.",
      "Auditar sitios: 10, 20 o 50 auditorías al mes según plan."
    ],
    "plans": [
      {
        "name": "Starter",
        "usd": 79,
        "period": "mes, facturado anualmente",
        "note": "1 usuario; 1 proyecto; 15 artículos IA al mes; 50 prompts seguidos"
      },
      {
        "name": "Basic",
        "usd": 199,
        "period": "mes, facturado anualmente",
        "note": "2 usuarios; 1 proyecto; 25 artículos IA al mes; 100 prompts seguidos"
      },
      {
        "name": "Growth",
        "usd": 399,
        "period": "mes, facturado anualmente",
        "note": "3 usuarios; 2 proyectos; 50 artículos IA al mes; 200 prompts seguidos"
      }
    ],
    "priceNote": "Importes publicados con el símbolo «$», sin código de moneda explícito en las páginas leídas; facturación anual con 20% de ahorro, y los impuestos corren a cargo del cliente según los Términos (cláusula 12.5).",
    "free": [
      "No hay plan gratuito; prueba gratuita de 7 días según la página de precios.",
      "Starter incluye 10 ejecuciones de prueba de agentes de flujo de trabajo (no es plan gratuito)."
    ],
    "paid": [
      "Growth: análisis de sentimiento, Action Center con acciones limitadas, agentes de flujo de trabajo (100 ejecuciones de prueba) y 2 proyectos.",
      "Enterprise: precio a medida, con SSO/SAML, SOC 2 Tipo II, HIPAA y GDPR según la página de precios."
    ],
    "spanish": "No consta. Las páginas leídas indican mercados por idioma y país (1 en Starter a Growth) sin nombrar el español.",
    "platforms": "Aplicación web con integraciones de Google Search Console, WordPress y Google Keyword Planner, según la tabla de planes.",
    "privacy": [
      "Entrenamiento: la Política (13 may 2026) dice que no usan datos del cliente para entrenar modelos generales; la cláusula 6.4 de los Términos solo prevé entrenamiento con un programa optativo.",
      "Retención: los datos del cliente se conservan hasta 30 días tras borrar la cuenta; registros de facturación 7 años y registros de seguridad 1 año.",
      "Certificaciones: SOC 2 Tipo 2 según la Política (sección 8); Enterprise cita SOC 2 Tipo II, HIPAA y GDPR. Opt-out: no consta un opt-out de entrenamiento, porque el entrenamiento requiere opt-in."
    ],
    "commercial": [
      "Derechos: la cláusula 6.2 dice que el cliente «owns all right, title, and interest in Outputs», sujeto a derechos de terceros y a los proveedores de modelos.",
      "Uso comercial por plan: el acceso se concede para «internal business purposes» (cláusula 3) y la cláusula 6.7 deja al cliente el cumplimiento de la publicidad y otros usos regulados. No distingue por plan."
    ],
    "strengths": [
      "La Política declara no usar datos del cliente para entrenar modelos generales.",
      "Certificación SOC 2 Tipo 2 citada en la Política.",
      "Propiedad del Output asignada al cliente en la cláusula 6.2 de los Términos."
    ],
    "limits": [
      "Sin plan gratuito; solo prueba de 7 días.",
      "Límites por plan en prompts, respuestas diarias, artículos, auditorías y usuarios; Enterprise es a medida.",
      "La cláusula 6.3 advierte que los Outputs pueden ser inexactos y que el cliente debe revisarlos antes de usarlos."
    ],
    "alternatives": [],
    "specifics": [
      {
        "label": "Idiomas",
        "value": "No consta el español; 1 mercado (idioma y país) en Starter a Growth."
      },
      {
        "label": "Límites por plan",
        "value": "Prompts 50, 100 o 200; respuestas diarias 150, 300 o 600; artículos 15, 25 o 50; auditorías 10, 20 o 50."
      },
      {
        "label": "Voz de marca",
        "value": "1 estilo en Starter, 5 en Basic, 10 en Growth; a medida en Enterprise."
      },
      {
        "label": "Integraciones",
        "value": "Google Search Console, WordPress y Google Keyword Planner; GA4 y Looker Studio solo en Enterprise."
      },
      {
        "label": "Entrenamiento y retención",
        "value": "No entrenamiento con datos del cliente; datos tras borrado hasta 30 días."
      },
      {
        "label": "Precio por puesto",
        "value": "Starter sin usuarios adicionales; el resto de cifras por usuario no se verificaron (ver pending)."
      }
    ],
    "verdict": "Si tu caso es medir y mejorar la visibilidad de tu marca en buscadores con IA, los planes Starter a Growth encajan. Si solo necesitas redactar textos sueltos, esta página no muestra un plan de escritura. Si necesitas SSO, HIPAA o uso a escala, pide presupuesto a ventas.",
    "pending": [
      "Moneda: el símbolo «$» sin código explícito",
      "Precio mensual sin compromiso no visible",
      "El precio de usuario adicional (50 USD por usuario al mes) aparece solo en el resumen de la extracción, sin verificar",
      "Producto de redacción pura no encontrado en las páginas leídas",
      "Español: no consta",
      "Documentación (docs.writesonic.com) no leída",
      "La URL writesonic.com/terms-of-service devolvió 404; se leyó writesonic.com/legal/terms"
    ],
    "sources": [
      {
        "title": "Writesonic - Plans & Pricing",
        "href": "https://writesonic.com/pricing"
      },
      {
        "title": "Writesonic - Terms of Service (actualizados 12 may 2026)",
        "href": "https://writesonic.com/legal/terms"
      },
      {
        "title": "Writesonic - Privacy Policy (actualizada 13 may 2026)",
        "href": "https://writesonic.com/privacy-policy"
      }
    ],
    "checked": checked
  },
};
