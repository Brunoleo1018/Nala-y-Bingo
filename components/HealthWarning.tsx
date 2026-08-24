import { caseInfo } from "@/lib/caseData";

export function HealthWarning() {
  const { nala, bingo } = caseInfo.dogs;
  return (
    <section id="salud" className="border-b border-line px-4 py-11">
      <div className="mx-auto max-w-2xl rounded-card border-[1.5px] border-amber bg-amber-tint p-5">
        <p className="eyebrow mb-2.5 text-amber">
          ⚠️ <span className="font-semibold text-amber">05</span> Urgente
        </p>
        <h2 className="text-[22px] font-extrabold uppercase text-amber">Necesitan medicación</h2>
        <div className="my-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[10px] bg-surface p-3.5 text-[14.5px]">
            <b className="mb-0.5 block font-display text-[17px] uppercase">{nala.name}</b>
            {nala.health}
          </div>
          <div className="rounded-[10px] bg-surface p-3.5 text-[14.5px]">
            <b className="mb-0.5 block font-display text-[17px] uppercase">{bingo.name}</b>
            {bingo.health}
          </div>
        </div>
        <div className="rounded-[10px] bg-surface p-3.5 text-sm font-semibold">
          Si los encuentras, por favor NO los alejes ni los persigas. Si es seguro hacerlo, toma una fotografía, registra
          la ubicación y contáctanos inmediatamente.
        </div>
        <p className="mt-3 text-[13px] text-inkmuted">
          {caseInfo.dogs.nala.name} y {caseInfo.dogs.bingo.name}: {caseInfo.additionalFacts.notSterilized}
        </p>
      </div>
    </section>
  );
}
