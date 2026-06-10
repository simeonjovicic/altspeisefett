import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Datenschutz",
  description:
    "Datenschutzerklärung der Altspeisefettentsorgung Bernd Jurenich gemäß DSGVO.",
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          breadcrumb="Datenschutz"
          eyebrow="Rechtliches"
          title="Datenschutzerklärung."
          lead="Der Schutz Ihrer persönlichen Daten ist uns wichtig. Wir verarbeiten Ihre Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, TKG 2021)."
        />

        <section className="section tight">
          <div className="container legal-body">
            <h2>Verantwortlicher</h2>
            <p>
              Bernd Jurenich — Altspeisefettentsorgung
              <br />
              Kiefernweg 4, 3452 Atzenbrugg, Österreich
              <br />
              Telefon: <a href="tel:+436641011812">+43 664 1011812</a>
              <br />
              E-Mail:{" "}
              <a href="mailto:office@altspeisefett.at">
                office@altspeisefett.at
              </a>
            </p>

            <h2>Datenverarbeitung beim Besuch dieser Website</h2>
            <p>
              Beim Aufruf dieser Website verarbeitet der Webserver automatisch
              technische Zugriffsdaten (sogenannte Server-Logfiles), etwa
              IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite,
              Browsertyp und Betriebssystem. Diese Daten dienen der
              Sicherstellung eines störungsfreien Betriebs und der Verbesserung
              unseres Angebots (Rechtsgrundlage: berechtigtes Interesse gemäß
              Art. 6 Abs. 1 lit. f DSGVO) und werden nach kurzer Zeit
              automatisch gelöscht.
            </p>
            <p>
              Hosting-Anbieter: [Hosting-Anbieter und Speicherdauer der
              Logfiles eintragen]
            </p>

            <h2>Cookies &amp; Tracking</h2>
            <p>
              Diese Website verwendet keine Cookies zu Analyse- oder
              Marketingzwecken und setzt keine Tracking-Dienste ein.
            </p>

            <h2>Google Maps</h2>
            <p>
              Auf dieser Website ist der Kartendienst Google Maps (Google
              Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland)
              eingebunden, um Ihnen unseren Standort und unser Einzugsgebiet
              anzuzeigen. Beim Laden der Karte werden Daten (u.&nbsp;a. Ihre
              IP-Adresse) an Google übertragen; dabei kann es auch zu einer
              Übermittlung in die USA kommen. Rechtsgrundlage ist unser
              berechtigtes Interesse an einer ansprechenden Darstellung unseres
              Standorts (Art. 6 Abs. 1 lit. f DSGVO). Weitere Informationen
              finden Sie in der{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Datenschutzerklärung von Google
              </a>
              .
            </p>

            <h2>Kontaktaufnahme</h2>
            <p>
              Wenn Sie uns per Telefon oder E-Mail kontaktieren, verarbeiten
              wir die von Ihnen übermittelten Daten (Name, Kontaktdaten,
              Inhalt der Anfrage) zur Bearbeitung Ihrer Anfrage und für
              allfällige Anschlussfragen (Rechtsgrundlage: Vertragsanbahnung
              bzw. -erfüllung gemäß Art. 6 Abs. 1 lit. b DSGVO). Diese Daten
              geben wir nicht ohne Ihre Einwilligung weiter und speichern sie
              nur so lange, wie es für die Abwicklung erforderlich ist bzw.
              gesetzliche Aufbewahrungspflichten bestehen.
            </p>

            <h2>Ihre Rechte</h2>
            <p>
              Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung,
              Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit
              und Widerspruch zu. Wenn Sie glauben, dass die Verarbeitung
              Ihrer Daten gegen das Datenschutzrecht verstößt, können Sie sich
              bei uns (Kontaktdaten oben) oder bei der österreichischen
              Datenschutzbehörde beschweren:{" "}
              <a
                href="https://www.dsb.gv.at"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.dsb.gv.at
              </a>
              .
            </p>

            <p className="legal-note">
              Hinweis: Platzhalter (Hosting-Anbieter) bitte ergänzen und die
              Erklärung rechtlich prüfen lassen — insbesondere, falls künftig
              Kontaktformulare, Analyse-Tools oder weitere Dienste
              hinzukommen.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
