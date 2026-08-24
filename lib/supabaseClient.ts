// ---------------------------------------------------------------------------
// Cliente de Supabase — LISTO PARA CONECTAR.
//
// 1) Crea un proyecto en https://supabase.com
// 2) Corre /supabase/schema.sql en el SQL editor de tu proyecto
// 3) Copia .env.example a .env.local y llena las dos variables
// 4) Listo: /api/sightings, /admin y <SightingForm /> ya están escritos
//    para usar este cliente en cuanto las variables existan.
//
// Mientras NEXT_PUBLIC_SUPABASE_URL no esté configurada, `supabase` es
// `null` y toda la app cae de forma segura a su modo "sin backend"
// (el formulario sigue funcionando vía WhatsApp, ver components/SightingForm.tsx).
// ---------------------------------------------------------------------------

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey) : null;

export const isSupabaseConfigured = Boolean(supabase);

// Cliente con service role, SOLO para uso en el servidor (API routes / server
// actions), nunca en un componente cliente. Se usa por ejemplo para que el
// panel admin pueda cambiar el estado de un reporte saltándose RLS de
// lectura pública. Requiere SUPABASE_SERVICE_ROLE_KEY (nunca exponerla con
// el prefijo NEXT_PUBLIC_).
export function getServiceRoleClient(): SupabaseClient | null {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false },
  });
}
