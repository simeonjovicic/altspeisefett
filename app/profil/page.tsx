import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHero } from "@/components/PageHero";
import { ImageSlot } from "@/components/ImageSlot";
import { CtaBand } from "@/components/CtaBand";
import { ScrollFx } from "@/components/ScrollFx";
import { HistoryStory } from "@/components/HistoryStory";
import { RecycleMark } from "@/components/RecycleMark";
import { ShieldCheckIcon, UsersIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Unsere Geschichte",
  description:
    "Seit 1989 Ihr verlässlicher Partner für die Entsorgung von Speisefetten und Speiseöl. Ein bodenständiges Familienunternehmen, seit 2011 geführt von Bernd Jurenich.",
  alternates: { canonical: "/profil" },
};

export default function ProfilPage() {
  return (
    <>
      <ScrollFx />
      <SiteHeader active="profil" />
      <main>
        <PageHero
          breadcrumb="Geschichte"
          eyebrow="Familienbetrieb seit 1989"
          title="Unsere Geschichte."
          lead={
            <>
              Bernd Jurenich – Altspeisefettentsorgung. Durch professionelle
              Arbeit und flexible Lösungen ist unser Familienbetrieb über die
              Jahre stetig gewachsen.
            </>
          }
        />

        <section className="section">
          <div className="container split media-right">
            <div className="split-body" data-reveal="1">
              <span className="eyebrow">Wer wir sind</span>
              <h2>Verlässlich, bodenständig, persönlich.</h2>
              <p>
                Seit 1989 sind wir Ihr verlässlicher Partner für die Entsorgung
                von Speisefetten und Speiseöl. Durch professionelle Arbeit und
                flexible Lösungen wuchs unser Familienbetrieb stetig — und seit
                2011 führt Bernd Jurenich das Unternehmen erfolgreich weiter.
              </p>
              <p>
                Als bodenständiges Familienunternehmen können wir Ihnen hohe
                Flexibilität und persönliche Betreuung bieten. Sie vereinbaren
                mit uns individuell, ob wir Ihr Altfett regelmäßig abholen
                sollen oder ob Sie eine flexible Abholung auf Zuruf bevorzugen.
                Wir richten uns ganz nach Ihrem Bedarf.
              </p>
            </div>
            <div className="split-media" data-reveal="2">
              <ImageSlot label="Foto: Bernd Jurenich / Team / Fuhrpark" />
            </div>
          </div>
        </section>

        <HistoryStory />

        <section className="section">
          <div className="container">
            <div className="section-head center" data-reveal="1">
              <span className="eyebrow">Wofür wir stehen</span>
              <h2 className="section-title">Werte, die unsere Arbeit prägen</h2>
            </div>
            <div className="value-grid">
              <div className="value-card" data-reveal="1">
                <div className="v-ico">
                  <ShieldCheckIcon />
                </div>
                <h3>Verlässlichkeit</h3>
                <p>
                  Termingerechte Abholung, hygienisch und sauber. Auf uns können
                  Sie sich seit über 35 Jahren verlassen.
                </p>
              </div>
              <div className="value-card" data-reveal="2">
                <div className="v-ico">
                  <RecycleMark
                    greenStroke="currentColor"
                    orangeStroke="currentColor"
                  />
                </div>
                <h3>Umweltbewusstsein</h3>
                <p>
                  Saubere und umweltgerechte Verwertung nach aktuellen
                  Standards. Aus Altfett wird ein Wertstoff.
                </p>
              </div>
              <div className="value-card" data-reveal="3">
                <div className="v-ico">
                  <UsersIcon />
                </div>
                <h3>Persönlicher Service</h3>
                <p>
                  Individuelle Betreuung und flexible Lösungen — ein direkter
                  Ansprechpartner für alle Ihre Anliegen.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CtaBand
          eyebrow="Lernen wir uns kennen"
          title="Sprechen Sie mit uns persönlich."
          text="Sie haben Fragen oder möchten einen Abholtermin vereinbaren? Ein Anruf genügt — wir besprechen alle Details ausführlich mit Ihnen."
          secondary={{ kind: "link", href: "/#kontakt", label: "Zum Kontakt" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
