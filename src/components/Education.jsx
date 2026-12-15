import { education } from "../data/portfolio.js";

export default function Education() {
  return (
    <section className="section section-border" id="education" aria-labelledby="education-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">02 — ACADEMIC BACKGROUND</p>
          <h2 id="education-title">Education</h2>
        </div>

        <article className="resume-entry single-entry">
          <div className="resume-meta">
            <span className="entry-category">Undergraduate degree</span>
          </div>
          <div className="resume-body">
            <h3>{education.university}</h3>
            <dl className="resume-fields">
              <div>
                <dt>Program</dt>
                <dd>{education.program}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{education.status}</dd>
              </div>
              <div>
                <dt>Expected graduation</dt>
                <dd>{education.expectedGraduation}</dd>
              </div>
            </dl>
            <ul className="plain-list">
              {education.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
