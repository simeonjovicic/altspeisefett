"use client";

import { useEffect, useRef, useState } from "react";

const CELLS = [
  { target: 1989, suffix: "", label: "Gegründet als Familienbetrieb" },
  { target: 3, suffix: "", label: "Bundesländer im Einzugsgebiet" },
  { target: 0, suffix: " €", label: "Mindestmenge & Vertragsbindung" },
  { target: 100, suffix: " %", label: "Umweltgerechte Verwertung" },
];

const DURATION = 1600;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

export function TrustStrip() {
  const ref = useRef<HTMLElement>(null);
  const [vals, setVals] = useState(() => CELLS.map((c) => c.target));
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || started.current) return;
        started.current = true;
        io.disconnect();
        const t0 = performance.now();
        let raf = 0;
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / DURATION);
          const e = easeOut(p);
          setVals(CELLS.map((c) => Math.round(c.target * e)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setVals(CELLS.map(() => 0));
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="trust-strip" ref={ref}>
      <div className="container">
        <div className="trust-row">
          {CELLS.map(({ suffix, label }, i) => (
            <div key={label} className="trust-cell" data-reveal={i + 1}>
              <span className="t-num">
                {vals[i]}
                {suffix}
              </span>
              <span className="t-lbl">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
