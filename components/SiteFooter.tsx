import Link from "next/link";
import { BrandLink } from "@/components/BrandLink";
import { PinIcon, PhoneIcon, MailIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <BrandLink variant="footer" />
            <p>
              Ihr verlässlicher Partner für die Entsorgung von Speisefetten und
              Speiseöl — seit 1989.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/profil">Profil</Link></li>
              <li><Link href="/#leistungen">Leistungen</Link></li>
              <li><Link href="/#abholung">Abholung</Link></li>
              <li><Link href="/kontakt">Kontakt</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Leistungen</h4>
            <ul>
              <li><Link href="/#leistungen">Altspeisefett Ankauf</Link></li>
              <li><Link href="/#leistungen">Frittieröl Verkauf</Link></li>
              <li><Link href="/#abholung">Flexible Abholung</Link></li>
              <li><Link href="/#leistungen">Fachgerechte Entsorgung</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Kontakt</h4>
            <div className="footer-contact-item">
              <PinIcon />
              <span>
                Kiefernweg 4
                <br />
                3452 Atzenbrugg
              </span>
            </div>
            <div className="footer-contact-item">
              <PhoneIcon />
              <a href="tel:+436641011812">+43 664 1011812</a>
            </div>
            <div className="footer-contact-item">
              <MailIcon />
              <a href="mailto:office@altspeisefett.at">office@altspeisefett.at</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Altspeisefettentsorgung Bernd Jurenich</span>
          <span className="legal">
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
            <Link href="/kontakt">Kontakt</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
