import { caseInfo } from "@/lib/caseData";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-4 py-8 pb-32">
      <div className="mx-auto max-w-2xl space-y-2.5 text-[12.5px] leading-relaxed text-inksoft">
        <p>
          <b>Contacto de búsqueda:</b> {caseInfo.contact.name} —{" "}
          <a href={`tel:${caseInfo.contact.phoneHref}`} className="font-semibold text-accent no-underline">
            {caseInfo.contact.whatsappDisplay}
          </a>{" "}
          /{" "}
          <a href={`https://wa.me/${caseInfo.contact.whatsapp2}`} target="_blank" rel="noopener" className="font-semibold text-accent no-underline">
            {caseInfo.contact.whatsapp2Display}
          </a>{" "}
          (WhatsApp y llamadas)
        </p>
        <p>
          La información de este caso no ha sido verificada más allá de lo indicado explícitamente como
          &quot;confirmado&quot;. Los posibles avistamientos se marcan como tales hasta ser revisados.
        </p>
        <p>
          No se publican domicilios particulares de personas que reportan avistamientos. El teléfono de contacto
          público es únicamente el de coordinación de búsqueda.
        </p>
        <p>
          © {year} · Caso Nala y Bingo · Tlalnepantla, Estado de México ·{" "}
          <a href="/admin" className="text-accent no-underline">
            Panel interno
          </a>
        </p>
      </div>
    </footer>
  );
}
