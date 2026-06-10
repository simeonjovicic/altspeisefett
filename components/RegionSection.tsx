import { ImageSlot } from "@/components/ImageSlot";
import { PinIcon, PhoneIcon } from "@/components/icons";

const AREAS = [
  { name: "Wien", note: "Gesamtes Stadtgebiet" },
  {
    name: "Niederösterreich",
    note: "Region rund um Atzenbrugg & darüber hinaus",
  },
  { name: "Nördliches Burgenland", note: "Zuverlässig im gesamten Norden" },
];

export function RegionSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head" data-reveal="1">
          <span className="eyebrow">Einzugsgebiet</span>
          <h2 className="section-title">Wir sind in Ihrer Region für Sie da</h2>
        </div>
        <div className="region-split">
          <div className="region-card" data-reveal="1">
            <ImageSlot label="Österreichkarte mit markiertem Einzugsgebiet" />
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
              Lösung.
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
        </div>
      </div>
    </section>
  );
}
