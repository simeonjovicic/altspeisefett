import { SiteHeader } from "@/components/SiteHeader";
import { HomeHero } from "@/components/HomeHero";
import { TrustStrip } from "@/components/TrustStrip";
import { ScrollStory } from "@/components/ScrollStory";
import { ServicesGrid } from "@/components/ServicesGrid";
import { EcoSplit } from "@/components/EcoSplit";
import { RegionSection } from "@/components/RegionSection";
import { CtaBand } from "@/components/CtaBand";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollFx } from "@/components/ScrollFx";

export default function HomePage() {
  return (
    <>
      <ScrollFx />
      <SiteHeader active="home" overlay />
      <main>
        <HomeHero />
        <TrustStrip />
        <ScrollStory />
        <ServicesGrid />
        <EcoSplit />
        <RegionSection />
        <CtaBand
          eyebrow="Keine Mindestmengen · Keine Verträge"
          title="Bereit? Ein Anruf genügt."
          text="Wir richten uns vollständig nach Ihrem Bedarf und holen Ihr Altfett oder Altöl zum gewünschten Zeitpunkt bei Ihnen ab. Auch kurzfristige Termine sind möglich."
        />
      </main>
      <SiteFooter />
    </>
  );
}
