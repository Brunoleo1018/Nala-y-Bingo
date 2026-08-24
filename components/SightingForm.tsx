"use client";
import { useState, type FormEvent } from "react";
import { caseInfo } from "@/lib/caseData";
import { buildSightingWhatsAppMessage, mapsLinkFromText, whatsAppLink } from "@/lib/shareMessages";
import { supabase } from "@/lib/supabaseClient";
import type { WhichDog } from "@/lib/types";

const PHOTO_BUCKET = "sighting-photos";

// Sube la foto/video directo a Supabase Storage desde el navegador de quien
// reporta (con la clave anon — la política del bucket solo permite subir,
// nunca listar ni leer el contenido de otros). Devuelve la ruta guardada
// dentro del bucket, o null si no hay Supabase configurado o algo falla —
// en ese caso el reporte se sigue enviando igual, solo sin la foto adjunta
// en la base de datos (la persona puede adjuntarla directo en WhatsApp).
async function uploadSightingPhoto(file: File): Promise<string | null> {
  if (!supabase) return null;
  try {
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from(PHOTO_BUCKET).upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });
    if (error) {
      console.error("Error subiendo foto:", error.message);
      return null;
    }
    return path;
  } catch (err) {
    console.error("Error subiendo foto:", err);
    return null;
  }
}

const whichDogOptions: WhichDog[] = ["Nala", "Bingo", "Ambos", "No estoy seguro"];
const stillThereOptions = ["Sí, sigue ahí", "Ya no estaba", "No lo sé"] as const;

