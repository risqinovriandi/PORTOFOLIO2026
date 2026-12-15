import { certifications, placeholder } from "../data/portfolio.js";

export default function Certifications() {
  return (
    <section className="section section-border" id="certifications" aria-labelledby="certifications-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">06 — CREDENTIALS</p>
          <h2 id="certifications-title">Certifications</h2>
          <p className="section-note">
            No verified certifications have been provided yet. Add each
            credential with its issuer, year, and a real credential link.
          </p>
        </div>

        <div className="resume-list">
          {certifications.map((certification) => (
            <article className="resume-entry" key={certification.id}>
              <div className="resume-meta">
                <span className="entry-category">Credential</span>
                {certification.isPlaceholder && (
                  <span className="placeholder-badge">Placeholder entry</span>
                )}
              </div>
              <div className="resume-body">
                <h3>{certification.title}</h3>
                <dl className="resume-fields">
                  <div>
                    <dt>Issuer</dt>
                    <dd className={certification.issuer === placeholder ? "placeholder-text" : undefined}>
                      {certification.issuer}
                    </dd>
                  </div>
                  <div>
                    <dt>Year</dt>
                    <dd className={certification.year === placeholder ? "placeholder-text" : undefined}>
                      {certification.year}
                    </dd>
                  </div>
                  <div>
                    <dt>Credential link</dt>
                    <dd>
                      {certification.credential ? (
                        <a href={certification.credential} target="_blank" rel="noreferrer">
                          {certification.credential}
                        </a>
                      ) : (
                        <span className="placeholder-text">Not provided — add only a verified credential URL.</span>
                      )}
                    </dd>
                  </div>
                </dl>
                <p>{certification.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
