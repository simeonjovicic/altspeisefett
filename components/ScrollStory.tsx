"use client";

import { useEffect, useRef, useState } from "react";
import { RecycleMark } from "@/components/RecycleMark";
import { PhoneIcon, TruckIcon, CheckIcon } from "@/components/icons";

const LeafIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </svg>
);

const DocIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="m9 15 2 2 4-4" />
  </svg>
);

const STEPS = [
  {
    title: "Sie rufen an",
    text: "Wunschtermin und Ort nennen — mehr braucht es nicht. Keine Mindestmenge, keine Vertragsbindung.",
    sceneTitle: "Ein Anruf",
    sceneSub: "+43 664 1011812",
    icon: <PhoneIcon />,
  },
  {
    title: "Wir holen ab",
    text: "Pünktlich und hygienisch direkt bei Ihrem Betrieb — von der kleinen Gastronomie bis zur großen Kette. Auch kurzfristig.",
    sceneTitle: "Abholung vor Ort",
    sceneSub: "Flexibel oder regelmäßig",
    icon: <TruckIcon />,
  },
  {
    title: "Umweltgerecht verwertet",
    text: "Ihr Altfett ist kein Abfall, sondern ein Wertstoff: Es wird nach AWG 2002 ökologisch aufbereitet und fließt zurück in den Kreislauf.",
    sceneTitle: "Zurück in den Kreislauf",
    sceneSub: "100 % nach AWG 2002",
    icon: <LeafIcon />,
  },
  {
    title: "Nachweis & Leergebinde",
    text: "Sie erhalten ein gereinigtes Leergebinde und Ihren Entsorgungsnachweis — vollständig dokumentiert. Erledigt.",
    sceneTitle: "Alles dokumentiert",
    sceneSub: "Nachweis inklusive",
    icon: <DocIcon />,
  },
];

export function ScrollStory() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(STEPS.length - 1);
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
        setActive(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)));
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
      className="story"
      id="abholung"
      ref={ref}
      style={{ "--p": prog } as React.CSSProperties}
    >
      <div className="story-pin">
        <div className="container story-grid">
          <div className="story-copy">
            <span className="eyebrow on-dark">So einfach geht&apos;s</span>
            <h2 className="story-title">
              Ein Anruf genügt.
              <br />
              <span className="dim">Den Rest übernehmen wir.</span>
            </h2>
            <ol className="story-steps">
              {STEPS.map((s, i) => (
                <li
                  key={s.title}
                  data-state={
                    i < active ? "done" : i === active ? "active" : "todo"
                  }
                >
                  <span className="story-num">
                    <span className="n">{i + 1}</span>
                    <span className="c">
                      <CheckIcon strokeWidth={3} />
                    </span>
                  </span>
                  <div className="story-step-body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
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
              {STEPS.map((s, i) => (
                <div
                  key={s.title}
                  className="stage-scene"
                  data-on={i === active || undefined}
                >
                  <span className="stage-ico">{s.icon}</span>
                  <span className="stage-title">{s.sceneTitle}</span>
                  <span className="stage-sub">{s.sceneSub}</span>
                </div>
              ))}
              <div className="stage-foot">
                <span className="stage-counter">
                  0{active + 1}
                  <span> / 0{STEPS.length}</span>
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
