"use client";

export function FloatingButton() {
  function handleClick() {
    document.getElementById("reportar")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => {
      const first = document.querySelector<HTMLInputElement>("#reportar input");
      first?.focus({ preventScroll: true });
    }, 400);
  }

  return (
    <button
      onClick={handleClick}
      aria-label="Reportar avistamiento"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-red px-5 py-4 font-bold text-white shadow-[0_6px_20px_-4px_rgba(174,58,44,0.55)] active:scale-[0.97]"
    >
      <span className="h-2 w-2 animate-pulse-dot rounded-full bg-white" aria-hidden />
      LOS VI
    </button>
  );
}
