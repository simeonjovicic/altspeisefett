import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHero } from "@/components/PageHero";
import { ImageSlot } from "@/components/ImageSlot";
import { CtaBand } from "@/components/CtaBand";
import { RecycleMark } from "@/components/RecycleMark";
import { ShieldCheckIcon, UsersIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Profil",
  description:
    "Seit 1989 Ihr verlässlicher Partner für die Entsorgung von Speisefetten und Speiseöl. Ein bodenständiges Familienunternehmen, seit 2011 geführt von Bernd Jurenich.",
  alternates: { canonical: "/profil" },
};

const MILESTONES = [
  {
    year: "1989",
    title: "Gründung des Familienbetriebs",
    text: "Der Start als verlässlicher Partner für die Entsorgung von Speisefetten und Speiseöl in Ostösterreich.",
  },
  {
    year: "2002",
    title: "Entsorgung nach AWG",
    text: "Konsequente Ausrichtung auf das Abfallwirtschaftsgesetz 2002 — saubere, umweltgerechte Lagerung und Entsorgung mit lückenlosem Nachweis.",
  },
  {
    year: "2011",
    title: "Bernd Jurenich übernimmt",
    text: "Die nächste Generation führt das Unternehmen erfolgreich weiter — mit demselben Anspruch an Qualität und persönlichen Service.",
  },
  {
    year: "Heute",
    title: "Für jede Menge eingerichtet",
    text: "Ob große Fast-Food-Kette, kleiner Gastronomiebetrieb oder Catering-Unternehmen — in Wien, Niederösterreich und dem nördlichen Burgenland.",
  },
];

export default function ProfilPage() {
  return (
    <>
      <SiteHeader active="profil" />
      <main>
        <PageHero
          breadcrumb="Profil"
          eyebrow="Über uns"
          title={
            <>
              Ein Familienbetrieb, dem Sie seit&nbsp;1989 vertrauen.
            </>
          }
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
            <div className="split-body">
              <span className="eyebrow">Unsere Geschichte</span>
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
            <div className="split-media">
              <ImageSlot label="Foto: Bernd Jurenich / Team / Fuhrpark" />
            </div>
          </div>
        </section>

        <section className="section paper-2">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Meilensteine</span>
              <h2 className="section-title">
                Über 35 Jahre im Dienst der Gastronomie
              </h2>
            </div>
            <div className="timeline">
              {MILESTONES.map(({ year, title, text }) => (
                <div key={year} className="tl-item">
                  <div className="tl-year">{year}</div>
                  <div className="tl-body">
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow">Wofür wir stehen</span>
              <h2 className="section-title">Werte, die unsere Arbeit prägen</h2>
            </div>
            <div className="value-grid">
              <div className="value-card">
                <div className="v-ico">
                  <ShieldCheckIcon />
                </div>
                <h3>Verlässlichkeit</h3>
                <p>
                  Termingerechte Abholung, hygienisch und sauber. Auf uns können
                  Sie sich seit über 35 Jahren verlassen.
                </p>
              </div>
              <div className="value-card">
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
              <div className="value-card">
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
          secondary={{ kind: "link", href: "/kontakt", label: "Zum Kontakt" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
