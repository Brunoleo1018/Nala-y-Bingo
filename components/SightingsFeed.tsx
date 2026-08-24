import { supabase } from "@/lib/supabaseClient";
import { mapsLinkFromText } from "@/lib/shareMessages";
import type { SightingStatus } from "@/lib/types";

const statusLabel: Record<SightingStatus, string> = {
  pendiente: "Pendiente",
  en_investigacion: "En investigación",
  confirmado: "Confirmado",
  descartado: "Descartado",
};
const statusClass: Record<SightingStatus, string> = {
  pendiente: "bg-amber-tint text-amber",
  en_investigacion: "bg-accent-tint text-accent",
  confirmado: "bg-red-tint text-red",
  descartado: "bg-surface2 text-inksoft",
};

interface FeedRow {
  id: string;
  which_dog: string;
  sighting_date: string;
  sighting_time: string | null;
  location: string;
  status: SightingStatus;
  photo_path: string | null;
}

const PHOTO_BUCKET = "sighting-photos";

// Construye la URL pública de una foto ya aprobada. El bucket es público de
// lectura (ver supabase/schema.sql), pero photo_path solo llega hasta aquí
// cuando photo_published = true — antes de eso, sightings_public lo oculta.
function photoUrl(path: string | null): string | null {
  if (!path || !supabase) return null;
  return supabase.storage.from(PHOTO_BUCKET).getPublicUrl(path).data.publicUrl;
}

async function getPublicSightings(): Promise<FeedRow[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("sightings_public")
    .select("id, which_dog, sighting_date, sighting_time, location, status, photo_path")
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) {
    console.error("Error leyendo sightings_public:", error.message);
    return [];
  }
  return data ?? [];
}

export async function SightingsFeed() {
  const sightings = await getPublicSightings();

  return (
    <section id="avistamientos" className="border-b border-line px-4 py-11">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <p className="eyebrow mb-2.5">
            <span className="font-semibold text-accent">07</span> Feed público
          </p>
          <h2 className="text-[28px] font-extrabold uppercase">Avistamientos</h2>
          <p className="mt-2 max-w-[60ch] text-inkmuted">
            Cada reporte se revisa antes de publicarse. Ninguno se marca como &quot;confirmado&quot; automáticamente.
          </p>
        </header>

        {sightings.length === 0 ? (
          <div className="rounded-card border border-dashed border-line px-4.5 py-7 text-center text-[14.5px] text-inkmuted">
            {supabase ? (
              <>Aún no hay avistamientos publicados en este feed.</>
            ) : (
              <>
                El feed público se activa en cuanto conectes Supabase (ver <code className="font-mono">lib/supabaseClient.ts</code>
                ). Mientras tanto, todos los reportes llegan por WhatsApp.
              </>
            )}
            <br />
            Los reportes se clasifican como <b>Pendiente</b>, <b>En investigación</b>, <b>Confirmado</b> o <b>Descartado</b>.
          </div>
        ) : (
          <div className="grid gap-2.5">
            {sightings.map((s) => (
              <div key={s.id} className="rounded-xl border border-line bg-surface px-4 py-3.5 text-sm">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-bold">{s.which_dog}</span>
                  <span className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase ${statusClass[s.status]}`}>
                    {statusLabel[s.status]}
                  </span>
                </div>
                <div>
                  {s.location} · {s.sighting_date}
                  {s.sighting_time ? ` · ${s.sighting_time}` : ""}
                </div>
                {photoUrl(s.photo_path) && (
                  // Foto aprobada por el panel /admin — sin next/image porque el
                  // dominio del bucket de Supabase varía según el proyecto de
                  // cada quien y no puede fijarse de antemano en next.config.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photoUrl(s.photo_path)!}
                    alt={`Foto del avistamiento reportado — ${s.which_dog}`}
                    className="mt-2 max-h-64 w-full rounded-lg object-cover"
                  />
                )}
                {mapsLinkFromText(s.location) && (
                  <a href={mapsLinkFromText(s.location)!} target="_blank" rel="noopener" className="mt-1 inline-block font-mono text-xs font-semibold text-accent">
                    📍 Ver en Google Maps
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
