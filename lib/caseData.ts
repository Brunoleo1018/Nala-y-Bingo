// ---------------------------------------------------------------------------
// FUENTE ÚNICA DE VERDAD del caso. Todo el sitio lee de aquí.
// Solo contiene información confirmada por Bruno Leonardo Macías Vázquez.
// NO agregar avistamientos, ubicaciones ni datos que no estén confirmados:
// eso vive en la tabla `sightings` (ver /supabase/schema.sql) y se revisa
// desde /admin antes de publicarse.
// ---------------------------------------------------------------------------

import type { CaseState } from "./types";

export const caseInfo = {
  dogs: {
    nala: {
      name: "Nala",
      sex: "Hembra" as const,
      breed: "Cruza de French Poodle con Maltés",
      traits: [
        "Más alta que Bingo",
        "Pelo ondulado",
        "Hocico corto",
        "Dermatitis húmeda en el lado izquierdo del lomo: se nota una costra y el pelo más corto en esa zona",
        "Se sienta de manera encorvada",
        "Prognatismo inferior — se distingue el colmillo izquierdo, y al acostarse pueden verse sus dientes",
      ],
      health: "Necesita medicación constante por problemas de piel y columna.",
    },
    bingo: {
      name: "Bingo",
      sex: "Macho" as const,
      breed: "Cruza de French Poodle con Maltés",
      traits: [
        "Más pequeño que Nala",
        "Pelo muy chino / rizado",
        "Orejas más largas",
        "Hocico más alargado",
        "Doble colmillo del lado izquierdo",
      ],
      health: "Necesita medicación constante por problemas renales.",
    },
  },
  // Datos adicionales confirmados en los carteles físicos que Bruno ya
  // repartió — se agregan aquí para no repetirlos a mano en cada sección.
  additionalFacts: {
    notSterilized: "Ninguno de los dos está esterilizado.",
    rewardOffered: true,
  },
  // Dos momentos distintos, confirmados por Bruno: salieron de casa en San
  // Miguel Xochimanga a las 7:40 a.m., y la última vez que se les vio con
  // evidencia fue a las 8:30 a.m. en República 6A / Reserva Ecológica 2.
  disappearance: {
    date: "2026-08-22",
    dateLabel: "Sábado 22 de agosto de 2026",
    time: "8:30 a. m. (aproximada)",
    isoDateTime: "2026-08-22T08:30:00-06:00",
    address: "República 6A, Reserva Ecológica 2, Tlalnepantla, Estado de México, C.P. 54020",
    directionSeen: "Hacia Periférico",
    collar: false,
    departure: {
      time: "7:40 a. m.",
      place: "San Miguel Xochimanga, Tlalnepantla, Estado de México",
      label: "Salieron de casa",
    },
    lastConfirmed: {
      time: "8:30 a. m.",
      label: "Última ubicación confirmada (con evidencia)",
    },
  },
  contact: {
    name: "Bruno Leonardo Macías Vázquez",
    whatsapp: "525539587073", // formato E.164 sin '+', usado en enlaces wa.me — contacto principal
    whatsappDisplay: "55 3958 7073",
    phoneHref: "+525539587073",
    whatsapp2: "525547579039", // segundo número de contacto
    whatsapp2Display: "55 4757 9039",
  },
  searchZones: [
    { name: "San Miguel Xochimanga", note: "Salieron de casa — 7:40 a.m.", query: "San Miguel Xochimanga, Tlalnepantla, Estado de México" },
    { name: "República 6A, Reserva Ecológica 2", note: "Última ubicación confirmada — 8:30 a.m.", query: "República 6A, Reserva Ecológica 2, Tlalnepantla, Estado de México" },
    { name: "Tequexquináhuac", note: "Posible avistamiento — sin confirmar", query: "Tequexquináhuac, Tlalnepantla, Estado de México" },
    { name: "Gustavo Baz", note: "Línea de búsqueda", query: "Avenida Gustavo Baz, Tlalnepantla, Estado de México" },
    { name: "Barrientos", note: "Línea de búsqueda", query: "Barrientos, Tlalnepantla, Estado de México" },
    { name: "Tlalnepantla", note: "Búsqueda ampliada", query: "Tlalnepantla, Estado de México" },
    { name: "Atizapán", note: "Búsqueda ampliada", query: "Atizapán de Zaragoza, Estado de México" },
    { name: "Naucalpan", note: "Búsqueda ampliada", query: "Naucalpan de Juárez, Estado de México" },
  ],
} as const;

// Estado general del caso. En producción esto vive en Supabase
// (tabla `case_state`, fila única) y lo actualiza el panel /admin.
// Aquí queda el valor por defecto mientras no hay backend conectado.
export const defaultCaseState: CaseState = {
  status: "desaparecidos",
  updatedAt: caseInfo.disappearance.date,
  note: null,
};

export const caseStatusLabels: Record<CaseState["status"], { label: string; emoji: string }> = {
  desaparecidos: { label: "Desaparecidos", emoji: "🔴" },
  posible_avistamiento: { label: "Posible avistamiento", emoji: "🟡" },
  localizados: { label: "Localizados", emoji: "🟢" },
  en_casa: { label: "En casa", emoji: "✅" },
};
