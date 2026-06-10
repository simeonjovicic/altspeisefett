import Link from "next/link";
import { RecycleMark } from "@/components/RecycleMark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <RecycleMark
        className="footer-ring"
        greenStroke="rgba(255,255,255,.05)"
        orangeStroke="rgba(255,255,255,.05)"
        strokeWidth={1.2}
      />
      <div className="container">
        <div className="footer-top footer-top--compact">
          <div className="footer-brand">
            <Link
              href="/"
              className="brand"
              aria-label="Altspeisefettentsorgung — Startseite"
            >
              <RecycleMark
                className="brand-mark"
                greenStroke="#8fd1a7"
                orangeStroke="#f39200"
              />
              <span className="brand-text">
                <span className="brand-name">Altspeisefettentsorgung</span>
              </span>
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Altspeisefettentsorgung Bernd Jurenich</span>
          <span className="legal">
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
