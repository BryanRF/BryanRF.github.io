// Proyectos estáticos del portafolio
export const staticProjects = [
  {
    id: 1,
    title: "MEMORY",
    description: "Guarda tus notas, contraseñas, diarios y recuerdos de forma segura. App multiplatforma para Windows, Web y Android con cifrado AES-256.",
    technologies: ["Flutter", "Dart", "AES-256", "Biometría", "SQLite", "Offline-first"],
    type: "startup",
    category: "Dinamica",
    status: "Completado",
    icon: "FaBrain",
    features: [
      "Cifrado AES-256 de grado militar",
      "Autenticación biométrica",
      "Multiplataforma: Windows, Web y Android",
      "Funcionamiento 100% Offline"
    ],
    metrics: {
      plataformas: "3+",
      seguridad: "AES-256"
    },
    demo: "https://memory-web-sand.vercel.app/",
    demoText: "Landing Page"
  },
  {
    id: 2,
    title: "LOTE PROPIO",
    description: "Plataforma dinámica para la gestión y venta de lotes y propiedades con panel administrativo completo.",
    technologies: ["React", "Laravel", "MySQL", "Tailwind CSS"],
    type: "startup",
    category: "Dinamica",
    status: "Completado",
    icon: "FaHome",
    features: [
      "Catálogo de propiedades y lotes",
      "Panel administrativo dinámico",
      "Búsqueda avanzada de inmuebles",
      "Diseño responsive premium"
    ],
    metrics: {
      propiedades: "200+",
      visitas: "10K+/mes"
    },
    demo: "https://www.tuloteahora.com/"
  },
  {
    id: 3,
    title: "MENU FAST",
    description: "SaaS para promocionar restaurantes. Permite ver platos del día mediante menús QR locales o un mapa interactivo con negocios cercanos.",
    technologies: ["React", "Tailwind CSS", "Geolocalización", "QR Code"],
    type: "startup",
    category: "Dinamica",
    status: "Completado",
    icon: "FaUtensils",
    features: [
      "Plataforma SaaS para restaurantes",
      "Menús digitales automáticos con QR",
      "Geolocalización de menús cercanos",
      "Promoción de negocios y platos del día"
    ],
    metrics: {
      rendimiento: "100%",
      SEO: "Optimizado"
    },
    demo: "https://menufast-web.vercel.app/",
    demoText: "Ver App"
  },
  {
    id: 4,
    title: "PARKEO",
    description: "Sistema inteligente para la gestión de estacionamientos y control de acceso vehicular.",
    technologies: ["NestJS", "React", "PostgreSQL", "IoT"],
    type: "startup",
    category: "Dinamica",
    status: "En Proceso",
    icon: "FaCar",
    features: [
      "Control de cupos en tiempo real",
      "Sistema de tickets digitales",
      "Reportes de ocupación",
      "Integración de pagos"
    ],
    metrics: {
      eficiencia: "Digital",
      control: "Total"
    }
  },
  {
    id: 5,
    title: "ASISTO",
    description: "Próximamente: Plataforma integral para el control de asistencia y gestión de personal.",
    technologies: ["Flutter", "NestJS", "PostgreSQL"],
    type: "startup",
    category: "Dinamica",
    status: "Próximamente",
    icon: "FaUserCheck",
    features: [
      "Control de asistencia digital",
      "Geolocalización de registros",
      "Gestión de reportería",
      "Sincronización en la nube"
    ],
    metrics: {
      estado: "Proximamente",
      fase: "Planificación"
    }
  },
  {
    id: 6,
    title: "LANDING PAGE",
    description: "Landing page simple para construcción - Cliente: RFREYRE CONTRUCCIONES EN DESARROLLO",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    type: "web",
    category: "Landing Page",
    status: "Completado",
    icon: "FaHome",
    features: [
      "Diseño minimalista y profesional",
      "Optimización para móviles",
      "Sección de servicios de construcción",
      "Interfaz intuitiva para clientes"
    ],
    metrics: {
      rendimiento: "100%",
      SEO: "Optimizado"
    },
    demo: "https://lading-page-consturccion.vercel.app/",
    demoText: "Ver Web"
  },
  {
    id: 7,
    title: "MAREA BRAVA",
    description: "Web de demostración para una cevichería y barra marina: carta digital con precios, platos estrella y reserva de mesa de prueba.",
    technologies: ["Next.js", "React", "TypeScript"],
    type: "web",
    category: "Landing Page",
    status: "Completado",
    icon: "FaUtensils",
    features: [
      "Carta completa con buscador y categorías",
      "Carta compartible por QR, enlace y WhatsApp",
      "Vitrina interactiva de platos estrella",
      "Formulario de reserva de demostración"
    ],
    metrics: {
      platos: "24",
      categorías: "6"
    },
    demo: "https://cevicheria-olive.vercel.app/",
    demoText: "Ver Web"
  },
  {
    id: 8,
    title: "HÉRCULES",
    description: "Web de demostración para un gimnasio en Chiclayo: mensualidades con y sin entrenador, horarios y contacto directo por WhatsApp.",
    technologies: ["React", "TypeScript", "Vite"],
    type: "web",
    category: "Landing Page",
    status: "Completado",
    icon: "FaDumbbell",
    features: [
      "Comparación de planes y mensualidades",
      "Horario de sala con estado abierto o cerrado",
      "Inscripción y consultas por WhatsApp",
      "Ubicación con enlace a Google Maps"
    ],
    metrics: {
      páginas: "5",
      planes: "2"
    },
    demo: "https://web-gimnasio-seven.vercel.app/",
    demoText: "Ver Web"
  },
  {
    id: 9,
    title: "HOSPEDAJE EMELY",
    description: "Web de demostración para un hospedaje con varias sedes en Perú: elige ciudad y fechas, compara habitaciones y precios, y arma tu reserva.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    type: "web",
    category: "Landing Page",
    status: "En Proceso",
    icon: "FaBed",
    features: [
      "Búsqueda por sede, fechas y personas",
      "Comparación de habitaciones y precios",
      "Pedido de reserva paso a paso",
      "Página propia para cada sede"
    ],
    metrics: {
      sedes: "7",
      habitaciones: "4 tipos"
    },
    demo: "https://landing-page-hotel-tan.vercel.app/",
    demoText: "Ver Web"
  }
];

// Configuración de WhatsApp
export const whatsappConfig = {
  defaultNumber: "51998511769"
};