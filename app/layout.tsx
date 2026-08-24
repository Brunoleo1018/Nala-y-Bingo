import type { Metadata, Viewport } from "next";
import { Big_Shoulders_Display, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const display = Big_Shoulders_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});
const body = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1F6F68",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Buscamos a Nala y Bingo — Perros perdidos en Tlalnepantla, Edomex",
    template: "%s · Nala y Bingo",
  },
  description:
    "Nala y Bingo, cruza de French Poodle con Maltés, desaparecieron juntos el 22 de agosto de 2026 en República 6A, Reserva Ecológica 2, Tlalnepantla, Estado de México. Posibles avistamientos sin confirmar en Tequexquináhuac. Reporta aquí si los has visto.",
  keywords: [
    "Nala y Bingo perdidos",
    "Nala y Bingo Tlalnepantla",
    "perros perdidos Tlalnepantla",
    "perros perdidos Tequexquináhuac",
    "French Poodle Maltés perdido Tlalnepantla",
    "perro perdido Tlalnepantla",
    "perros perdidos Estado de México",
    "Nala perdida",
    "Bingo perdido",
  ],
  authors: [{ name: "Bruno Leonardo Macías Vázquez" }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "Buscamos a Nala y Bingo",
    title: "🚨 Buscamos a Nala y Bingo — Desaparecidos en Tlalnepantla, Edomex",
    description:
      "Dos perritos (cruza French Poodle / Maltés) desaparecieron juntos el 22 de agosto de 2026 en Tlalnepantla, Estado de México. Ayúdanos a difundir y reporta cualquier avistamiento.",
    url: "/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Nala y Bingo, cruza de French Poodle con Maltés" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "🚨 Buscamos a Nala y Bingo — Desaparecidos en Tlalnepantla, Edomex",
    description:
      "Última ubicación confirmada: Reserva Ecológica 2, Tlalnepantla, Edomex, 22 de agosto de 2026. ¿Los has visto? Reporta aquí.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-bg text-ink font-body antialiased">{children}</body>
    </html>
  );
}
