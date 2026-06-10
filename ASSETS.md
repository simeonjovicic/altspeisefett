# Benötigte Assets

Die Seite braucht aktuell nur **3 Bilder** (alle anderen Platzhalter sind weg — Karten sind jetzt echte Google-Maps-Embeds).

**Wichtig zu Icons:** Die Icons (Recycle-Zeichen, Telefon, LKW usw.) sind SVG-Code direkt im Projekt — sie sind gestochen scharf, übernehmen automatisch die Markenfarben und brauchen keine Generierung. AI-Bildgeneratoren erzeugen Pixelbilder mit Hintergrund, die als UI-Icons schlechter aussehen. Icons also bitte NICHT generieren. Sinnvoll generieren lassen kannst du: Fotos/Illustrationen für die 3 Bildplätze unten, optional ein Logo.

Farbwelt für alle Prompts: Dunkelgrün (#15462e), warmes Orange (#f39200), naturweiß.

---

## 1. Hero-Foto (Startseite, größtes Bild)

- **Platz:** `HomeHero.tsx` — rechte Bildfläche
- **Format:** Hochformat ca. 4:5, mind. 1200×1500 px
- **Inhalt:** Abholung in Aktion — Lieferwagen/Tankwagen vor einem Gastronomiebetrieb, Mitarbeiter trägt sauberes Altfett-Gebinde
- **Prompt-Vorschlag:**
  > Professionelles Foto: Ein freundlicher Mitarbeiter in dunkelgrüner Arbeitskleidung mit orangen Akzenten trägt ein sauberes Edelstahl-Gebinde für Altspeisefett zu einem kleinen weißen Lieferwagen vor einem Restaurant. Morgenlicht, warm und einladend, österreichische Kleinstadt. Hochformat 4:5, fotorealistisch, keine Texte oder Logos im Bild.

## 2. Nachhaltigkeits-Bild (Startseite, EcoSplit-Sektion)

- **Platz:** `EcoSplit.tsx` — "Aus gebrauchtem Speiseöl wird wertvolle Energie"
- **Format:** Querformat ca. 4:3, mind. 1600×1200 px
- **Inhalt:** Kreislauf-Idee — Altfett wird zu Energie/Biodiesel
- **Prompt-Vorschlag:**
  > Moderne, freundliche Illustration im Flat-Design: Kreislauf von gebrauchtem Speiseöl zu grüner Energie — links eine Friteuse/Küche, in der Mitte ein Sammel-Gebinde mit Recycling-Pfeilen, rechts ein grünes Blatt und Biodiesel-Tropfen. Farbpalette: Dunkelgrün #15462e, Orange #f39200, Naturweiß. Querformat 4:3, viel Weißraum, keine Texte.

## 3. Team-/Inhaberfoto (Geschichte-Seite)

- **Platz:** `app/profil/page.tsx` — neben "Verlässlich, bodenständig, persönlich"
- **Format:** Hochformat/quadratisch, mind. 1200×1200 px
- **Empfehlung:** Hier **echtes Foto** verwenden (Bernd Jurenich, Team oder Fuhrpark). Ein AI-generierter "Inhaber" wirkt bei einem Familienbetrieb unglaubwürdig und wäre irreführend. Falls kein Foto verfügbar: lieber ein Foto vom echten Fahrzeug/Standort machen.

---

## Optional

- **Logo / Bildmarke:** Falls gewünscht, kann ChatGPT eine Bildmarke entwerfen (Recycling-Tropfen in Grün/Orange) — danach am besten von einem Tool/Designer als SVG vektorisieren lassen.
- **OG-Image (Social-Vorschau):** 1200×630 px, Logo + "Ein Anruf genügt." auf Dunkelgrün — kann ich auch direkt im Code bauen, ohne Generierung.

## Einbau

Bilder einfach in den Projektordner legen (z. B. `public/images/hero.jpg`) und mir Bescheid geben — ich ersetze die Platzhalter (`ImageSlot`) dann durch optimierte `next/image`-Einbindungen.
