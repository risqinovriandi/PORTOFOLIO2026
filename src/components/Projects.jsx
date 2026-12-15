import { placeholder, projects } from "../data/portfolio.js";

export default function Projects() {
  return (
    <section className="section section-border" id="projects" aria-labelledby="projects-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">04 — PROJECT EXPERIENCE</p>
          <h2 id="projects-title">Project Experience</h2>
          <p className="section-note">
            No verified project details have been provided yet. The entry below
            documents the format only and must be replaced before publishing.
          </p>
        </div>

        <div className="resume-list">
          {projects.map((project) => (
            <article className="resume-entry" key={project.id}>
              <div className="resume-meta">
                <span className="entry-category">{project.category}</span>
                {project.isPlaceholder && (
                  <span className="placeholder-badge">Placeholder entry</span>
                )}
              </div>

              <div className="resume-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <dl className="resume-fields">
                  <div>
                    <dt>Role</dt>
                    <dd className={project.role === placeholder ? "placeholder-text" : undefined}>
                      {project.role}
                    </dd>
                  </div>
                  <div>
                    <dt>Period</dt>
                    <dd className={project.period === placeholder ? "placeholder-text" : undefined}>
                      {project.period}
                    </dd>
                  </div>
                  <div>
                    <dt>Technologies</dt>
                    <dd>
                      <ul className="inline-list">
                        {project.technologies.map((item) => (
                          <li key={item} className={item === placeholder ? "placeholder-text" : undefined}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt>Output / result</dt>
                    <dd className={project.outcome === placeholder ? "placeholder-text" : undefined}>
                      {project.outcome}
                    </dd>
                  </div>
                  <div>
                    <dt>GitHub repository</dt>
                    <dd>
                      {project.repository ? (
                        <a href={project.repository} target="_blank" rel="noreferrer">
                          {project.repository}
                        </a>
                      ) : (
                        <span className="placeholder-text">Not provided — add only a verified repository URL.</span>
                      )}
                    </dd>
                  </div>
                </dl>

                <p className="field-label">Responsibilities</p>
                <ul className="plain-list">
                  {project.responsibilities.map((item) => (
                    <li key={item} className={item === placeholder ? "placeholder-text" : undefined}>
                      {item}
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
