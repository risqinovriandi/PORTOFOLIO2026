import { profile } from "../data/portfolio.js";

const capabilities = [
  "Technical learning",
  "Analytical thinking",
  "Problem solving",
  "Collaboration",
];

export default function Summary() {
  return (
    <section className="section section-border" id="summary" aria-labelledby="summary-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">01 — BACKGROUND</p>
          <h2 id="summary-title">Professional Summary</h2>
        </div>

        <div className="summary-layout">
          <div className="prose">
            {profile.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <aside className="summary-aside" aria-label="Skills developed through academic work">
            <p className="field-label">Developed through academic work</p>
            <ul className="plain-list">
              {capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
