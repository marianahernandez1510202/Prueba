/* ============================================================
   Datos de capacitaciones para agregar o modificar capacitaciones, edita este array.
   ============================================================ */

const capacitaciones = [
  {
    id: 1,
    titulo: "Transformación Digital Empresarial",
    instructor: "Carlos Mendoza",
    categoria: "Estrategia",
    descripcion: "Diseña e implementa estrategias de transformación digital para potenciar la competitividad de tu organización. Aprenderás a identificar oportunidades de digitalización y a liderar el cambio tecnológico en cualquier industria.",
    duracion: "12 horas",
    fecha: "15 May 2025",
    zoomLink: "https://zoom.us/rec/play/ejemplo-transformacion-digital",
    gradiente: ["#0a2a5a", "#00d4b4"]
  },
  {
    id: 2,
    titulo: "Ciberseguridad Empresarial",
    instructor: "Ana Rodríguez",
    categoria: "Seguridad",
    descripcion: "Domina las mejores prácticas para proteger la infraestructura digital de tu empresa. Aprende a gestionar riesgos, implementar controles de seguridad y responder ante incidentes con metodologías probadas en la industria.",
    duracion: "16 horas",
    fecha: "22 May 2025",
    zoomLink: "https://zoom.us/rec/play/ejemplo-ciberseguridad",
    gradiente: ["#5a0a0a", "#e05c5c"]
  },
  {
    id: 3,
    titulo: "Cloud Computing con AWS",
    instructor: "Miguel Torres",
    categoria: "Cloud",
    descripcion: "Explora los servicios esenciales de Amazon Web Services para desplegar, escalar y gestionar aplicaciones en la nube. Desde EC2 y S3 hasta Lambda y RDS, aprende con casos prácticos empresariales.",
    duracion: "20 horas",
    fecha: "29 May 2025",
    zoomLink: "https://zoom.us/rec/play/ejemplo-cloud-aws",
    gradiente: ["#4a2a00", "#f5a623"]
  },
  {
    id: 4,
    titulo: "Power BI para Analistas de Negocio",
    instructor: "Laura Gómez",
    categoria: "Datos",
    descripcion: "Crea dashboards interactivos y reportes ejecutivos con Power BI. Aprende desde la conexión y transformación de datos hasta la publicación de informes profesionales que faciliten la toma de decisiones.",
    duracion: "10 horas",
    fecha: "05 Jun 2025",
    zoomLink: "https://zoom.us/rec/play/ejemplo-power-bi",
    gradiente: ["#2a0a5a", "#a855f7"]
  },
  {
    id: 5,
    titulo: "Gestión Ágil con Scrum",
    instructor: "Roberto Sánchez",
    categoria: "Metodologías",
    descripcion: "Implementa el marco de trabajo Scrum en tu equipo de forma efectiva. Conocerás los roles, eventos y artefactos del framework, además de cómo gestionar el backlog y medir la velocidad del equipo.",
    duracion: "8 horas",
    fecha: "12 Jun 2025",
    zoomLink: "https://zoom.us/rec/play/ejemplo-scrum",
    gradiente: ["#0a2a1a", "#22d3ee"]
  },
  {
    id: 6,
    titulo: "Inteligencia Artificial Aplicada a Negocios",
    instructor: "Patricia López",
    categoria: "IA",
    descripcion: "Descubre cómo integrar soluciones de Inteligencia Artificial en procesos reales de negocio. Exploramos automatización, análisis predictivo y procesamiento de lenguaje natural con herramientas accesibles para toda la organización.",
    duracion: "14 horas",
    fecha: "19 Jun 2025",
    zoomLink: "https://zoom.us/rec/play/ejemplo-ia-negocios",
    gradiente: ["#0a1a5a", "#6366f1"]
  }
];

/* Paleta + ícono SVG por categoría */
const categoriasConfig = {
  "Estrategia": {
    color: "#4f8ef7",
    bg: "rgba(79, 142, 247, 0.14)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`
  },
  "Seguridad": {
    color: "#e05c5c",
    bg: "rgba(224, 92, 92, 0.14)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`
  },
  "Cloud": {
    color: "#f5a623",
    bg: "rgba(245, 166, 35, 0.14)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>`
  },
  "Datos": {
    color: "#a855f7",
    bg: "rgba(168, 85, 247, 0.14)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`
  },
  "Metodologías": {
    color: "#22d3ee",
    bg: "rgba(34, 211, 238, 0.14)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`
  },
  "IA": {
    color: "#34d399",
    bg: "rgba(52, 211, 153, 0.14)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`
  }
};
