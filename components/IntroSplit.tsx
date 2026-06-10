import { ImageSlot } from "@/components/ImageSlot";
import { CheckIcon } from "@/components/icons";

const POINTS: Array<{ bold: string; rest: string }> = [
  {
    bold: "Für jede Menge eingerichtet",
    rest: " — von der kleinen Gastronomie bis zur großen Fast-Food-Kette.",
  },
  {
    bold: "Gereinigtes Leergebinde",
    rest: " zurück — Sie arbeiten sofort hygienisch weiter.",
  },
  {
    bold: "Entsorgungsnachweis inklusive",
    rest: " — alle gesetzlichen Anforderungen strikt eingehalten.",
  },
];

export function IntroSplit() {
  return (
    <section className="section">
      <div className="container split media-right">
        <div className="split-body">
          <span className="eyebrow">Fachgerechte Behandlung Ihres Altfetts</span>
          <h2>Sauber abgeholt, ordnungsgemäß verwertet.</h2>
          <p>
            Wir holen Altspeisefette und Speiseöle direkt von Ihrem Betrieb ab
            und übernehmen die saubere, umweltgerechte Lagerung und Entsorgung
            nach dem Abfallwirtschaftsgesetz (AWG) 2002. Im Anschluss erhalten
            Sie ein gereinigtes Leergebinde sowie einen Entsorgungsnachweis.
          </p>
          <ul className="check-list">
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
        <div className="split-media">
          <ImageSlot label="Foto: Gebinde / Betrieb / Mitarbeiter" />
        </div>
      </div>
    </section>
  );
}
