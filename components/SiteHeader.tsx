"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BrandLink } from "@/components/BrandLink";
import {
  PhoneIcon,
  MenuIcon,
  CloseIcon,
} from "@/components/icons";

export type NavKey = "home" | "profil" | "leistungen" | "abholung" | "kontakt";

type NavItem = {
  key: NavKey;
  label: string;
  href: string;
};

const NAV: NavItem[] = [
  { key: "home", label: "Home", href: "/" },
  { key: "profil", label: "Profil", href: "/profil" },
  { key: "leistungen", label: "Ankauf", href: "/#leistungen" },
  { key: "leistungen", label: "Frittieröl", href: "/#leistungen" },
  { key: "abholung", label: "Abholung", href: "/#abholung" },
  { key: "kontakt", label: "Kontakt", href: "/kontakt" },
];

export function SiteHeader({
  active,
  overlay = false,
}: {
  active?: NavKey;
  overlay?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(!overlay);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  return (
    <>
      <header
        className={`site-header${overlay ? " overlay" : ""}`}
        data-scrolled={scrolled || open ? "true" : "false"}
      >
        <div className="container header-inner">
          <BrandLink variant="header" />

          <nav className="main-nav" aria-label="Hauptnavigation">
            {NAV.map((item, idx) => (
              <Link
                key={`${item.key}-${idx}`}
                href={item.href}
                className={active === item.key ? "active" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-cta">
            <a className="header-phone" href="tel:+436641011812">
              <PhoneIcon />
              +43 664 1011812
            </a>
            <a className="btn btn-accent" href="tel:+436641011812">
              Jetzt anrufen
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label="Menü öffnen"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <MenuIcon width={22} height={22} />
            </button>
          </div>
        </div>
      </header>

      <div
        className="mobile-drawer"
        data-open={open ? "true" : "false"}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        aria-hidden={!open}
      >
        <div className="mobile-drawer-panel" role="dialog" aria-label="Navigation">
          <div className="mobile-drawer-header">
            <BrandLink variant="header" />
            <button
              type="button"
              className="nav-toggle"
              style={{ display: "inline-flex" }}
              aria-label="Menü schließen"
              onClick={() => setOpen(false)}
            >
              <CloseIcon width={22} height={22} />
            </button>
          </div>
          <nav aria-label="Mobile Navigation">
            {NAV.map((item, idx) => (
              <Link
                key={`m-${item.key}-${idx}`}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="drawer-cta">
            <a className="btn btn-primary" href="tel:+436641011812">
              <PhoneIcon />
              +43 664 1011812
            </a>
            <a
              className="btn btn-ghost"
              href="mailto:office@altspeisefett.at"
              onClick={() => setOpen(false)}
            >
              E-Mail schreiben
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
