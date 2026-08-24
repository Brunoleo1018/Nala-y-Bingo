import type { Metadata } from "next";
import { isAdmin, isAdminConfigured } from "@/lib/adminAuth";
import { getServiceRoleClient } from "@/lib/supabaseClient";
import { caseStatusLabels, defaultCaseState } from "@/lib/caseData";
import { login, logout, updateSightingStatus, updateAdminNotes, togglePhotoPublished, deleteSighting, updateCaseStatus, addMapPoint } from "./actions";
import type { SightingStatus } from "@/lib/types";

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const statusOptions: SightingStatus[] = ["pendiente", "en_investigacion", "confirmado", "descartado"];

export default async function AdminPage() {
  const authed = await isAdmin();

  if (!authed) {
    return (
      <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-4">
        <h1 className="mb-1 text-2xl font-extrabold uppercase">Panel administrativo</h1>
        <p className="mb-5 text-sm text-inkmuted">Caso Nala y Bingo — acceso restringido.</p>
        {!isAdminConfigured() && (
          <p className="mb-4 rounded-xl bg-amber-tint p-3 text-xs text-amber">
            ADMIN_PASSWORD no está configurada todavía. Defínela en tu .env.local o en las variables de entorno de
            Vercel para poder entrar.
          </p>
        )}
        <form action={login} className="card space-y-3 p-4">
          <input type="password" name="password" placeholder="Contraseña" required className="input" />
          <button type="submit" className="w-full rounded-xl bg-accent px-4 py-3 font-bold text-white">
            Entrar
          </button>
        </form>
      </main>
    );
  }

  const db = getServiceRoleClient();
  const { data: sightings } = db
    ? await db.from("sightings").select("*").order("created_at", { ascending: false })
    : { data: [] as any[] };
  const { data: caseStateRow } = db ? await db.from("case_state").select("*").eq("id", 1).single() : { data: null };
  const caseState = caseStateRow ?? { status: defaultCaseState.status, note: defaultCaseState.note };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold uppercase">Panel administrativo</h1>
        <form action={logout}>
          <button className="text-sm font-semibold text-inksoft">Cerrar sesión</button>
        </form>
      </div>

      {!db && (
        <p className="mb-6 rounded-xl bg-amber-tint p-3 text-sm text-amber">
          Supabase no está configurado (ver <code>lib/supabaseClient.ts</code>). Conéctalo para ver y gestionar
          reportes reales.
        </p>
      )}

      {/* --- Estado general del caso --- */}
      <section className="card mb-8 p-4">
        <h2 className="mb-3 text-lg font-bold">Estado general del caso</h2>
        <form action={updateCaseStatus} className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(caseStatusLabels) as (keyof typeof caseStatusLabels)[]).map((key) => (
              <label key={key} className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm has-[:checked]:border-accent has-[:checked]:bg-accent-tint">
                <input type="radio" name="status" value={key} defaultChecked={caseState.status === key} />
                {caseStatusLabels[key].emoji} {caseStatusLabels[key].label}
              </label>
            ))}
          </div>
          <textarea name="note" placeholder="Nota interna sobre el estado (opcional)" defaultValue={caseState.note ?? ""} className="input" />
          <button type="submit" className="rounded-xl bg-accent px-4 py-2.5 font-bold text-white">
            Actualizar estado
          </button>
        </form>
      </section>

      {/* --- Agregar punto al mapa --- */}
      <section className="card mb-8 p-4">
        <h2 className="mb-3 text-lg font-bold">Agregar punto al mapa</h2>
        <form action={addMapPoint} className="grid gap-2.5">
          <select name="type" className="input" required>
            <option value="partida">⚪ Punto de partida</option>
            <option value="confirmado">🔴 Última ubicación confirmada</option>
            <option value="posible">🟡 Posible avistamiento</option>
            <option value="busqueda">🟠 Zona de búsqueda</option>
          </select>
          <input name="label" placeholder="Etiqueta (ej. Nuevo avistamiento)" required className="input" />
          <input name="address" placeholder="Dirección real a geocodificar" required className="input" />
          <textarea name="description" placeholder="Descripción" className="input" />
          <button type="submit" className="rounded-xl bg-accent px-4 py-2.5 font-bold text-white">
            Agregar punto
          </button>
        </form>
      </section>

      {/* --- Reportes --- */}
      <section>
        <h2 className="mb-3 text-lg font-bold">Avistamientos ({sightings?.length ?? 0})</h2>
        <div className="space-y-4">
          {(sightings ?? []).map((s) => (
            <div key={s.id} className="card p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <b>{s.which_dog}</b>
                <span className="font-mono text-xs text-inksoft">{new Date(s.created_at).toLocaleString("es-MX")}</span>
              </div>
              <p className="text-sm">
                {s.location} · {s.sighting_date} {s.sighting_time ?? ""} · Dirección: {s.direction ?? "—"} · ¿Sigue ahí?:{" "}
                {s.still_there ?? "—"}
              </p>
              {s.description && <p className="mt-1 text-sm text-inkmuted">{s.description}</p>}
              <p className="mt-2 text-xs text-inksoft">
                Reportado por: {s.reporter_name || "anónimo"} {s.reporter_phone ? `· ${s.reporter_phone}` : ""} (privado, no
                se publica)
              </p>

              <div className="my-3 flex flex-wrap gap-2">
                {statusOptions.map((opt) => (
                  <form key={opt} action={updateSightingStatus.bind(null, s.id, opt)}>
                    <button
                      className={`rounded-full px-3 py-1.5 font-mono text-[11px] uppercase ${
                        s.status === opt ? "bg-accent text-white" : "bg-surface2 text-inkmuted"
                      }`}
                    >
                      {opt.replace("_", " ")}
                    </button>
                  </form>
                ))}
              </div>

              <form action={updateAdminNotes.bind(null, s.id)} className="mb-2 flex gap-2">
                <input name="notes" defaultValue={s.admin_notes ?? ""} placeholder="Nota interna…" className="input" />
                <button className="rounded-xl bg-surface2 px-3 py-2.5 text-sm font-semibold">Guardar</button>
              </form>

              <div className="flex flex-wrap gap-2">
                <form action={togglePhotoPublished.bind(null, s.id, !s.photo_published)}>
                  <button className="rounded-xl border border-line px-3 py-2 text-xs font-semibold">
                    {s.photo_published ? "Ocultar foto públicamente" : "Publicar foto"}
                  </button>
                </form>
                <form action={deleteSighting.bind(null, s.id)}>
                  <button className="rounded-xl border border-red/40 px-3 py-2 text-xs font-semibold text-red">
                    Eliminar (spam/falso)
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
