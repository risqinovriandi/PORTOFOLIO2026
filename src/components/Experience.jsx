import { experiences } from "../data/portfolio.js";
import Pending from "./Pending.jsx";

export default function Experience() {
  return (
    <section className="section section-border" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">05 — ACTIVITIES</p>
          <h2 id="experience-title">Experience &amp; Organizational Activities</h2>
          <p className="section-note">
            Campus organization or committee experience is not listed here
            because it has not been confirmed yet.
          </p>
        </div>

        <div className="resume-list">
          {experiences.map((item) => (
            <article className="resume-entry" key={item.id}>
              <div className="resume-meta">
                <span className="entry-category">{item.type}</span>
              </div>

              <div className="resume-body">
                <h3>{item.title}</h3>
                <p className="entry-subtitle">{item.organization}</p>

                <dl className="resume-fields">
                  <div>
                    <dt>Position</dt>
                    <dd>{item.role}</dd>
                  </div>
                  <div>
                    <dt>Employment type</dt>
                    <dd>{item.employmentType}</dd>
                  </div>
                  <div>
                    <dt>Period</dt>
                    <dd>{item.period}</dd>
                  </div>
                  <div>
                    <dt>Duration</dt>
                    <dd>{item.duration}</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>{item.location}</dd>
                  </div>
                </dl>

                <p>{item.description}</p>

                {item.skills.length > 0 && (
                  <>
                    <p className="field-label">Skills</p>
                    <ul className="inline-list">
                      {item.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </>
                )}

                {item.note && (
                  <p className="entry-note">
                    <Pending>{item.note}</Pending>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
