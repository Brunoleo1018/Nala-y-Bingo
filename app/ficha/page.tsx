import type { Metadata } from "next";
import { PrintableSheet } from "@/components/PrintableSheet";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Ficha de búsqueda imprimible",
  description: "Ficha lista para imprimir en A4 con la información de búsqueda de Nala y Bingo.",
};

// Ruta dedicada para que un reportero o vecino pueda llegar directo a la
// ficha imprimible sin tener que navegar el resto de la página (útil como
// enlace directo desde WhatsApp o desde un cartel con QR).
export default function FichaPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <div className="card p-5">
        <PrintableSheet />
      </div>
      <PrintButton />
      <div id="ficha-print" className="hidden">
        <div className="p-[10mm]">
          <PrintableSheet />
        </div>
      </div>
    </main>
  );
}
