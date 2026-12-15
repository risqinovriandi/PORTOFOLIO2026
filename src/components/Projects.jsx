import { projects } from "../data/portfolio.js";
import Pending from "./Pending.jsx";

export default function Projects() {
  return (
    <section className="section section-border" id="projects" aria-labelledby="projects-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">04 — PROJECT EXPERIENCE</p>
          <h2 id="projects-title">Project Experience</h2>
          <p className="section-note">
            Project entries below use only confirmed information. Fields that are
            still unconfirmed are marked “Not yet confirmed.” rather than filled
            with estimates.
          </p>
        </div>

        <div className="resume-list">
          {projects.map((project) => (
            <article className="resume-entry" key={project.id}>
              <div className="resume-meta">
                <span className="entry-category">{project.category}</span>
              </div>

              <div className="resume-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <dl className="resume-fields">
                  <div>
                    <dt>Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                  <div>
                    <dt>Period</dt>
                    <dd>{project.period || <Pending />}</dd>
                  </div>
                  <div>
                    <dt>Technologies</dt>
                    <dd>
                      {project.technologies.length > 0 ? (
                        <ul className="inline-list">
                          {project.technologies.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        <Pending>Not fully confirmed.</Pending>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>Output / result</dt>
                    <dd>{project.outcome || <Pending />}</dd>
                  </div>
                  <div>
                    <dt>GitHub repository</dt>
                    <dd>
                      {project.repository ? (
                        <a href={project.repository} target="_blank" rel="noreferrer">
                          {project.repository}
                        </a>
                      ) : (
                        <Pending>Not available yet.</Pending>
                      )}
                    </dd>
                  </div>
                </dl>

                <p className="field-label">Responsibilities</p>
                <ul className="plain-list">
                  {project.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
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
