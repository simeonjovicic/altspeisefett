import { PinIcon, PhoneIcon, MailIcon } from "@/components/icons";

const AREAS = [
  { name: "Wien", note: "Gesamtes Stadtgebiet" },
  {
    name: "Niederösterreich",
    note: "Region rund um Atzenbrugg & darüber hinaus",
  },
  { name: "Nördliches Burgenland", note: "Zuverlässig im gesamten Norden" },
];

const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Kiefernweg%204%2C%203452%20Atzenbrugg&output=embed";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Kiefernweg%204%2C%203452%20Atzenbrugg";

export function RegionSection() {
  return (
    <section className="section" id="kontakt">
      <div className="container">
        <div className="section-head" data-reveal="1">
          <span className="eyebrow">Kontakt &amp; Einzugsgebiet</span>
          <h2 className="section-title">Wir sind in Ihrer Region für Sie da</h2>
        </div>

        <div className="contact-row">
          <a
            className="contact-card contact-card--primary"
            href="tel:+436641011812"
            data-reveal="1"
          >
            <span className="c-ico"><PhoneIcon /></span>
            <div>
              <div className="c-label">Telefon</div>
              <div className="c-value">+43 664 1011812</div>
              <div className="c-note">
                Der schnellste Weg zu Ihrem Abholtermin.
              </div>
            </div>
          </a>
          <a
            className="contact-card"
            href="mailto:office@altspeisefett.at"
            data-reveal="2"
          >
            <span className="c-ico"><MailIcon /></span>
            <div>
              <div className="c-label">E-Mail</div>
              <div className="c-value">office@altspeisefett.at</div>
              <div className="c-note">Schreiben Sie uns Ihre Anfrage.</div>
            </div>
          </a>
          <a
            className="contact-card"
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal="3"
          >
            <span className="c-ico"><PinIcon /></span>
            <div>
              <div className="c-label">Adresse</div>
              <div className="c-value">Kiefernweg 4, 3452 Atzenbrugg</div>
              <div className="c-note">Niederösterreich · Route planen</div>
            </div>
          </a>
        </div>

        <div className="region-split">
          <div className="region-card" data-reveal="1">
            <iframe
              className="region-map"
              title="Google Maps Standort Kiefernweg 4, 3452 Atzenbrugg"
              src={MAP_EMBED_URL}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div data-reveal="2">
            <div className="region-areas">
              {AREAS.map(({ name, note }) => (
                <div key={name} className="area-chip">
                  <span className="pin">
                    <PinIcon />
                  </span>
                  <span>
                    <b>{name}</b>
                    <span>{note}</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="region-note">
              Sie sind sich nicht sicher, ob Ihr Standort im Einzugsgebiet
              liegt? Rufen Sie uns einfach an — wir finden gemeinsam eine
              Lösung. Auch für Großhändler, die Altspeisefette zur
              Weiterverarbeitung suchen, sind wir gerne da.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
