import { SightingForm } from "./SightingForm";

export function SightingFormSection() {
  return (
    <section id="reportar" className="border-b border-line px-4 py-11">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <p className="eyebrow mb-2.5">
            <span className="font-semibold text-accent">02</span> Formulario de avistamiento
          </p>
          <h2 className="text-[28px] font-extrabold uppercase">¿Los viste?</h2>
          <p className="mt-2 max-w-[60ch] text-inkmuted">
            Cuéntanos lo que viste. Toma menos de un minuto y puede ser justo lo que necesitamos.
          </p>
        </header>
        <SightingForm />
      </div>
    </section>
  );
}
