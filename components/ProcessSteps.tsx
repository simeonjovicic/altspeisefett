const STEPS = [
  {
    n: 1,
    title: "Anrufen",
    text: "Sie melden sich kurz bei uns und nennen Wunschtermin und Ort. Keine Mindestmenge nötig.",
  },
  {
    n: 2,
    title: "Wir holen ab",
    text: "Pünktliche, hygienische Abholung Ihrer Gebinde direkt vor Ort — flexibel oder regelmäßig.",
  },
  {
    n: 3,
    title: "Umweltgerecht verwertet",
    text: "Saubere Lagerung und ökologische Verwertung — vollständig nach AWG 2002.",
  },
  {
    n: 4,
    title: "Nachweis & Leergebinde",
    text: "Sie erhalten ein gereinigtes Leergebinde sowie Ihren Entsorgungsnachweis.",
  },
];

export function ProcessSteps() {
  return (
    <section className="section" id="abholung">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Vom Altfett zum Wertstoff</span>
          <h2 className="section-title">So einfach läuft Ihre Abholung ab</h2>
          <p className="lead">
            Ein Anruf genügt — den Rest übernehmen wir. Transparent,
            termingerecht und vollständig dokumentiert.
          </p>
        </div>
        <div className="proc-grid">
          {STEPS.map((s, i) => (
            <div key={s.n} className="proc-step">
              {i < STEPS.length - 1 ? <div className="proc-connector" /> : null}
              <div className="proc-num">{s.n}</div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
