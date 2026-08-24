import { TopBar } from "@/components/TopBar";
import { HeroAlert } from "@/components/HeroAlert";
import { OfficialFlyers } from "@/components/OfficialFlyers";
import { SightingFormSection } from "@/components/SightingFormSection";
import { MapSection } from "@/components/MapSection";
import { IdentificationCards } from "@/components/IdentificationCards";
import { HealthWarning } from "@/components/HealthWarning";
import { SearchZones } from "@/components/SearchZones";
import { SightingsFeed } from "@/components/SightingsFeed";
import { ShareSection } from "@/components/ShareSection";
import { PressKit } from "@/components/PressKit";
import { FichaSection } from "@/components/FichaSection";
import { Footer } from "@/components/Footer";
import { FloatingButton } from "@/components/FloatingButton";
import { getCaseState } from "@/lib/getCaseState";

// Revalida cada 60s: suficiente para que el feed de avistamientos y el
// estado del caso se sientan "en vivo" sin pegarle a Supabase en cada visita.
export const revalidate = 60;

export default async function HomePage() {
  const caseState = await getCaseState();

  return (
    <>
      <TopBar status={caseState.status} />
      <main>
        <HeroAlert caseState={caseState} />
        <OfficialFlyers />
        <SightingFormSection />
        <MapSection />
        <IdentificationCards />
        <HealthWarning />
        <SearchZones />
        <SightingsFeed />
        <ShareSection />
        <PressKit />
        <FichaSection />
      </main>
      <Footer />
      <FloatingButton />
    </>
  );
}
