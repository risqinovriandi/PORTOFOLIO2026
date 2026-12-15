import { profile } from "../data/portfolio.js";

export default function Summary() {
  return (
    <section className="section section-border" id="summary" aria-labelledby="summary-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">01 — BACKGROUND</p>
          <h2 id="summary-title">Professional Summary</h2>
        </div>

        <div className="summary-layout">
          {profile.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
