import Image from "next/image";
import { CheckIcon } from "@/components/icons";

const POINTS = [
  "Schützt Kanalisation, Fettabscheider und Umwelt",
  "Ökologische Verwertung nach aktuellen Standards",
  "Lückenlose Dokumentation für Ihren Betrieb",
];

export function EcoSplit() {
  return (
    <section className="section paper-2">
      <div className="container split">
        <div className="split-media" data-reveal="1">
          <div className="image-frame eco-photo">
            <Image
              src="/images/nachhaltig.png"
              alt="Illustration: Kreislauf von gebrauchtem Speiseöl über Recycling zu grüner Energie"
              fill
              sizes="(max-width: 980px) 100vw, 50vw"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
        <div className="split-body" data-reveal="2">
          <span className="eyebrow">Nachhaltigkeit</span>
          <h2>Aus gebrauchtem Speiseöl wird wertvolle Energie.</h2>
          <p>
            Altspeisefett ist kein Abfall, sondern ein Wertstoff. Was wir bei
            Ihnen abholen, fließt zurück in den Kreislauf — fachgerecht
            aufbereitet und ökologisch weiterverwertet, statt in den Ausguss
            oder den Restmüll zu gelangen.
          </p>
          <ul className="check-list">
            {POINTS.map((p) => (
              <li key={p}>
                <span className="ck">
                  <CheckIcon />
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
