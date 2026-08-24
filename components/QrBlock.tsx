import QRCode from "qrcode";
import { caseInfo } from "@/lib/caseData";

// Server Component: genera el QR real en el servidor (build/request time).
// Apunta directo a un chat de WhatsApp con Bruno (número real de
// caseInfo.contact, con mensaje precargado) — así quien escanea el cartel
// puede reportar un avistamiento con un solo toque, sin pasar primero por
// la página.
const whatsappMessage = "Hola, tengo información sobre Nala y Bingo. Los vi en:";
const qrTarget = `https://wa.me/${caseInfo.contact.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

export async function QrBlock() {
  const svg = await QRCode.toString(qrTarget, {
    type: "svg",
    margin: 1,
    color: { dark: "#1A1F1C", light: "#FFFFFF" },
  });

  return (
    <div className="flex flex-col items-center gap-3.5 rounded-card border border-line bg-surface p-6 shadow-sm">
      <div
        className="w-[180px] rounded-[10px] border border-line bg-white p-3"
        // El SVG viene de la librería `qrcode` (MIT), generado en el servidor
        // a partir de qrTarget — no hay contenido de usuario aquí.
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <p className="text-center font-mono text-xs text-inkmuted">
        Escanéalo para escribirle directo por WhatsApp a Bruno. Ideal para carteles impresos.
        <br />
        WhatsApp: {caseInfo.contact.whatsappDisplay}
      </p>
    </div>
  );
}