export function SightingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [waHref, setWaHref] = useState("#");
  const [fileName, setFileName] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [locationText, setLocationText] = useState("");
  const locationMapsLink = mapsLinkFromText(locationText);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const data = {
      whichDog: String(fd.get("cual") || ""),
      date: String(fd.get("fecha") || ""),
      time: String(fd.get("hora") || ""),
      location: String(fd.get("ubicacion") || ""),
      direction: String(fd.get("direccion") || ""),
      stillThere: String(fd.get("sigueAhi") || ""),
      description: String(fd.get("descripcion") || ""),
      name: String(fd.get("nombre") || ""),
      phone: String(fd.get("telefono") || ""),
    };

    // Si adjuntaron foto/video y Supabase está configurado, se sube primero
    // al bucket 'sighting-photos'. Queda oculta (photo_published = false)
    // hasta que alguien del panel /admin la revise y apruebe — nunca se
    // publica automáticamente.
    let photoPath: string | null = null;
    if (photoFile) {
      photoPath = await uploadSightingPhoto(photoFile);
    }

    // -------------------------------------------------------------------
    // BACKEND: intenta guardar en Supabase vía /api/sightings. La API route
    // ya está lista (ver app/api/sightings/route.ts) y cae con seguridad si
    // Supabase todavía no está configurado — el envío por WhatsApp de abajo
    // sucede siempre, pase lo que pase con esta llamada.
    // -------------------------------------------------------------------
    setSaveState("saving");
    try {
      const res = await fetch("/api/sightings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, photoPath }),
      });
      setSaveState(res.ok ? "saved" : "error");
    } catch {
      setSaveState("error");
    }

    const message = buildSightingWhatsAppMessage(data);
    const url = whatsAppLink(caseInfo.contact.whatsapp, message);
    setWaHref(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener");
  }

  if (submitted) {
    return (
      <div className="card p-7 text-center">
        <div className="mx-auto mb-3.5 flex h-13 w-13 items-center justify-center rounded-full bg-accent text-2xl text-white" style={{ width: 52, height: 52 }}>
          ✓
        </div>
        <h3 className="text-xl font-semibold">Gracias.</h3>
        <p className="mx-auto mt-2 max-w-[50ch] text-inkmuted">
          Tu información puede ayudarnos a encontrarlos. Si no se abrió WhatsApp automáticamente, toca el botón de abajo.
        </p>
        <a href={waHref} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-4 font-bold text-white">
          💬 Abrir WhatsApp con mi reporte
        </a>
        {saveState === "error" && (
          <p className="mt-3 text-xs text-inksoft">
            (Nota técnica: aún no se pudo guardar en la base de datos — probablemente Supabase no está configurado todavía. Tu reporte por WhatsApp sí se envió.)
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-5">
      <Field label="¿A cuál viste?">
        <div className="grid grid-cols-2 gap-2">
          {whichDogOptions.map((opt) => (
            <label
              key={opt}
              className="flex cursor-pointer items-center gap-2 rounded-xl border-[1.5px] border-line px-3 py-3 text-[14.5px] font-semibold has-[:checked]:border-accent has-[:checked]:bg-accent-tint"
            >
              <input type="radio" name="cual" value={opt} required className="h-[17px] w-[17px] accent-accent" />
              {opt}
            </label>
          ))}
        </div>
      </Field>

      <Field label="Fecha del avistamiento" htmlFor="fecha">
        <input type="date" id="fecha" name="fecha" required className="input" />
      </Field>

      <Field label="Hora aproximada" htmlFor="hora">
        <input type="time" id="hora" name="hora" className="input" />
      </Field>

      <Field label="Ubicación (calle, colonia, referencia)" htmlFor="ubicacion">
        <input
          type="text"
          id="ubicacion"
          name="ubicacion"
          required
          placeholder="Ej. Av. Gustavo Baz, cerca del puente…"
          className="input"
          value={locationText}
          onChange={(e) => setLocationText(e.target.value)}
        />
        {locationMapsLink && (
          <a href={locationMapsLink} target="_blank" rel="noopener" className="mt-1.5 inline-block font-mono text-xs font-semibold text-accent">
            📍 Ver esta ubicación en Google Maps
          </a>
        )}
      </Field>

      <Field label="¿En qué dirección iba?" htmlFor="direccion">
        <input type="text" id="direccion" name="direccion" placeholder="Ej. hacia Periférico, hacia el mercado…" className="input" />
      </Field>

      <Field label="¿Sigue ahí?">
        <div className="grid grid-cols-2 gap-2">
          {stillThereOptions.map((opt) => (
            <label
              key={opt}
              className="flex cursor-pointer items-center gap-2 rounded-xl border-[1.5px] border-line px-3 py-3 text-[14.5px] font-semibold has-[:checked]:border-accent has-[:checked]:bg-accent-tint"
            >
              <input type="radio" name="sigueAhi" value={opt} className="h-[17px] w-[17px] accent-accent" />
              {opt}
            </label>
          ))}
        </div>
      </Field>

      <Field label="Descripción adicional" htmlFor="descripcion">
        <textarea
          id="descripcion"
          name="descripcion"
          placeholder="Color, tamaño, comportamiento, si llevaba algo puesto, estado general…"
          className="input min-h-[88px] resize-y"
        />
      </Field>

      <Field label="Fotografía o video (opcional)" htmlFor="foto">
        <label
          htmlFor="foto"
          className="block cursor-pointer rounded-xl border-[1.5px] border-dashed border-line bg-surface2 px-3.5 py-4.5 text-center text-sm text-inkmuted"
        >
          📷 Toca para adjuntar una foto o video
        </label>
        <input
          type="file"
          id="foto"
          name="foto"
          accept="image/*,video/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0] || null;
            setPhotoFile(f);
            setFileName(f?.name || "");
          }}
        />
        {fileName && <p className="mt-2 font-mono text-xs text-accent">Seleccionado: {fileName}</p>}
        <p className="mt-1 text-xs text-inksoft">
          Al enviar, se abrirá WhatsApp con tu reporte — ahí también puedes adjuntar la foto o video directamente en el
          chat. Si el caso ya tiene la base de datos conectada, tu foto además queda guardada con el reporte, oculta hasta
          que el equipo de búsqueda la revise y decida publicarla.
        </p>
      </Field>

      <Field label="Tu nombre (opcional)" htmlFor="nombre">
        <input type="text" id="nombre" name="nombre" placeholder="Opcional" className="input" />
      </Field>

      <Field label="Tu teléfono / WhatsApp (opcional)" htmlFor="telefono">
        <input type="tel" id="telefono" name="telefono" placeholder="Opcional, por si necesitamos más datos" className="input" />
      </Field>

      <button type="submit" className="w-full rounded-xl bg-red px-5 py-4 font-bold text-white">
        ENVIAR AVISTAMIENTO
      </button>
      <p className="mt-3.5 rounded-xl bg-surface2 p-3.5 text-[13px] text-inksoft">
        Tu reporte se envía directamente por WhatsApp a Bruno, quien coordina la búsqueda, y además queda registrado en la
        base de datos del caso. Todos los reportes quedan como <b>&quot;Pendiente&quot;</b> hasta ser revisados — nada se marca
        como confirmado automáticamente.
      </p>
    </form>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <label htmlFor={htmlFor} className="mb-1.5 block text-[14.5px] font-bold">
        {label}
      </label>
      {children}
    </div>
  );
}
