import Link from "next/link";
import { RecycleMark } from "@/components/RecycleMark";
import {
  CoinIcon,
  DropletIcon,
  TruckIcon,
  ArrowRightIcon,
} from "@/components/icons";

type ServiceItem = {
  ico: React.ReactNode;
  title: string;
  body: React.ReactNode;
  href: string;
};

const SERVICES: ServiceItem[] = [
  {
    ico: <CoinIcon />,
    title: "Ankauf von Altspeisefett",
    body: "Verwandeln Sie gebrauchtes Speisefett in bares Geld. Wir holen pünktlich ab und verwerten ökologisch — gesetzeskonform und aus einer Hand.",
    href: "#kontakt",
  },
  {
    ico: <DropletIcon />,
    title: "Frittieröl kaufen",
    body: (
      <>
        Unser <b>Saffrit&nbsp;Plus</b> ist ein hochwertiges, rein pflanzliches
        Rapsöl — cholesterinfrei, allergenfrei und geruchsneutral. Perfekt für
        Ihre Küche.
      </>
    ),
    href: "#kontakt",
  },
  {
    ico: <TruckIcon />,
    title: "Flexible Abholung",
    body: "Termingerechte Abholung von Altspeisefetten und Altölen — stets hygienisch und sauber. Auch kurzfristige Termine sind möglich.",
    href: "#abholung",
  },
  {
    ico: (
      <RecycleMark greenStroke="currentColor" orangeStroke="currentColor" />
    ),
    title: "Fachgerechte Entsorgung",
    body: "Saubere und umweltgerechte Entsorgung nach AWG 2002 — inklusive gereinigtem Leergebinde und Entsorgungsnachweis für Ihre Unterlagen.",
    href: "/profil",
  },
];

export function ServicesGrid() {
  return (
    <section className="section paper-2" id="leistungen">
      <div className="container">
        <div className="section-head" data-reveal="1">
          <span className="eyebrow">Unsere Leistungen</span>
          <h2 className="section-title">
            Alles rund um Altfett &amp; Speiseöl — aus einer Hand.
          </h2>
        </div>
        <div className="svc-grid">
          {SERVICES.map(({ ico, title, body, href }, i) => (
            <article key={title} className="svc-card" data-reveal={(i % 2) + 1}>
              <span className="corner-accent" />
              <div className="svc-ico">{ico}</div>
              <h3>{title}</h3>
              <p>{body}</p>
              <Link className="svc-link" href={href}>
                Mehr dazu <ArrowRightIcon />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
