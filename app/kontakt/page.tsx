import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHero } from "@/components/PageHero";
import { ImageSlot } from "@/components/ImageSlot";
import {
  PhoneIcon,
  MailIcon,
  PinIcon,
  CheckIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktieren Sie uns für Ihren Abholtermin. Keine Mindestmengen, keine Verträge. Telefon +43 664 1011812 — Kiefernweg 4, 3452 Atzenbrugg.",
  alternates: { canonical: "/kontakt" },
};

const POINTS: Array<{ bold: string; rest: string }> = [
  {
    bold: "Keine Mindestmengen",
    rest: " — wir holen jede Menge ab.",
  },
  {
    bold: "Keine Vertragsbindung",
    rest: " — flexibel, ganz nach Ihrem Bedarf.",
  },
  {
    bold: "Kurzfristige Termine",
    rest: " möglich — ein Anruf genügt.",
  },
  {
    bold: "Wien, NÖ & nördliches Burgenland",
    rest: " — wir sind in Ihrer Region.",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Kiefernweg%204%2C%203452%20Atzenbrugg";

export default function KontaktPage() {
  return (
    <>
      <SiteHeader active="kontakt" />
      <main>
        <PageHero
          breadcrumb="Kontakt"
          eyebrow="Kontakt"
          title="Ein Anruf genügt — wir holen ab."
          lead="Keine Mindestmengen, keine langfristigen Verträge. Umweltfreundlich und nach aktuellen Standards — auch kurzfristige Termine sind möglich."
        />

        <section className="section">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-cards">
                <a className="contact-card" href="tel:+436641011812">
                  <span className="c-ico"><PhoneIcon /></span>
                  <div>
                    <div className="c-label">Telefon</div>
                    <div className="c-value">+43 664 1011812</div>
                    <div className="c-note">
                      Der schnellste Weg zu Ihrem Abholtermin.
                    </div>
                  </div>
                </a>
                <a className="contact-card" href="mailto:office@altspeisefett.at">
                  <span className="c-ico"><MailIcon /></span>
                  <div>
                    <div className="c-label">E-Mail</div>
                    <div className="c-value">office@altspeisefett.at</div>
                    <div className="c-note">
                      Schreiben Sie uns gerne Ihre Anfrage.
                    </div>
                  </div>
                </a>
                <a
                  className="contact-card"
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="c-ico"><PinIcon /></span>
                  <div>
                    <div className="c-label">Adresse</div>
                    <div className="c-value">Kiefernweg 4, 3452 Atzenbrugg</div>
                    <div className="c-note">Niederösterreich · Route planen</div>
                  </div>
                </a>
              </div>
              <div className="map-slot">
                <ImageSlot label="Karte / Standort Atzenbrugg einfügen" />
              </div>
            </div>
          </div>
        </section>

        <section className="section paper-2 tight">
          <div className="container split">
            <div className="split-body">
              <span className="eyebrow">Großhändler &amp; Ankauf</span>
              <h2>Altspeisefett in bares Geld umwandeln?</h2>
              <p>
                Auch wenn Sie Großhändler sind und Altspeisefette oder Öle zur
                Weiterverarbeitung suchen, sind wir gerne für Sie da. Rufen Sie
                uns an — wir besprechen alle Details ausführlich und finden die
                passende Lösung. Vertrauen Sie auf unsere Erfahrung und unseren
                erstklassigen Service.
              </p>
              <a
                className="btn btn-primary"
                style={{ marginTop: 8 }}
                href="tel:+436641011812"
              >
                <PhoneIcon />
                +43 664 1011812
              </a>
            </div>
            <div className="split-body">
              <ul className="check-list" style={{ marginTop: 0 }}>
                {POINTS.map(({ bold, rest }) => (
                  <li key={bold}>
                    <span className="ck">
                      <CheckIcon />
                    </span>
                    <span>
                      <b>{bold}</b>
                      {rest}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
