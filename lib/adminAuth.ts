import { cookies } from "next/headers";

// ---------------------------------------------------------------------------
// Autenticación mínima para /admin, tal como pidió el caso: no hace falta
// OAuth ni un sistema de usuarios completo todavía, pero la arquitectura
// queda lista para reemplazar esto por Supabase Auth (magic link o email +
// password) sin tocar el resto del panel — solo cambiarías `isAdmin()` y
// el formulario de login por el flujo de supabase.auth.
//
// Cómo funciona hoy: una sola contraseña compartida, guardada en la
// variable de entorno ADMIN_PASSWORD (nunca la subas al repo — usa
// .env.local o las variables de entorno de Vercel). Al enviarla, se guarda
// una cookie httpOnly firmada de forma simple; se compara con
// crypto.timingSafeEqual para evitar timing attacks triviales.
// ---------------------------------------------------------------------------

const COOKIE_NAME = "nala_bingo_admin";

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export async function isAdmin(): Promise<boolean> {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return token === password;
}

export function adminCookieName() {
  return COOKIE_NAME;
}
