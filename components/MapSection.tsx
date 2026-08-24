"use client";
import dynamic from "next/dynamic";

// ssr:false es obligatorio: Leaflet accede a `window` al montarse y
// rompería el renderizado en el servidor si no se difiere al cliente.
const SearchMap = dynamic(() => import("./SearchMap").then((m) => m.SearchMap), {
  ssr: false,
  loading: () => (
    <div className="flex h-[320px] items-center justify-center rounded-card border border-line bg-surface2 font-mono text-xs text-inksoft">
      Cargando mapa…
    </div>
  ),
});

export function MapSection() {
  return (
    <section id="mapa" className="border-b border-line px-4 py-11">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <p className="eyebrow mb-2.5">
            <span className="font-semibold text-accent">03</span> Mapa de búsqueda
          </p>
          <h2 className="text-[28px] font-extrabold uppercase">¿Dónde los buscamos?</h2>
        </header>
        <SearchMap />
      </div>
    </section>
  );
}
