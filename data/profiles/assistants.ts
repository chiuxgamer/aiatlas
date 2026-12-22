// Lectura de páginas oficiales el 3 de diciembre de 2026. Análisis documental, sin pruebas propias.
import type { ToolProfile } from "../tool-profiles.ts";
const checked = "2026-12-03";

export const assistantProfiles: Record<string, ToolProfile> = {
  "grok": {
    "slug": "grok",
    "kind": "Modelo de IA y chat",
    "does": "Modelos de xAI disponibles en grok.com y por API (Grok 4.7 para texto y código; también imagen, vídeo y voz). Los planes de consumo y sus límites no se han podido verificar.",
    "forWho": [
      "Desarrolladores que quieren un modelo de texto con precios por token publicados en USD.",
      "Usuarios que buscan un chat de IA; los planes de consumo no se han verificado."
    ],
    "notFor": [
      "Quien necesite planes de consumo con límites publicados (no constan en las páginas leídas).",
      "Quien requiera edad mínima, idioma o garantía de no entrenamiento verificados (no constan)."
    ],
    "useCases": [
      "Generar o revisar código con grok-4.7 mediante la API de Responses.",
      "Búsqueda web o en X dentro de la API (herramientas Web Search y X Search).",
      "Generar imágenes o vídeo con los modelos grok-imagine, con precio por imagen o por segundo."
    ],
    "plans": [
      {
        "name": "API grok-4.7 (prompt < 200k tokens)",
        "usd": 2.0,
        "period": "1M tokens de entrada",
        "note": "Salida 6,00 USD por 1M; caché 0,50 USD por 1M; contexto de 500k. Es precio de API, no de suscripción."
      }
    ],
    "priceNote": "Precios de API en USD por millón de tokens publicados en docs.grok.com; los precios de planes de consumo no constan en las páginas leídas.",
    "free": [
      "No consta límite gratuito en las páginas leídas; grok.com mostró solo la pantalla de inicio.",
      "La documentación de API leída no menciona créditos gratuitos."
    ],
    "paid": [
      "API: grok-4.7 a 2,00 USD por 1M tokens de entrada y 6,00 USD por 1M de salida (prompts < 200k).",
      "Voz: Speech to Text a 0,10 USD/hora (REST); Text to Speech a 15,00 USD por 1M caracteres.",
      "Imagen y vídeo: grok-imagine-image a 0,02 USD por imagen; grok-imagine-video a 0,050 USD por segundo."
    ],
    "spanish": "No consta: las páginas leídas no indican soporte de idioma ni interfaz en español.",
    "platforms": "Web (grok.com) y API REST en api.x.ai/v1; el inicio rápido de la documentación usa el SDK de OpenAI con esa base URL. Apps móviles no verificadas.",
    "privacy": [
      "Entrenamiento: la pantalla de inicio de grok.com dice «This chat won't appear in your history and will not be used to train models.» Aplica a ese chat; la política de privacidad no se pudo leer.",
      "Retención, certificaciones y opt-out de consumo: No consta. Los términos y la privacidad de x.ai devolvieron 403.",
      "Edad mínima: No consta."
    ],
    "commercial": [
      "Derechos sobre lo generado y uso comercial por plan: No consta; x.ai/legal/terms-of-service devolvió 403.",
      "La documentación de API leída no define la propiedad de los outputs."
    ],
    "strengths": [
      "Precios de API por token publicados por modelo, con caché y tramos de contexto.",
      "Herramientas de búsqueda web y en X disponibles para la API según la documentación.",
      "Modelos de imagen, vídeo y voz con precios publicados por unidad."
    ],
    "limits": [
      "Planes de consumo, límites y edad mínima: No consta en las páginas leídas.",
      "Sin acceso a eventos actuales si no se activan las herramientas de búsqueda (según la documentación).",
      "x.ai, x.ai/grok y los términos devolvieron 403; no se pudo leer la web oficial de consumo."
    ],
    "alternatives": [],
    "specifics": [
      {
        "label": "Planes de consumo y límites",
        "value": "No consta en las páginas leídas (SuperGrok y X Premium no verificados)."
      },
      {
        "label": "Modelos",
        "value": "API: grok-4.7, grok-4.3 y grok-4.20; imagen grok-imagine; voz grok-voice-3.0."
      },
      {
        "label": "Entrenamiento y opt-out",
        "value": "Solo consta la frase de grok.com para el chat temporal. Opt-out general: No consta."
      },
      {
        "label": "Edad mínima",
        "value": "No consta."
      },
      {
        "label": "Idioma y país",
        "value": "No consta soporte de español ni disponibilidad por país."
      },
      {
        "label": "Memoria e integraciones",
        "value": "No consta para el chat. La API incluye Web Search y X Search."
      }
    ],
    "verdict": "Si tu caso es integrar un modelo en tu aplicación y pagar por token, la API con precios publicados puede servir. Si buscas un chat de consumo con planes claros, estas páginas no permiten decidir; revisa grok.com y sus términos antes de usarlo con datos sensibles.",
    "pending": [
      "SuperGrok y X Premium: no consta (x.ai y x.ai/grok devolvieron 403)",
      "Términos y privacidad de x.ai: 403",
      "Edad mínima, idioma, memoria y opt-out de entrenamiento: no consta",
      "docs.x.ai redirige a docs.grok.com, que sí se leyó"
    ],
    "sources": [
      {
        "title": "Grok - inicio (grok.com)",
        "href": "https://grok.com/"
      },
      {
        "title": "xAI Docs - Models and pricing (docs.grok.com)",
        "href": "https://docs.grok.com/docs/models"
      },
      {
        "title": "xAI Docs - Get started (docs.grok.com)",
        "href": "https://docs.grok.com/docs/"
      }
    ],
    "checked": checked
  },
  "microsoft-copilot": {
    "slug": "microsoft-copilot",
    "corrected": { "date": "2026-12-22", "scope": "entrenamiento releído: la aplicación de consumo anterior sí puede entrenar con conversaciones y archivos, salvo exclusión; la frase de «no entrena» era de Copilot Chat" },
    "kind": "Asistente de IA de Microsoft",
    "does": "Asistente de IA de Microsoft para chat, búsqueda y creación de contenido, disponible en web, escritorio y móvil. Los planes personales de Microsoft 365 incluyen Copilot con más uso que la versión gratuita.",
    "forWho": [
      "Usuarios particulares que ya usan Word, Excel u Outlook y quieren Copilot dentro de Microsoft 365 personal.",
      "Usuarios que quieren probar un chat de IA gratuito con cuenta de Microsoft."
    ],
    "notFor": [
      "Empresas que necesitan Microsoft 365 Copilot con administración; esa vía es un plan de empresa.",
      "Quien necesite cifras exactas de límites: las páginas no publican números."
    ],
    "useCases": [
      "Redactar, resumir o revisar documentos y correos en Word, Outlook y otras apps de Microsoft 365.",
      "Chat y búsqueda con respuestas y referencias en copilot.com.",
      "Crear imágenes con IA, con más o menos límite según el plan."
    ],
    "plans": [
      {
        "name": "Microsoft 365 Personal (mensual)",
        "eur": 10,
        "period": "mes",
        "note": "Precio habitual; 7 € el primer mes en oferta limitada. Prueba gratuita de 1 mes disponible."
      },
      {
        "name": "Microsoft 365 Personal (anual)",
        "eur": 99,
        "period": "año",
        "note": "Precio habitual; 69 € el primer año en oferta limitada."
      },
      {
        "name": "Microsoft 365 Familia (mensual)",
        "eur": 13,
        "period": "mes",
        "note": "Hasta 6 personas; las funciones de IA son solo para el titular de la suscripción."
      },
      {
        "name": "Microsoft 365 Familia (anual)",
        "eur": 129,
        "period": "año",
        "note": "Hasta 6 personas; las funciones de IA son solo para el titular."
      },
      {
        "name": "Microsoft 365 Premium (mensual)",
        "eur": 22,
        "period": "mes",
        "note": "15 € el primer mes en oferta limitada; incluye IA agéntica y más uso de imagen."
      },
      {
        "name": "Microsoft 365 Premium (anual)",
        "eur": 219,
        "period": "año",
        "note": "149 € el primer año en oferta limitada; hasta 6 personas."
      },
      {
        "name": "Microsoft 365 Pro",
        "eur": 110,
        "period": "mes",
        "note": "Solo facturación mensual; mayores límites de uso y 5 TB."
      }
    ],
    "priceNote": "Precios en EUR de microsoft.com/es-es (España); no consta si incluyen IVA en planes personales. Las ofertas de primer mes o año se renuevan al precio habitual.",
    "free": [
      "Versión gratuita de Copilot con cuenta de Microsoft; algunas funciones tienen límites de uso (copilot.com).",
      "Word, Excel y PowerPoint gratis en la web (copilot.com). No constan cifras de límites."
    ],
    "paid": [
      "Microsoft 365 Personal y Familia: chat de Copilot con más uso que la versión gratuita, según la tabla de planes.",
      "Premium: uso amplio de IA, agentes de investigación y análisis, y 2 TB de almacenamiento.",
      "Pro: mayores límites de uso y 5 TB; solo facturación mensual."
    ],
    "spanish": "Interfaz: copilot.com ofrece Español (España) y Español (México) en su selector de idioma. La lista de idiomas validados para entrada y salida no se leyó.",
    "platforms": "Web (copilot.com), app de escritorio para Windows y Mac, y apps móviles que requieren iOS 26 o posterior y Android 13 o posterior.",
    "privacy": [
      "Entrenamiento: depende de la versión. La FAQ de la aplicación anterior de consumo dice que Microsoft usa tus conversaciones y los archivos que subes para entrenar, salvo ciertas categorías de usuarios o si te excluyes. La FAQ de Copilot Chat, otro producto, dice que no usa prompts ni respuestas para entrenar.",
      "La aplicación de consumo actualizada tiene su propia página de privacidad y controles; las instrucciones de exclusión de esa versión no se leyeron. La FAQ anterior pedía iniciar sesión en la nueva antes del 31 de diciembre de 2026 para conservar los chats.",
      "Certificaciones citadas para consumo: ninguna en las páginas leídas."
    ],
    "commercial": [
      "Derechos sobre lo generado y uso comercial por plan: No consta; los términos de uso enlazados desde copilot.com no se leyeron.",
      "La página de empresa describe protección de datos de empresa (EDP) para licencias de empresa; no regula los outputs de cuentas personales."
    ],
    "strengths": [
      "Planes con precio publicado en EUR para España y prueba gratuita de 1 mes.",
      "Versión gratuita con cuenta de Microsoft y Word, Excel y PowerPoint gratis en la web.",
      "Copilot en Word, Excel, PowerPoint, Outlook, OneNote y Teams en los planes personales."
    ],
    "limits": [
      "Los límites se describen como «más uso» que la versión gratuita, sin cifras publicadas.",
      "Precios publicados solo en EUR para España; no se verificaron precios para otros países.",
      "Algunas funciones varían según plan y región, según la página de planes."
    ],
    "alternatives": [],
    "specifics": [
      {
        "label": "Planes de consumo y límites",
        "value": "Personal 10 €/mes (7 € el primer mes); Familia 13 €/mes; Premium 22 €/mes; Pro 110 €/mes. Límites sin cifras."
      },
      {
        "label": "Modelos",
        "value": "No consta para planes personales; la página de empresa menciona elegir modelo de lenguaje."
      },
      {
        "label": "Entrenamiento y opt-out",
        "value": "Las FAQ dicen que prompts y respuestas no se usan para entrenar modelos base. Opt-out de consumo: No consta."
      },
      {
        "label": "Edad mínima",
        "value": "No consta."
      },
      {
        "label": "Idioma y país",
        "value": "Español (España y México) en el selector de copilot.com. Disponibilidad por país: No consta."
      },
      {
        "label": "Memoria e integraciones",
        "value": "Memoria en consumo: No consta. Integraciones con Word, Excel, PowerPoint, Outlook, OneNote y Teams en los planes personales."
      }
    ],
    "verdict": "Si ya usas Word, Excel y Outlook, Microsoft 365 Personal o Familia añade Copilot sin cambiar de app. Si solo quieres un chat gratuito con cuenta de Microsoft, la versión gratuita tiene límites sin cifras publicadas. Para uso empresarial con administración, la vía es Microsoft 365 Copilot, no los planes personales.",
    "pending": [
      "No consta: cifras de límites de uso; si los precios personales incluyen IVA; retención y opt-out de consumo (Declaración de privacidad no leída); términos de uso y derechos sobre outputs; edad mínima; memoria en consumo; disponibilidad por país"
    ],
    "sources": [
      { "title": "Microsoft · FAQ de privacidad de Copilot (aplicación anterior)", "href": "https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot" },
      { "title": "Microsoft · Copilot para particulares: datos y privacidad", "href": "https://support.microsoft.com/en-us/privacy/microsoft-copilot/overview" },
      {
        "title": "Microsoft Copilot - inicio (copilot.com)",
        "href": "https://copilot.com/"
      },
      {
        "title": "Planes de Copilot para particulares (microsoft.com/es-es)",
        "href": "https://www.microsoft.com/es-es/copilot/pricing/individuals"
      },
      {
        "title": "Precios de Microsoft 365 Copilot (microsoft.com)",
        "href": "https://www.microsoft.com/microsoft-365-copilot/pricing"
      },
      {
        "title": "Preguntas frecuentes sobre Microsoft Copilot Chat (soporte)",
        "href": "https://support.microsoft.com/office/frequently-asked-questions-about-microsoft-365-copilot-chat-500fc65e-9973-4e42-9cf4-bdefb0eb04ce"
      }
    ],
    "checked": checked
  },
};
