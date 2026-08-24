import Image from "next/image";
import { caseInfo } from "@/lib/caseData";

export function IdentificationCards() {
  const { nala, bingo } = caseInfo.dogs;
  return (
    <section id="identificacion" className="border-b border-line px-4 py-11">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <p className="eyebrow mb-2.5">
            <span className="font-semibold text-accent">04</span> Cómo reconocerlos
          </p>
          <h2 className="text-[28px] font-extrabold uppercase">Identifícalos</h2>
          <p className="mt-2 max-w-[60ch] text-inkmuted">
            Ambos son cruza de French Poodle con Maltés y no llevaban collar. Estas señas ayudan a distinguirlos.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card name={nala.name} sex={nala.sex} traits={nala.traits} dotClass="bg-red" photoSrc="/images/nala.jpg" />
          <Card name={bingo.name} sex={bingo.sex} traits={bingo.traits} dotClass="bg-orange" photoSrc="/images/bingo.jpg" />
        </div>
      </div>
    </section>
  );
}

function Card({
  name,
  sex,
  traits,
  dotClass,
  photoSrc,
}: {
  name: string;
  sex: string;
  traits: readonly string[];
  dotClass: string;
  photoSrc: string;
}) {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center gap-3 border-b border-line px-4.5 px-[18px] py-4">
        <div className="relative h-14 w-14 flex-none overflow-hidden rounded-[10px] bg-surface2">
          <Image src={photoSrc} alt={name} fill sizes="56px" className="object-cover" />
        </div>
        <div>
          <h3 className="text-2xl font-extrabold uppercase">{name}</h3>
          <span className="font-mono text-[11.5px] uppercase text-inksoft">{sex}</span>
        </div>
      </div>
      <ul className="grid gap-2.5 px-[18px] py-4">
        {traits.map((t) => (
          <li key={t} className="flex items-start gap-2.5 text-[14.5px]">
            <span className={`mt-[7px] h-1.5 w-1.5 flex-none rounded-full ${dotClass}`} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
