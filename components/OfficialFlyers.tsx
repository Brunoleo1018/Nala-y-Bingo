import Image from "next/image";

const flyers = [
  { src: "/flyers/flyer-1.jpg", alt: "Cartel físico ¡Se escaparon! Nala y Bingo" },
  { src: "/flyers/flyer-2.jpg", alt: "Cartel físico Se busca Nala y Bingo" },
];

// Los mismos carteles que se están repartiendo/pegando en la zona, para que
// quien los vea en la calle y luego encuentre esta página sepa que es el
// mismo caso.
export function OfficialFlyers() {
  return (
    <section id="carteles" className="border-b border-line px-4 py-11">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <p className="eyebrow mb-2.5">Carteles oficiales</p>
          <h2 className="text-[28px] font-extrabold uppercase">Así se ven en la calle</h2>
          <p className="mt-2 max-w-[60ch] text-inkmuted">
            Estos son los carteles físicos que estamos repartiendo y pegando en la zona. Si ves uno igual, es este
            mismo caso — la información de contacto es la misma en ambos lados.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-3">
          {flyers.map((f) => (
            <div key={f.src} className="relative aspect-[3/5] overflow-hidden rounded-card border border-line bg-surface2">
              <Image src={f.src} alt={f.alt} fill sizes="(max-width: 640px) 50vw, 320px" className="object-cover object-top" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
