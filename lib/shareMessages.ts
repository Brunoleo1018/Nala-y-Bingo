export function buildShareText(url: string) {
  return (
    "🚨 BUSCAMOS A NALA Y BINGO 🚨\n" +
    "Desaparecieron juntos el 22 de agosto en Tlalnepantla, Edomex.\n" +
    "Hay posibles avistamientos en Tequexquináhuac (sin confirmar).\n" +
    "¿Los has visto?\n" +
    url
  );
}

export interface SightingMessageInput {
  whichDog: string;
  date: string;
  time: string;
  location: string;
  direction: string;
  stillThere: string;
  description: string;
  name: string;
  phone: string;
}

// A partir de lo que la persona escribió en "Ubicación", arma un enlace de
// Google Maps listo para tocar — así quien recibe el reporte (Bruno, o
// después el panel /admin) puede ubicarlo en un mapa real sin tener que
// buscarlo a mano.
export function mapsLinkFromText(location: string) {
  if (!location.trim()) return null;
  const query = `${location}, Tlalnepantla, Estado de México`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildSightingWhatsAppMessage(input: SightingMessageInput) {
  const mapsLink = mapsLinkFromText(input.location);
  return (
    `🚨 REPORTE DE AVISTAMIENTO — Nala y Bingo\n` +
    `Perro(s): ${input.whichDog || "No especificado"}\n` +
    `Fecha: ${input.date || "No especificada"}\n` +
    `Hora aprox: ${input.time || "No especificada"}\n` +
    `Ubicación: ${input.location || "No especificada"}\n` +
    (mapsLink ? `Ver en Google Maps: ${mapsLink}\n` : "") +
    `Dirección: ${input.direction || "—"}\n` +
    `¿Sigue ahí?: ${input.stillThere || "No especificado"}\n` +
    `Descripción: ${input.description || "—"}\n` +
    `Nombre: ${input.name || "—"}\n` +
    `Teléfono: ${input.phone || "—"}\n\n` +
    `(Adjunto foto/video en este chat si tengo)`
  );
}

export function whatsAppLink(number: string, text: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
