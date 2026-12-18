// Catálogo curado — pilar Educación Continua.
// Mismo patrón que lib/hospitales.ts: datos estáticos verificados a mano,
// no una integración en vivo con cada proveedor (no existen APIs públicas
// viables para SENCE, Coursera, Udemy, etc. de forma unificada).
//
// MANTENIMIENTO:
// - Entradas de Udemy: re-verificar mensualmente (precios cambian sin aviso)
// - Resto de proveedores: re-verificar trimestralmente
// - Última verificación general de este catálogo: 18-12-2026
// - `node scripts/verify-urls.mjs` lee este archivo, prueba las URLs y avisa si una
//   fechaVerificacion está vencida (Udemy > 30 días, resto > 90). Solo comprueba que
//   la URL responda: título y costo se confirman a mano.

export type TemaEducacion =
  | "tecnologia"
  | "finanzas"
  | "idiomas"
  | "salud"
  | "oficios"
  | "arte"
  | "digital_basico";

export const TEMAS: { id: TemaEducacion; label: string }[] = [
  { id: "tecnologia", label: "Tecnología y computación" },
  { id: "finanzas", label: "Finanzas personales y previsión" },
  { id: "idiomas", label: "Idiomas" },
  { id: "salud", label: "Salud y bienestar" },
  { id: "oficios", label: "Oficios y emprendimiento" },
  { id: "arte", label: "Arte, cultura e historia" },
  { id: "digital_basico", label: "Habilidades digitales básicas" },
];

export type CursoEducacion = {
  titulo: string;
  proveedor: string;
  url: string;
  temas: TemaEducacion[]; // la mayoría aplica a 1 tema; portales tipo PUCV aplican a varios
  esGratuito: boolean;
  requiereRegistro?: boolean; // muestra badge "Gratuito · Requiere registro"
  aclaracion: string | null;
  fechaVerificacion: string; // YYYY-MM-DD
  mostrarFechaVerificacion?: boolean; // false para portales generales (no cursos individuales) — default true
};

export const CATALOGO_EDUCACION: CursoEducacion[] = [
  // ── Tecnología y computación ──────────────────────────────────────────
  {
    titulo: "Conceptos Bilingües Básicos de Tecnología de la Información",
    proveedor: "Udemy",
    url: "https://www.udemy.com/course/conceptos-bilingues-basicos-de-tecnologia-de-la-informacion/",
    temas: ["tecnologia"],
    esGratuito: true,
    aclaracion: "Curso gratuito confirmado. Los precios en Udemy pueden cambiar sin aviso — re-verificar mensualmente.",
    fechaVerificacion: "2026-12-18",
  },

  // ── Finanzas personales y previsión ───────────────────────────────────
  {
    titulo: "Finanzas Personales: Curso básico expreso GRATIS",
    proveedor: "Udemy",
    url: "https://www.udemy.com/course/finanzas-personales-curso-basico-expreso-gratis/",
    temas: ["finanzas"],
    esGratuito: true,
    aclaracion: "Curso gratuito confirmado. Los precios en Udemy pueden cambiar sin aviso — re-verificar mensualmente.",
    fechaVerificacion: "2026-12-18",
  },

  // ── Idiomas ────────────────────────────────────────────────────────────
  {
    titulo: "Curso de Inglés: Vocabulario Base para Principiantes",
    proveedor: "Udemy",
    url: "https://www.udemy.com/course/ingles-nivel-1-ingles-basico-para-tu-dia-a-dia/",
    temas: ["idiomas"],
    esGratuito: true,
    aclaracion: "Curso gratuito confirmado. Los precios en Udemy pueden cambiar sin aviso — re-verificar mensualmente.",
    fechaVerificacion: "2026-12-18",
  },

  // ── Salud y bienestar ──────────────────────────────────────────────────

  // ── Oficios y emprendimiento ───────────────────────────────────────────
  {
    titulo: "Gestión Empresarial Exitosa para Pymes",
    proveedor: "Coursera — Pontificia Universidad Católica de Chile",
    url: "https://www.coursera.org/learn/gestionempresarialpyme",
    temas: ["oficios"],
    esGratuito: true,
    aclaracion: "El contenido del curso es gratuito en modalidad auditoría; el certificado de finalización tiene costo.",
    fechaVerificacion: "2026-12-18",
  },
  {
    titulo: "Cursos en línea SENCE",
    proveedor: "SENCE (Gobierno de Chile)",
    url: "https://sence.gob.cl/personas/cursos-en-linea",
    temas: ["oficios"],
    esGratuito: true,
    aclaracion: "Portal general — busca cursos disponibles con tu RUT y ClaveÚnica. Las convocatorias cambian, no hay curso fijo.",
    fechaVerificacion: "2026-12-18",
  },

  // ── Arte, cultura e historia ───────────────────────────────────────────
  {
    titulo: "Academia Play — canal de historia, arte y cultura",
    proveedor: "YouTube",
    url: "https://www.youtube.com/@academiaplay",
    temas: ["arte"],
    esGratuito: true,
    aclaracion: null,
    fechaVerificacion: "2026-12-18",
  },

  // ── Habilidades digitales básicas ──────────────────────────────────────
  {
    titulo: "Aprende a usar WhatsApp",
    proveedor: "YouTube",
    url: "https://www.youtube.com/watch?v=0HIC__rf4LY",
    temas: ["digital_basico"],
    esGratuito: true,
    aclaracion: null,
    fechaVerificacion: "2026-12-18",
  },
  {
    titulo: "Catálogo de cursos — habilidades digitales, idiomas y más",
    proveedor: "Santander Open Academy",
    url: "https://www.santanderopenacademy.com",
    temas: ["digital_basico", "idiomas"],
    esGratuito: true,
    aclaracion: "Requiere registro gratuito en la plataforma. No es necesario ser cliente Santander.",
    fechaVerificacion: "2026-12-18",
  },
];

// Portales generales que no pertenecen a un solo tema. Se muestran una vez,
// en un bloque aparte al final de /educacion ("Más oportunidades").
// PUCV: la URL del brief original (/masterclass) llevaba a un evento vencido;
// se usa /todos-los-eventos/ (redirige a /eventos/). Al 18-12-2026 el portal
// no listaba eventos próximos (los últimos fueron de sept–nov 2026).
export const MAS_OPORTUNIDADES: CursoEducacion[] = [
  {
    titulo: "Masterclass gratuitas PUCV",
    proveedor: "PUCV — Formación Continua",
    url: "https://formacioncontinuapucv.cl/todos-los-eventos/",
    temas: [],
    esGratuito: true,
    requiereRegistro: true,
    aclaracion: "Webinars gratuitos de la Pontificia Universidad Católica de Valparaíso sobre temas variados. La oferta depende de cada convocatoria: al 18-12-2026 el portal no mostraba eventos próximos, así que conviene volver a revisar más adelante.",
    fechaVerificacion: "2026-12-18",
  },
];

export function getCursosPorTema(tema: TemaEducacion): CursoEducacion[] {
  return CATALOGO_EDUCACION.filter(c => c.temas.includes(tema));
}
