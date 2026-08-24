import QRCode from "qrcode";
import { caseInfo } from "@/lib/caseData";
import { SITE_URL } from "@/lib/site";

// QR de la ficha impresa: lleva directo a la sección "Reportar avistamiento"
// del sitio (ancla #reportar) — así quien encuentra el cartel en la calle
// puede llenar el formulario real con un solo escaneo, sin tener que buscar
// la página ni desplazarse hasta esa sección a mano.
const reportUrl = `${SITE_URL.replace(/\/$/, "")}/#reportar`;

// Hoja de una sola cara, pensada para imprimirse en A4 (ver @media print en
// app/globals.css). Se usa tanto en la vista previa de /#ficha como en la
// ruta /ficha, aislada del resto de la página al imprimir. Es un Server
// Component async porque genera el QR en el servidor (sin JS en el navegador).
export async function PrintableSheet({ id }: { id?: string }) {
  const { nala, bingo } = caseInfo.dogs;
  const { disappearance, contact } = caseInfo;
  const qrSvg = await QRCode.toString(reportUrl, {
    type: "svg",
    margin: 1,
    color: { dark: "#111111", light: "#FFFFFF" },
  });
  return (
    <div id={id} className="font-body text-[#111]">
      <h2 className="mb-1 text-center font-display text-[30px] uppercase">Se buscan: Nala y Bingo</h2>
      <p className="mb-4.5 mb-[18px] text-center text-[13px] text-[#444]">
        Desaparecieron juntos el 22 de agosto de 2026 — Tlalnepantla, Estado de México
      </p>

      <div className="mb-4 grid grid-cols-2 gap-3.5">
        {[
          { n: "Nala", src: "/images/nala.jpg" },
          { n: "Bingo", src: "/images/bingo.jpg" },
        ].map((p) => (
          <div key={p.n} className="aspect-square overflow-hidden rounded-lg border-2 border-[#111]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.n} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>

      <div className="mb-3.5 rounded-lg border-[1.5px] border-[#111] p-3.5 text-[13.5px]">
        <Row k="Salieron de casa" v={`${disappearance.departure.time} — ${disappearance.departure.place}`} />
        <Row k="Última ubicación" v={`${disappearance.address} (${disappearance.time})`} />
        <Row k="Fecha" v={disappearance.dateLabel} />
        <Row k="Dirección vista" v={disappearance.directionSeen} />
        <Row k="Nala" v={`${nala.sex}. ${nala.traits.slice(0, 4).join(", ")}.`} />
        <Row k="Bingo" v={`${bingo.sex}. ${bingo.traits.join(", ")}.`} />
        <Row k="Salud" v="Nala: piel y columna. Bingo: renal. Ambos requieren medicación constante." last />
      </div>

      <div className="flex items-center gap-3.5 rounded-lg border-2 border-[#111] p-3.5">
        <div className="flex-1 text-center text-base font-extrabold">
          📞 {contact.name}
          <br />
          {contact.whatsappDisplay} · {contact.whatsapp2Display}
        </div>
        <div className="flex flex-none flex-col items-center gap-1">
          <div
            className="w-[80px] rounded-md border border-[#111] bg-white p-1.5"
            // SVG generado en el servidor con la librería `qrcode` (MIT) a
            // partir de reportUrl — no hay contenido de usuario aquí.
            dangerouslySetInnerHTML={{ __html: qrSvg }}
          />
          <span className="text-center text-[9.5px] font-semibold leading-tight">
            Escanea
            <br />
            para reportar
          </span>
        </div>
      </div>
    </div>
  );
}

function Row({ k, v, last }: { k: string; v: string; last?: boolean }) {
  return (
    <div className={`flex justify-between gap-3 py-1 ${last ? "" : "border-b border-dotted border-[#999]"}`}>
      <span className="flex-none font-semibold">{k}</span>
      <span className="text-right">{v}</span>
    </div>
  );
}
