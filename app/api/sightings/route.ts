import { NextRequest, NextResponse } from "next/server";
import { getServiceRoleClient } from "@/lib/supabaseClient";

// ---------------------------------------------------------------------------
// POST /api/sightings
//
// Recibe un reporte de avistamiento del formulario público y lo inserta en
// Supabase con status forzado a 'pendiente' — el cliente NUNCA puede marcar
// su propio reporte como confirmado, eso es responsabilidad exclusiva del
// panel /admin.
//
// Si Supabase todavía no está configurado (ver lib/supabaseClient.ts),
// esta ruta responde 202 sin persistir nada, para que el formulario en el
// navegador no se rompa — el envío por WhatsApp sigue siendo el canal real
// mientras tanto.
// ---------------------------------------------------------------------------

interface SightingPayload {
  whichDog: string;
  date: string;
  time: string;
  location: string;
  direction: string;
  stillThere: string;
  description: string;
  name: string;
  phone: string;
  photoPath: string | null;
}

const VALID_DOGS = ["Nala", "Bingo", "Ambos", "No estoy seguro"];

export async function POST(req: NextRequest) {
  let body: Partial<SightingPayload>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  if (!body.location || !body.date || !body.whichDog) {
    return NextResponse.json({ error: "Faltan campos obligatorios (cual, fecha, ubicacion)" }, { status: 400 });
  }
  if (!VALID_DOGS.includes(body.whichDog)) {
    return NextResponse.json({ error: "Valor inválido para 'whichDog'" }, { status: 400 });
  }

  const db = getServiceRoleClient();
  if (!db) {
    // Supabase no configurado todavía — no es un error del usuario.
    return NextResponse.json(
      { ok: true, persisted: false, note: "Supabase no está configurado; el reporte no se guardó en base de datos." },
      { status: 202 }
    );
  }

  const { error } = await db.from("sightings").insert({
    which_dog: body.whichDog,
    sighting_date: body.date,
    sighting_time: body.time || null,
    location: body.location,
    direction: body.direction || null,
    still_there: body.stillThere || null,
    description: body.description || null,
    photo_path: body.photoPath || null,
    photo_published: false, // siempre — la publica el panel /admin, nunca el cliente
    reporter_name: body.name || null,
    reporter_phone: body.phone || null,
    status: "pendiente", // siempre — nunca confiar en el cliente para esto
  });

  if (error) {
    console.error("Error insertando avistamiento:", error);
    return NextResponse.json({ error: "No se pudo guardar el reporte" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, persisted: true }, { status: 201 });
}
