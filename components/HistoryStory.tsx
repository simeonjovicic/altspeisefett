"use client";

import { useEffect, useRef, useState } from "react";
import { RecycleMark } from "@/components/RecycleMark";

const MILESTONES = [
  {
    year: "1989",
    title: "Gründung des Familienbetriebs",
    text: "Der Start als verlässlicher Partner für die Entsorgung von Speisefetten und Speiseöl in Ostösterreich.",
    sceneSub: "Wo alles begann",
  },
  {
    year: "2002",
    title: "Entsorgung nach AWG",
    text: "Konsequente Ausrichtung auf das Abfallwirtschaftsgesetz 2002 — saubere, umweltgerechte Lagerung und Entsorgung mit lückenlosem Nachweis.",
    sceneSub: "Gesetzeskonform & dokumentiert",
  },
  {
    year: "2011",
    title: "Bernd Jurenich übernimmt",
    text: "Die nächste Generation führt das Unternehmen erfolgreich weiter — mit demselben Anspruch an Qualität und persönlichen Service.",
    sceneSub: "Die nächste Generation",
  },
  {
    year: "Heute",
    title: "Für jede Menge eingerichtet",
    text: "Ob große Fast-Food-Kette, kleiner Gastronomiebetrieb oder Catering-Unternehmen — in Wien, Niederösterreich und dem nördlichen Burgenland.",
    sceneSub: "Wien · NÖ · Burgenland",
  },
];

export function HistoryStory() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(MILESTONES.length - 1);
      setProg(1);
      return;
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        if (total <= 0) return;
        const p = Math.min(1, Math.max(0, -rect.top / total));
        setProg(p);
        setActive(
          Math.min(MILESTONES.length - 1, Math.floor(p * MILESTONES.length))
        );
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      className="story story--history"
      ref={ref}
      style={{ "--p": prog } as React.CSSProperties}
    >
      <div className="story-pin">
        <div className="container story-grid">
          <div className="story-copy">
            <span className="eyebrow on-dark">Meilensteine</span>
            <h2 className="story-title">
              Über 35 Jahre
              <br />
              <span className="dim">im Dienst der Gastronomie.</span>
            </h2>
            <ol className="story-steps history-steps">
              {MILESTONES.map((m, i) => (
                <li
                  key={m.year}
                  data-state={
                    i < active ? "done" : i === active ? "active" : "todo"
                  }
                >
                  <span className="story-year">{m.year}</span>
                  <div className="story-step-body">
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="story-stage">
            <div className="stage-card">
              <RecycleMark
                className="stage-ring"
                greenStroke="rgba(255,255,255,.14)"
                orangeStroke="rgba(243,146,0,.35)"
                strokeWidth={1}
              />
              {MILESTONES.map((m, i) => (
                <div
                  key={m.year}
                  className="stage-scene"
                  data-on={i === active || undefined}
                >
                  <span className="stage-year">{m.year}</span>
                  <span className="stage-title">{m.title}</span>
                  <span className="stage-sub">{m.sceneSub}</span>
                </div>
              ))}
              <div className="stage-foot">
                <span className="stage-counter">
                  0{active + 1}
                  <span> / 0{MILESTONES.length}</span>
                </span>
                <span className="stage-bar">
                  <span style={{ width: `${prog * 100}%` }} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
