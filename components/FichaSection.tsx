import { PrintableSheet } from "./PrintableSheet";
import { QrBlock } from "./QrBlock";
import { PrintButton } from "./PrintButton";

export async function FichaSection() {
  return (
    <section id="ficha" className="px-4 py-11">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <p className="eyebrow mb-2.5">
            <span className="font-semibold text-accent">10</span> Material imprimible
          </p>
          <h2 className="text-[28px] font-extrabold uppercase">Ficha de búsqueda</h2>
          <p className="mt-2 max-w-[60ch] text-inkmuted">
            Lista para imprimir en tamaño A4 y colocar en postes, comercios o vidrios de autos.
          </p>
        </header>

        <div className="card p-5">
          <PrintableSheet />
        </div>
        <PrintButton />

        <div className="mt-5.5 mt-[22px]">
          <QrBlock />
        </div>
      </div>

      {/* Copia aislada, oculta en pantalla, visible solo al imprimir (ver @media print) */}
      <div id="ficha-print" className="hidden">
        <div className="p-[10mm]">
          <PrintableSheet />
        </div>
      </div>
    </section>
  );
}
