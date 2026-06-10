import Link from "next/link";
import Image from "next/image";
import { RecycleMark } from "@/components/RecycleMark";
import {
  PhoneIcon,
  ShieldCheckIcon,
  CheckIcon,
} from "@/components/icons";

export function HomeHero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">
            Wien · Niederösterreich · Nördliches Burgenland
          </span>
          <h1>
            Altfett loswerden?
            <br />
            <span className="hl">Ein Anruf genügt.</span>
          </h1>
          <p className="hero-sub">
            Wir holen Ihr Altspeisefett und Speiseöl flexibel direkt bei Ihrem
            Betrieb ab — umweltgerecht verwertet nach AWG 2002. Ihr
            Familienbetrieb in Ostösterreich seit 1989.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="tel:+436641011812">
              <PhoneIcon />
              +43 664 1011812
            </a>
            <Link className="btn btn-ghost" href="#abholung">
              So einfach geht&apos;s
            </Link>
          </div>
          <div className="hero-badges">
            <div className="hero-badge">
              <span className="b-ico">
                <ShieldCheckIcon />
              </span>
              <span>
                <b>Seit 1989</b>
                <span>Familienbetrieb</span>
              </span>
            </div>
            <div className="hero-badge">
              <span className="b-ico">
                <RecycleMark
                  greenStroke="currentColor"
                  orangeStroke="currentColor"
                />
              </span>
              <span>
                <b>AWG 2002</b>
                <span>Gesetzeskonform</span>
              </span>
            </div>
            <div className="hero-badge">
              <span className="b-ico">
                <CheckIcon strokeWidth={2.5} />
              </span>
              <span>
                <b>Keine Verträge</b>
                <span>Keine Mindestmengen</span>
              </span>
            </div>
          </div>
        </div>

        <div className="hero-media">
          <RecycleMark
            className="hero-ring"
            greenStroke="currentColor"
            orangeStroke="currentColor"
            strokeWidth={1}
          />
          <div className="image-frame hero-photo">
            <Image
              src="/images/hero.png"
              alt="Mitarbeiter trägt ein Altspeisefett-Gebinde zum Lieferwagen vor einem Restaurant"
              fill
              priority
              sizes="(max-width: 980px) 100vw, 45vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="hero-float">
            <span className="num">35+</span>
            <span className="lbl">Jahre Erfahrung in der Region</span>
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#abholung" aria-label="Weiter scrollen">
        <span className="scroll-cue-mouse">
          <span className="scroll-cue-dot" />
        </span>
        <span className="scroll-cue-label">Scrollen</span>
      </a>
    </section>
  );
}
