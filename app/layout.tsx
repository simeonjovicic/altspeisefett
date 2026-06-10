import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://altspeisefett.at"),
  title: {
    default:
      "Altspeisefettentsorgung — Altfettentsorgung in Wien, NÖ & nördliches Burgenland",
    template: "%s · Altspeisefettentsorgung",
  },
  description:
    "Fachgerechte Altfettentsorgung in Wien, Niederösterreich und nördlichem Burgenland. Familienunternehmen seit 1989 — flexible Abholung, keine Mindestmengen, keine Verträge.",
  applicationName: "Altspeisefettentsorgung Bernd Jurenich",
  keywords: [
    "Altspeisefett",
    "Altfettentsorgung",
    "Speiseöl Entsorgung",
    "Frittieröl Ankauf",
    "Saffrit Plus",
    "Wien",
    "Niederösterreich",
    "Burgenland",
    "Bernd Jurenich",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_AT",
    url: "https://altspeisefett.at",
    siteName: "Altspeisefettentsorgung",
    title:
      "Altspeisefettentsorgung — Altfettentsorgung in Wien, NÖ & nördliches Burgenland",
    description:
      "Familienunternehmen seit 1989. Fachgerechte Abholung von Altspeisefetten und Speiseölen — keine Mindestmengen, keine Vertragsbindungen.",
  },
};

export const viewport: Viewport = {
  themeColor: "#1c6740",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${schibsted.variable} ${hanken.variable}`}>
      <body>{children}</body>
    </html>
  );
}
