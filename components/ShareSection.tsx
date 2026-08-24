"use client";
import { useEffect, useState } from "react";
import { buildShareText } from "@/lib/shareMessages";

export function ShareSection() {
  const [preview, setPreview] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPreview(buildShareText(window.location.href.split("#")[0]));
  }, []);

  function shareTo(net: "whatsapp" | "x" | "facebook" | "telegram") {
    const url = window.location.href.split("#")[0];
    const text = buildShareText(url);
    const encodedText = encodeURIComponent(text);
    const encodedUrl = encodeURIComponent(url);
    const targets: Record<string, string> = {
      whatsapp: `https://wa.me/?text=${encodedText}`,
      x: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
      telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
    };
    window.open(targets[net], "_blank", "noopener");
  }

  async function copyLink() {
    const url = window.location.href.split("#")[0];
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copia el enlace:", url);
    }
  }

  return (
    <section id="difusion" className="border-b border-line px-4 py-11">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <p className="eyebrow mb-2.5">
            <span className="font-semibold text-accent">08</span> Ayúdanos a difundir
          </p>
          <h2 className="text-[28px] font-extrabold uppercase">Comparte el caso</h2>
        </header>

        <pre className="mb-3.5 whitespace-pre-wrap rounded-xl bg-surface2 p-3.5 font-mono text-[13.5px] leading-relaxed text-inkmuted">
          {preview}
        </pre>

        <div className="grid grid-cols-2 gap-2.5">
          <button onClick={() => shareTo("whatsapp")} className="rounded-xl border border-line bg-surface px-4 py-3.5 font-bold">
            💬 WhatsApp
          </button>
          <button onClick={() => shareTo("x")} className="rounded-xl border border-line bg-surface px-4 py-3.5 font-bold">
            ✕ X
          </button>
          <button onClick={() => shareTo("facebook")} className="rounded-xl border border-line bg-surface px-4 py-3.5 font-bold">
            📘 Facebook
          </button>
          <button onClick={() => shareTo("telegram")} className="rounded-xl border border-line bg-surface px-4 py-3.5 font-bold">
            ✈️ Telegram
          </button>
        </div>
        <button onClick={copyLink} className="mt-2.5 w-full rounded-xl bg-surface2 px-4 py-3.5 font-bold">
          {copied ? "✓ Enlace copiado" : "🔗 Copiar enlace"}
        </button>
      </div>
    </section>
  );
}
