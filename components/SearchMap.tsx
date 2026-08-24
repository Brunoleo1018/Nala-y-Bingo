"use client";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { mapPoints, mapPointStyle, type StaticMapPoint } from "@/lib/mapPoints";
import { caseInfo } from "@/lib/caseData";
import { supabase } from "@/lib/supabaseClient";
import type { MapPointType } from "@/lib/types";

interface GeocodedPoint extends StaticMapPoint {
  lat: number;
  lng: number;
  approximate: boolean; // true si se usó una dirección candidata más genérica que la primera
}

const CACHE_KEY = "nala-bingo-geocode-cache-v1";
// Centro aproximado de Tlalnepantla de Baz, Edomex — solo como vista inicial
// del mapa mientras se geocodifican los puntos reales. No representa un
// punto del caso.
const FALLBACK_CENTER: [number, number] = [19.5401, -99.1959];

// ---------------------------------------------------------------------------
// Geocodifica las direcciones reales del caso contra la API pública de
// OpenStreetMap Nominatim, en el navegador de quien visita la página, y
// cachea el resultado en localStorage. No usamos coordenadas inventadas.
//
// A escala de producción se recomienda geocodificar una sola vez en el
// servidor (o a mano, verificando en Google Maps) y guardar lat/lng
// directamente en lib/mapPoints.ts — evita depender de Nominatim en cada
// visita y respeta mejor su política de uso.
// ---------------------------------------------------------------------------
async function geocode(address: string): Promise<{ lat: number; lng: number } | null> {
  try {
    const cacheRaw = localStorage.getItem(CACHE_KEY);
    const cache: Record<string, { lat: number; lng: number }> = cacheRaw ? JSON.parse(cacheRaw) : {};
    if (cache[address]) return cache[address];

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=es&q=${encodeURIComponent(address)}`
    );
    if (!res.ok) return null;
    const results = await res.json();
    if (!results?.[0]) return null;
    const point = { lat: parseFloat(results[0].lat), lng: parseFloat(results[0].lon) };
    cache[address] = point;
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    return point;
  } catch {
    return null;
  }
}

export function SearchMap() {
  const [points, setPoints] = useState<GeocodedPoint[] | null>(null);
  const [failed, setFailed] = useState<StaticMapPoint[]>([]);
  // Puntos que Bruno agrega desde /admin → "Agregar punto al mapa" cada vez
  // que confirma un avistamiento nuevo (por ejemplo, uno que le llegó por
  // WhatsApp). Se suman a los puntos fijos del caso — nunca los reemplazan.
  const [allPoints, setAllPoints] = useState<StaticMapPoint[]>(mapPoints);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!supabase) return;
      const { data, error } = await supabase
        .from("map_points")
        .select("id, type, label, description, address")
        .order("created_at", { ascending: false });
      if (!error && data && !cancelled) {
        const dynamicPoints: StaticMapPoint[] = data.map((row) => ({
          id: `db-${row.id}`,
          type: row.type as MapPointType,
          label: row.label,
          description: row.description,
          addresses: [row.address],
        }));
        setAllPoints([...mapPoints, ...dynamicPoints]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const resolved: GeocodedPoint[] = [];
      const notFound: StaticMapPoint[] = [];
      for (const p of allPoints) {
        // Intenta cada dirección candidata, de la más específica a la más
        // general, hasta que Nominatim reconozca alguna. Nunca se inventa
        // una coordenada: si ninguna candidata resuelve, el punto se omite
        // del mapa (queda en la lista de "no se pudo ubicar").
        let hit: { lat: number; lng: number } | null = null;
        let approximate = false;
        for (let i = 0; i < p.addresses.length; i++) {
          hit = await geocode(p.addresses[i]);
          if (hit) {
            approximate = i > 0;
            break;
          }
        }
        if (hit) resolved.push({ ...p, ...hit, approximate });
        else notFound.push(p);
      }
      if (!cancelled) {
        setPoints(resolved);
        setFailed(notFound);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [allPoints]);

  const center: [number, number] =
    points && points.length ? [points[0].lat, points[0].lng] : FALLBACK_CENTER;

  return (
    <div>
      <div className="overflow-hidden rounded-card border border-line">
        {points === null ? (
          <div className="flex h-[320px] items-center justify-center bg-surface2 font-mono text-xs text-inksoft">
            Cargando mapa…
          </div>
        ) : (
          <MapContainer center={center} zoom={13} scrollWheelZoom={false} style={{ height: 340, width: "100%" }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {points.map((p) => (
              <CircleMarker
                key={p.id}
                center={[p.lat, p.lng]}
                radius={11}
                pathOptions={{ color: mapPointStyle[p.type].color, fillColor: mapPointStyle[p.type].color, fillOpacity: 0.85 }}
              >
                <Popup>
                  <b>{p.label}</b>
                  <br />
                  {p.description}
                  {p.approximate && (
                    <>
                      <br />
                      <i>(ubicación aproximada — Nominatim no reconoció la dirección exacta)</i>
                    </>
                  )}
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        )}
      </div>

      <div className="mt-4 grid gap-2.5">
        {allPoints.map((p) => (
          <div key={p.id} className="flex items-start gap-2.5 text-sm">
            <span className="mt-1 h-3 w-3 flex-none rounded-full" style={{ background: mapPointStyle[p.type].color }} />
            <div>
              <b className="block">
                {p.label}{" "}
                <span className={`ml-1.5 rounded-full px-2 py-0.5 font-mono text-[10.5px] uppercase ${mapPointStyle[p.type].badge}`}>
                  {mapPointStyle[p.type].badgeText}
                </span>
              </b>
              <span className="text-inkmuted">{p.description}</span>
            </div>
          </div>
        ))}
      </div>

      {failed.length > 0 && (
        <p className="mt-3 text-xs text-inksoft">
          No se pudo ubicar automáticamente: {failed.map((f) => f.label).join(", ")}. Usa los enlaces de Google Maps en la
          sección &quot;¿Dónde buscar?&quot;.
        </p>
      )}

      <div className="mt-3 grid gap-2">
        <a
          className="rounded-lg border border-line bg-surface px-3.5 py-2.5 text-center text-sm font-semibold text-accent no-underline"
          target="_blank"
          rel="noopener"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(caseInfo.disappearance.address)}`}
        >
          📍 Ver última ubicación confirmada en Google Maps
        </a>
      </div>
    </div>
  );
}
