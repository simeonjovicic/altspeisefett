import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHero } from "@/components/PageHero";
import { ScrollFx } from "@/components/ScrollFx";
import { RecycleMark } from "@/components/RecycleMark";
import { PhoneIcon, MailIcon, PinIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Impressum der Altspeisefettentsorgung Bernd Jurenich, Kiefernweg 4, 3452 Atzenbrugg.",
  alternates: { canonical: "/impressum" },
};

const REGISTER: Array<{ label: string; value: string }> = [
  { label: "UID-Nummer", value: "[UID-Nummer eintragen]" },
  { label: "GISA-Zahl", value: "[GISA-Zahl eintragen]" },
  { label: "Kammerzugehörigkeit", value: "WK Niederösterreich [prüfen]" },
  { label: "Aufsichtsbehörde", value: "BH Tulln [prüfen]" },
];

export default function ImpressumPage() {
  return (
    <>
      <ScrollFx />
      <SiteHeader />
      <main>
        <PageHero
          breadcrumb="Impressum"
          eyebrow="Rechtliches"
          title="Impressum."
          lead="Angaben gemäß § 5 E-Commerce-Gesetz (ECG) und § 25 Mediengesetz."
        />

        <section className="section tight">
          <div className="container">
            <div className="imp-grid">
              <div className="imp-card" data-reveal="1">
                <RecycleMark
                  className="imp-ring"
                  greenStroke="rgba(255,255,255,.08)"
                  orangeStroke="rgba(243,146,0,.25)"
                  strokeWidth={1}
                />
                <span className="eyebrow on-dark">
                  Medieninhaber &amp; Diensteanbieter
                </span>
                <h2>Bernd Jurenich</h2>
                <p className="imp-sub">Altspeisefettentsorgung</p>
                <div className="imp-contact">
                  <span>
                    <PinIcon />
                    Kiefernweg 4, 3452 Atzenbrugg, Österreich
                  </span>
                  <a href="tel:+436641011812">
                    <PhoneIcon />
                    +43 664 1011812
                  </a>
                  <a href="mailto:office@altspeisefett.at">
                    <MailIcon />
                    office@altspeisefett.at
                  </a>
                </div>
              </div>

              <div className="imp-facts" data-reveal="2">
                <h3>Unternehmensgegenstand</h3>
                <p>
                  Sammlung, Abholung und umweltgerechte Entsorgung bzw.
                  Verwertung von Altspeisefetten und Speiseölen gemäß
                  Abfallwirtschaftsgesetz (AWG) 2002 sowie Handel mit
                  Frittierölen.
                </p>
                <dl className="imp-dl">
                  {REGISTER.map(({ label, value }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="imp-legal-grid">
              <div className="imp-legal-card" data-reveal="1">
                <h3>Online-Streitbeilegung</h3>
                <p>
                  Verbraucher können Beschwerden an die
                  Online-Streitbeilegungsplattform der EU richten:{" "}
                  <a
                    href="https://ec.europa.eu/consumers/odr"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ec.europa.eu/consumers/odr
                  </a>
                  &nbsp;— oder direkt an unsere oben angegebene E-Mail-Adresse.
                </p>
              </div>
              <div className="imp-legal-card" data-reveal="2">
                <h3>Haftung für Inhalte</h3>
                <p>
                  Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt
                  erstellt. Für Richtigkeit, Vollständigkeit und Aktualität
                  übernehmen wir keine Gewähr. Hinweise auf rechtswidrige
                  Inhalte bitte an unsere Kontaktadresse.
                </p>
              </div>
              <div className="imp-legal-card" data-reveal="3">
                <h3>Urheberrecht</h3>
                <p>
                  Texte, Grafiken und Bilder dieser Website unterliegen dem
                  Urheberrecht. Jede Verwendung außerhalb der Grenzen des
                  Urheberrechts bedarf der vorherigen Zustimmung des
                  Medieninhabers.
                </p>
              </div>
            </div>

            <p className="legal-note">
              Hinweis: Die Angaben in eckigen Klammern (UID, GISA,
              Aufsichtsbehörde) bitte mit den tatsächlichen Unternehmensdaten
              ergänzen und das Impressum rechtlich prüfen lassen.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
