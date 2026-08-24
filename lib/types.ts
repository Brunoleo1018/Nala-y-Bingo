// Tipos centrales de la aplicación. Mantenerlos aquí evita duplicar formas de
// datos entre el formulario público, el feed, el mapa y el panel admin.

export type WhichDog = "Nala" | "Bingo" | "Ambos" | "No estoy seguro";

export type SightingStatus = "pendiente" | "en_investigacion" | "confirmado" | "descartado";

export type CaseStatus = "desaparecidos" | "posible_avistamiento" | "localizados" | "en_casa";

export interface Sighting {
  id: string;
  which_dog: WhichDog;
  date: string; // YYYY-MM-DD
  time: string | null; // HH:mm
  location: string;
  direction: string | null;
  still_there: "Sí, sigue ahí" | "Ya no estaba" | "No lo sé" | null;
  description: string | null;
  photo_url: string | null; // Supabase Storage — null hasta que el admin la publique
  reporter_name: string | null; // nunca se muestra públicamente
  reporter_phone: string | null; // nunca se muestra públicamente
  status: SightingStatus;
  admin_notes: string | null; // solo visible en /admin
  photo_published: boolean; // el admin decide si la foto se hace pública
  created_at: string;
}

export type MapPointType = "partida" | "confirmado" | "posible" | "busqueda";

export interface MapPoint {
  id: string;
  type: MapPointType;
  label: string;
  description: string;
  lat: number;
  lng: number;
  createdAt: string;
}

export interface CaseState {
  status: CaseStatus;
  updatedAt: string;
  note: string | null;
}
