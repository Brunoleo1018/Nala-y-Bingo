import Image from "next/image";
import { caseInfo } from "@/lib/caseData";
import { DaysCounter } from "./DaysCounter";
import { NativeShareButton } from "./ShareButtons";
import type { CaseState } from "@/lib/types";

const photos = [
  { src: "/images/nala.jpg", name: "Nala", alt: "Nala, hembra cruza de French Poodle con Maltés" },
  { src: "/images/bingo.jpg", name: "Bingo", alt: "Bingo, macho cruza de French Poodle con Maltés" },
];

export function HeroAlert({ caseState }: { caseState?: CaseState }) {
  const { disappearance, contact } = caseInfo;
  return (
    <section id="alerta" className="border-b border-line px-4 pb-11 pt-7">
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow mb-2.5 flex flex-wrap items-center gap-2">
          <span className="font-semibold text-accent">CASO ACTIVO</span> · Actualizado hoy
          {caseInfo.additionalFacts.rewardOffered && (
            <span className="rounded-full bg-amber-tint px-2.5 py-1 font-mono text-[10.5px] font-semibold normal-case tracking-normal text-amber">
              🏆 Se ofrece recompensa
            </span>
          )}
        </p>
        <h1 className="text-[clamp(34px,9vw,52px)] font-black uppercase leading-[0.98]">
          Nala y Bingo
          <br />
          siguen <span className="text-red">desaparecidos</span>
        </h1>
        <p className="mt-3.5 max-w-[60ch] text-[17px] text-inkmuted">
          Dos perritos desaparecieron juntos en Tlalnepantla, Estado de México. Necesitamos tu ayuda para encontrarlos.
        </p>

        {caseState?.note && (
          // Nota de actualización que Bruno escribe desde /admin ("Estado
          // general del caso") cada vez que él mismo confirma un avistamiento
          // nuevo que le llega por WhatsApp — es la forma más rápida de
          // reflejarlo en la página sin tocar código ni el mapa.
          <div className="mt-3.5 rounded-xl border-[1.5px] border-accent bg-accent-tint px-4 py-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-accent">
              🟢 Última actualización confirmada por Bruno
            </p>
            <p className="mt-1 text-[15px] font-semibold">{caseState.note}</p>
          </div>
        )}

        <div className="my-5 grid grid-cols-2 gap-2.5">
          {photos.map((p) => (
            <div key={p.name} className="relative aspect-[1/1.05] overflow-hidden rounded-card border border-line bg-surface2">
              <Image src={p.src} alt={p.alt} fill priority sizes="(max-width: 640px) 50vw, 320px" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/55 to-transparent px-3 pb-3 pt-2.5 font-display text-[22px] font-extrabold text-white">
                {p.name}
              </span>
            </div>
          ))}
        </div>

        <div className="card mt-1.5 p-4">
          <Row label={"Salieron\nde casa"}>
            {disappearance.departure.time} — {disappearance.departure.place.split(",")[0]}
            <span className="mt-0.5 block text-[13.5px] font-normal text-inkmuted">San Miguel Xochimanga, Tlalnepantla</span>
          </Row>
          <Row label={"Última ubicación\nconfirmada"}>
            {disappearance.address.split(",")[0] + ", " + disappearance.address.split(",")[1]}
            <span className="mt-0.5 block text-[13.5px] font-normal text-inkmuted">
              {disappearance.address.split(",").slice(2).join(",").trim()} · {disappearance.time} — con evidencia, dirección{" "}
              {disappearance.directionSeen.toLowerCase()}
            </span>
          </Row>
          <Row label={"Tiempo\ntranscurrido"} last>
            <DaysCounter />
          </Row>
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(disappearance.address)}`}
          target="_blank"
          rel="noopener"
          className="mt-2.5 flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-accent"
        >
          📍 Ver última ubicación confirmada en Google Maps
        </a>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          <a
            href="#reportar"
            className="flex items-center justify-center gap-2 rounded-xl bg-red px-5 py-4 text-center font-bold text-white"
          >
            🚨 LOS VI / REPORTAR
          </a>
          <NativeShareButton />
          <a
            href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, tengo información sobre Nala y Bingo")}`}
            target="_blank"
            rel="noopener"
            className="flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-4 font-bold text-white"
          >
            💬 WHATSAPP
          </a>
        </div>
        <p className="mt-2.5 text-center text-xs text-inksoft">
          También puedes escribir directo al{" "}
          <a href={`https://wa.me/${contact.whatsapp2}`} target="_blank" rel="noopener" className="font-semibold text-accent">
            {contact.whatsapp2Display}
          </a>
        </p>
      </div>
    </section>
  );
}

function Row({ label, children, last }: { label: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={`flex gap-3 py-2.5 ${last ? "" : "border-b border-dashed border-line"}`}>
      <span className="w-28 flex-none whitespace-pre-line pt-0.5 font-mono text-[11px] uppercase tracking-wide text-inksoft">
        {label}
      </span>
      <span className="text-[15.5px] font-semibold">{children}</span>
    </div>
  );
}
