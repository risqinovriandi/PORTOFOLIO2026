import { placeholder, experiences } from "../data/portfolio.js";

export default function Experience() {
  return (
    <section className="section section-border" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">05 — ACTIVITIES</p>
          <h2 id="experience-title">Experience &amp; Organizational Activities</h2>
        </div>

        <div className="resume-list">
          {experiences.map((item) => (
            <article className="resume-entry" key={item.id}>
              <div className="resume-meta">
                <span className="entry-category">{item.type}</span>
                {item.isPlaceholder && (
                  <span className="placeholder-badge">Placeholder entry</span>
                )}
              </div>

              <div className="resume-body">
                <h3>{item.title}</h3>
                <p className="entry-subtitle">{item.organization}</p>
                <dl className="resume-fields">
                  <div>
                    <dt>Role / division</dt>
                    <dd className={item.role === placeholder ? "placeholder-text" : undefined}>
                      {item.role}
                    </dd>
                  </div>
                  <div>
                    <dt>Period</dt>
                    <dd className={item.period === placeholder ? "placeholder-text" : undefined}>
                      {item.period}
                    </dd>
                  </div>
                </dl>
                <p>{item.description}</p>
                <p className="field-label">Contributions</p>
                <ul className="plain-list">
                  {item.contributions.map((contribution) => (
                    <li
                      key={contribution}
                      className={contribution === placeholder ? "placeholder-text" : undefined}
                    >
                      {contribution}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
