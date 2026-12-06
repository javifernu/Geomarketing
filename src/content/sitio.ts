/**
 * TODO EL TEXTO DEL SITIO VIVE EN ESTE ARCHIVO.
 *
 * Para cambiar un texto, enlace o dato de contacto, edítalo aquí y guarda.
 * No necesitas tocar los componentes.
 *
 * Todo lo que contenga "[PENDIENTE" se muestra en el sitio con un marcador
 * amarillo, para que sea fácil encontrar lo que falta completar.
 * Busca "PENDIENTE" en este archivo para ver la lista completa.
 */

export const sitio = {
  // ─── Marca ────────────────────────────────────────────────────────────
  nombre: "GeoPym",
  // Texto corto que acompaña al nombre en el encabezado y el pie de página.
  bajada: "Geomarketing para pymes",

  // Título y descripción que aparecen en Google y al compartir el enlace.
  seo: {
    titulo: "GeoPym | Elige dónde abrir tu próximo local",
    descripcion:
      "Análisis de ubicación y mapas para negocios de servicios en Chile que están evaluando dónde abrir su próxima sucursal. Agenda un diagnóstico gratuito.",
  },

  // ─── Enlaces y contacto ───────────────────────────────────────────────
  // Pega aquí el enlace de tu herramienta de agenda (Calendly, Google Calendar,
  // Cal.com, etc.). Mientras diga PENDIENTE, los botones llevan a la sección
  // de contacto.
  agendaUrl: "[PENDIENTE: enlace de agenda]",

  contacto: {
    // Número con código de país, sin espacios ni "+". Ej: 56912345678
    whatsapp: "[PENDIENTE: número de WhatsApp]",
    whatsappVisible: "[PENDIENTE: +56 9 XXXX XXXX]",
    correo: "[PENDIENTE: correo]",
    // Enlace completo. Ej: https://www.linkedin.com/in/tu-perfil
    linkedin: "[PENDIENTE: enlace de LinkedIn]",
    zona: "[PENDIENTE: zona de cobertura]",
  },

  diagnostico: {
    duracion: "30 minutos",
    modalidad: "por videollamada",
  },

  // ─── Menú ─────────────────────────────────────────────────────────────
  menu: [
    { texto: "El problema", href: "#problema" },
    { texto: "Servicios", href: "#servicios" },
    { texto: "Cómo trabajo", href: "#como-trabajo" },
    { texto: "Sobre mí", href: "#sobre-mi" },
    { texto: "Presentación", href: "#presentacion" },
    { texto: "Contacto", href: "#contacto" },
  ],

  botonAgenda: "Agenda tu diagnóstico gratuito",

  // ─── Inicio ───────────────────────────────────────────────────────────
  inicio: {
    antetitulo: "Análisis de ubicación para negocios de servicios en Chile",
    titulo: "Elige dónde abrir tu próxima sucursal con información, no a ciegas.",
    texto:
      "Ayudo a negocios de servicios con uno a tres locales, como salones de belleza, gimnasios, cafeterías, centros de estética o clínicas, a decidir dónde abrir su próxima sucursal. Con mapas claros vas a ver dónde están tus clientes, dónde está tu competencia y qué zona tiene más oportunidades.",
    botonSecundario: "Ver cómo trabajo",
    nota: "30 minutos por videollamada · Sin costo ni compromiso",
  },

  // ─── El problema ──────────────────────────────────────────────────────
  problema: {
    antetitulo: "El problema",
    titulo: "Abrir una nueva sucursal cuesta caro. Equivocarse de ubicación sale todavía más caro.",
    texto:
      "Cuando un negocio crece, el lugar de la nueva sucursal muchas veces se elige por intuición, por recomendación de un conocido o porque apareció un local disponible. Estas son las dudas que más se repiten:",
    puntos: [
      {
        titulo: "¿Habrá clientes cerca?",
        texto:
          "Un buen local en la calle equivocada puede tardar meses en llenarse, aunque tu servicio sea excelente.",
      },
      {
        titulo: "¿Cuánta competencia voy a tener?",
        texto:
          "Puede haber tres negocios como el tuyo a dos cuadras y enterarte recién cuando ya firmaste el arriendo.",
      },
      {
        titulo: "¿Cuál de estas zonas me conviene?",
        texto:
          "Cuando tienes dos o tres opciones, es difícil compararlas sin ver la información lado a lado.",
      },
      {
        titulo: "¿Por qué funcionan mis locales actuales?",
        texto:
          "Si no sabes qué hace que tus locales funcionen, es difícil repetirlo en una nueva sucursal.",
      },
    ],
    cierre:
      "Un análisis de ubicación responde estas preguntas en un mapa, antes de que firmes el contrato.",
  },

  // ─── Servicios ────────────────────────────────────────────────────────
  servicios: {
    antetitulo: "Servicios",
    titulo: "Cómo te puedo ayudar",
    texto:
      "Cada servicio se adapta a tu negocio y a tu etapa. En el diagnóstico gratuito vemos cuál te sirve más.",
    lista: [
      {
        mapa: "comparar",
        titulo: "Dónde abrir tu próxima sucursal",
        texto:
          "Comparamos las zonas o comunas que estás considerando y te digo cuál tiene más potencial para tu negocio.",
        incluye: [
          "Mapa comparativo de las zonas candidatas",
          "Ventajas y riesgos de cada opción, también frente a tus locales actuales",
          "Una recomendación clara y justificada",
        ],
      },
      {
        mapa: "competencia",
        titulo: "Competencia y zona de influencia",
        texto:
          "Identifico qué negocios parecidos al tuyo hay cerca y hasta dónde llegan realmente tus clientes.",
        incluye: [
          "Mapa de la competencia cercana",
          "El área desde donde vienen tus clientes",
          "Sectores con espacio para crecer",
        ],
      },
      {
        mapa: "personas",
        titulo: "Quién vive y transita en la zona",
        texto:
          "Te muestro quiénes viven, trabajan y circulan por el sector, para saber si se parecen a tu cliente ideal.",
        incluye: [
          "Perfil de las personas del sector",
          "Puntos con mucho movimiento: metro, comercio y oficinas",
          "Qué tanto calza la zona con tu público",
        ],
      },
      {
        mapa: "actual",
        titulo: "Revisión de tus locales actuales",
        texto:
          "Analizo por qué tus locales funcionan donde están, para que repitas lo que sirve en tu próxima sucursal.",
        incluye: [
          "Fortalezas y debilidades de cada ubicación",
          "Qué buscar en una nueva sucursal",
          "Ideas para atraer más clientes del sector",
        ],
      },
    ],
  },

  // ─── Cómo trabajo ─────────────────────────────────────────────────────
  proceso: {
    antetitulo: "Cómo trabajo",
    titulo: "Un proceso simple, en cuatro pasos",
    pasos: [
      {
        titulo: "Diagnóstico gratuito",
        texto:
          "Conversamos 30 minutos por videollamada sobre tu negocio, tus clientes y las zonas que tienes en mente.",
      },
      {
        titulo: "Reúno la información",
        texto:
          "Junto datos de la zona (población, competencia, comercio y movimiento de personas) y lo que tú sabes de tu negocio.",
      },
      {
        titulo: "Análisis y mapas",
        texto:
          "Cruzo toda esa información y la convierto en mapas fáciles de leer, sin tecnicismos.",
      },
      {
        titulo: "Recomendación clara",
        texto:
          "Te presento los resultados en una reunión, con una recomendación concreta para que decidas con seguridad.",
      },
    ],
  },

  // ─── Sobre mí ─────────────────────────────────────────────────────────
  sobreMi: {
    antetitulo: "Sobre mí",
    nombre: "Javiera Núñez",
    rol: "Geógrafa · Estudiante de MBA",
    // Ruta de la foto dentro de /public (ej: "/javiera.jpg"). Vacío = espacio PENDIENTE.
    foto: "",
    parrafos: [
      "Hola, soy Javiera. Estudié Geografía en Brigham Young University (BYU) y estoy cursando un MBA en Gestión de Negocios en la Universidad Técnica Federico Santa María.",
      "Me dedico a esto porque junta dos cosas que me apasionan: entender cómo funcionan los lugares y ayudar a que los negocios crezcan.",
      "Trabajo con herramientas profesionales de mapas como QGIS y ArcGIS, pero tú no necesitas saber nada de eso. Mi trabajo es traducir el análisis en respuestas claras para tu negocio.",
      "Trabajo con negocios de servicios que tienen entre uno y tres locales, donde elegir bien la ubicación de la próxima sucursal marca una gran diferencia.",
    ],
    datos: [
      { etiqueta: "Formación", valor: "Geografía, Brigham Young University (BYU)" },
      {
        etiqueta: "En curso",
        valor: "MBA en Gestión de Negocios, Universidad Técnica Federico Santa María",
      },
      { etiqueta: "Herramientas", valor: "QGIS y ArcGIS" },
    ],
  },

  // ─── Presentación ─────────────────────────────────────────────────────
  // Muestra public/slides.html dentro de la página.
  presentacion: {
    antetitulo: "Presentación",
    titulo: "GeoPym en seis diapositivas",
    texto: "Un resumen rápido de qué problema resuelvo, para quién es y cómo trabajo. Avanza con las flechas o deslizando con el dedo.",
    archivo: "/slides.html",
    enlace: "Ver en pantalla completa",
  },

  // ─── Contacto ─────────────────────────────────────────────────────────
  contactoSeccion: {
    antetitulo: "Contacto",
    titulo: "Conversemos sobre tu próximo local",
    texto:
      "Agenda un diagnóstico gratuito de 30 minutos por videollamada. Revisamos tu situación y te digo con honestidad si un análisis de ubicación te puede ayudar.",
    garantias: ["Sin costo", "Sin compromiso", "100% online"],
    otrosCanales: "¿Prefieres escribirme?",
  },

  pie: {
    texto: "Análisis de ubicación para negocios de servicios en Chile.",
    notaMapas:
      "Los mapas de este sitio son ilustraciones de ejemplo y no representan datos reales.",
  },
} as const;

export type TipoMapa = (typeof sitio.servicios.lista)[number]["mapa"];

/** true si el valor todavía no se completa. */
export const esPendiente = (valor: string) => !valor || valor.includes("PENDIENTE");

/** Enlace para los botones de agenda: el real si existe, si no, la sección de contacto. */
export const enlaceAgenda = esPendiente(sitio.agendaUrl) ? "#contacto" : sitio.agendaUrl;
