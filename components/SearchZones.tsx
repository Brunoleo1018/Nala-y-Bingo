import { caseInfo } from "@/lib/caseData";

export function SearchZones() {
  return (
    <section id="zonas" className="border-b border-line px-4 py-11">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <p className="eyebrow mb-2.5">
            <span className="font-semibold text-accent">06</span> Línea de búsqueda
          </p>
          <h2 className="text-[28px] font-extrabold uppercase">¿Dónde buscar?</h2>
          <p className="mt-2 max-w-[60ch] text-inkmuted">
            La búsqueda se está ampliando desde el punto de partida. No afirmamos que estuvieron en todas estas zonas — es
            el radio que estamos cubriendo.
          </p>
        </header>

        <div className="grid gap-2.5">
          {caseInfo.searchZones.map((zone, i) => (
            <div key={zone.name} className="flex items-center justify-between gap-2.5 rounded-xl border border-line bg-surface px-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className="w-5 font-mono text-[13px] text-inksoft">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <b className="block text-[15px]">{zone.name}</b>
                  <span className="text-[12.5px] text-inksoft">{zone.note}</span>
                </div>
              </div>
              <a
                target="_blank"
                rel="noopener"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(zone.query)}`}
                className="whitespace-nowrap font-mono text-xs font-semibold text-accent no-underline"
              >
                Mapa ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
