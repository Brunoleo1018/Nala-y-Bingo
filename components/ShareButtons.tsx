"use client";
import { buildShareText } from "@/lib/shareMessages";

export function NativeShareButton() {
  function handleShare() {
    const url = window.location.href.split("#")[0];
    const text = buildShareText(url);
    if (navigator.share) {
      navigator.share({ title: "Buscamos a Nala y Bingo", text, url }).catch(() => {});
    } else {
      document.getElementById("difusion")?.scrollIntoView({ behavior: "smooth" });
    }
  }
  return (
    <button
      onClick={handleShare}
      className="flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface px-5 py-4 font-bold"
    >
      📲 COMPARTIR
    </button>
  );
}
