import { caseStatusLabels, defaultCaseState } from "@/lib/caseData";

const links = [
  { href: "#reportar", label: "🚨 Reportar" },
  { href: "#mapa", label: "Mapa" },
  { href: "#identificacion", label: "Identificación" },
  { href: "#zonas", label: "Zonas" },
  { href: "#medios", label: "Prensa" },
  { href: "#ficha", label: "Ficha" },
];

// `caseState` se pasa desde app/page.tsx, que lo lee de Supabase cuando está
// configurado (ver getCaseState en app/page.tsx) y cae a defaultCaseState si no.
export function TopBar({ status = defaultCaseState.status }: { status?: keyof typeof caseStatusLabels }) {
  const s = caseStatusLabels[status];
  const isUrgent = status === "desaparecidos";
  return (
    <div className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 px-4 py-2.5">
        <span className="font-mono text-[11px] tracking-wide text-inksoft">CASO · NALA &amp; BINGO · TLALNEPANTLA</span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-red-tint px-2.5 py-1.5 font-mono text-xs font-semibold text-red">
          {isUrgent && <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-red" aria-hidden />}
          {s.emoji} {s.label.toUpperCase()}
        </span>
      </div>
      <nav aria-label="Navegación rápida" className="flex gap-2 overflow-x-auto px-4 pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="flex-none rounded-full bg-surface2 px-3 py-1.5 font-mono text-xs text-inkmuted no-underline"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
