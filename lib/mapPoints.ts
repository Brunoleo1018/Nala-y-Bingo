import type { MapPointType } from "./types";

// ---------------------------------------------------------------------------
// Puntos del mapa de búsqueda. A propósito NO incluimos coordenadas fijas:
// no fueron verificadas por geocodificación real, y un pin mal ubicado en un
// caso de búsqueda puede desviar a la gente hacia el lugar equivocado.
//
// En su lugar, <SearchMap /> geocodifica estas direcciones en tiempo real
// contra la API pública de OpenStreetMap Nominatim quien la visita, y
// cachea el resultado en localStorage. Cada punto trae una LISTA ordenada
// de direcciones candidatas (de más específica a más general): Nominatim no
// siempre reconoce una dirección muy precisa (número exterior, nombre de
// fraccionamiento poco común), así que si la primera falla, se intenta la
// siguiente — más genérica, pero real y verificable, nunca inventada. Así
// el pin casi siempre aparece, aunque a veces con menor precisión.
//
// Para producción a mayor escala, se recomienda:
//   1) correr un geocode una sola vez en build/servidor y guardar el
//      resultado en esta misma tabla (agregar lat/lng aquí), o
//   2) usar un proveedor con SLA (Google Geocoding, Mapbox) con API key.
//
// El panel /admin (ver app/admin) permitirá agregar nuevos puntos con este
// mismo formato una vez conectada la base de datos.
// ---------------------------------------------------------------------------

export interface StaticMapPoint {
  id: string;
  type: MapPointType;
  label: string;
  description: string;
  addresses: string[]; // direcciones reales a geocodificar, de más a menos específica — nunca coordenadas inventadas
}

export const mapPoints: StaticMapPoint[] = [
  {
    id: "partida-san-miguel-xochimanga",
    type: "partida",
    label: "Salieron de casa",
    description: "San Miguel Xochimanga — 22 de agosto de 2026, 7:40 a.m.",
    addresses: [
      "San Miguel Xochimanga, Tlalnepantla de Baz, Estado de México, México",
      "San Miguel Xochimanga, Tlalnepantla, México",
      "Tlalnepantla de Baz, Estado de México, México",
    ],
  },
  {
    id: "confirmado-republica-6a",
    type: "confirmado",
    label: "Última ubicación confirmada",
    description: "República 6A, Reserva Ecológica 2 — 22 de agosto de 2026, 8:30 a.m., dirección hacia Periférico.",
    addresses: [
      "República 6A, Reserva Ecológica 2, Tlalnepantla de Baz, Estado de México, 54020, México",
      "Reserva Ecológica, Tlalnepantla de Baz, Estado de México, México",
      "República, Tlalnepantla de Baz, Estado de México, México",
      "Tlalnepantla de Baz, Estado de México, México",
    ],
  },
  {
    id: "posible-tequexquinahuac",
    type: "posible",
    label: "Posible avistamiento — pendiente de confirmar",
    description: "Tequexquináhuac. Reporte sin confirmar, en revisión.",
    addresses: [
      "Tequexquináhuac, Tlalnepantla de Baz, Estado de México, México",
      "Tlalnepantla de Baz, Estado de México, México",
    ],
  },
  {
    id: "busqueda-gustavo-baz",
    type: "busqueda",
    label: "Zona de búsqueda",
    description: "Gustavo Baz / Barrientos — parte de la línea de búsqueda activa.",
    addresses: [
      "Avenida Gustavo Baz, Tlalnepantla de Baz, Estado de México, México",
      "Tlalnepantla de Baz, Estado de México, México",
    ],
  },
];

// Código de colores del mapa (sección 03):
//   🔴 rojo   = última vez vistos (confirmado)
//   🟡 amarillo = posible avistamiento (sin confirmar)
//   🟣 morado = zona de búsqueda activa
//   ⚪ gris   = punto de partida (no forma parte del código de 3 colores,
//               se mantiene neutro para no confundirlo con un avistamiento)
export const mapPointStyle: Record<MapPointType, { color: string; badge: string; badgeText: string }> = {
  partida: { color: "#565C52", badge: "bg-surface2 text-inkmuted", badgeText: "Salida" },
  confirmado: { color: "#AE3A2C", badge: "bg-red-tint text-red", badgeText: "Confirmado" },
  posible: { color: "#C9971E", badge: "bg-amber-tint text-amber", badgeText: "Sin confirmar" },
  busqueda: { color: "#6E4A8E", badge: "bg-purple-tint text-purple", badgeText: "En búsqueda" },
};
