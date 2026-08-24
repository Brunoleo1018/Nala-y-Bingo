"use client";

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="mt-3.5 w-full rounded-xl bg-red px-5 py-4 font-bold text-white"
    >
      🖨️ Imprimir ficha (A4)
    </button>
  );
}
