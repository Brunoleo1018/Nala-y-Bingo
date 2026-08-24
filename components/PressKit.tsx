import { caseInfo } from "@/lib/caseData";
import { whatsAppLink } from "@/lib/shareMessages";

export function PressKit() {
  const { disappearance, contact } = caseInfo;
  return (
    <section id="medios" className="border-b border-line px-4 py-11">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <p className="eyebrow mb-2.5">
            <span className="font-semibold text-accent">09</span> Sala de prensa
          </p>
          <h2 className="text-[28px] font-extrabold uppercase">Para medios y reporteros</h2>
        </header>

        <div className="rounded-card bg-accent-strong p-5 text-white">
          <h3 className="text-xl font-extrabold uppercase">Resumen del caso</h3>
          <p className="mt-3 max-w-[65ch] text-[15px] text-white/85">
            Nala y Bingo, cruza de French Poodle con Maltés, salieron de casa el sábado 22 de agosto de 2026 a las{" "}
            {disappearance.departure.time} en {disappearance.departure.place}. La última vez que se les vio con
            evidencia fue a las {disappearance.time}, en {disappearance.address}, con dirección{" "}
            {disappearance.directionSeen.toLowerCase()}. No llevaban collar. Ambos requieren medicación constante — Nala
            por problemas de piel y columna, Bingo por problemas renales. Existen posibles avistamientos sin confirmar
            en la zona de Tequexquináhuac; la búsqueda también cubre Gustavo Baz y Barrientos.
          </p>

          <dl className="my-4.5 my-[18px] grid gap-2 font-mono text-[13px]">
            <Fact label="Fecha" value={disappearance.dateLabel} />
            <Fact label="Salieron de casa" value={`${disappearance.departure.time} — ${disappearance.departure.place}`} />
            <Fact label="Última ubicación" value={`${disappearance.time} — ${disappearance.address}`} />
            <Fact label="Dirección vista" value={disappearance.directionSeen} />
            <Fact label="Contacto" value={`${contact.name} — ${contact.whatsappDisplay} / ${contact.whatsapp2Display}`} />
          </dl>

          <div className="flex flex-wrap gap-2.5">
            <a href="#ficha" className="rounded-xl bg-white px-4 py-3 font-bold text-accent-strong">
              📄 Descargar ficha de búsqueda
            </a>
            <a
              href={whatsAppLink(contact.whatsapp, "")}
              target="_blank"
              rel="noopener"
              className="rounded-xl border border-white/35 bg-white/10 px-4 py-3 font-bold text-white"
            >
              Contactar a Bruno
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <dt className="min-w-[120px] font-semibold text-white">{label}</dt>
      <dd className="text-white/85">{value}</dd>
    </div>
  );
}
