import { certifications } from "../data/portfolio.js";
import Pending from "./Pending.jsx";

export default function Certifications() {
  return (
    <section className="section section-border" id="certifications" aria-labelledby="certifications-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">06 — CREDENTIALS</p>
          <h2 id="certifications-title">Certifications</h2>
          <p className="section-note">
            Credential verification links are added only when the issuer provides
            a public URL. No credential ID or URL is invented.
          </p>
        </div>

        <div className="resume-list">
          {certifications.map((certification) => (
            <article className="resume-entry" key={certification.id}>
              <div className="resume-meta">
                <span className="entry-category">Certification</span>
              </div>
              <div className="resume-body">
                <h3>{certification.title}</h3>
                <dl className="resume-fields">
                  <div>
                    <dt>Issuer</dt>
                    <dd>{certification.issuer}</dd>
                  </div>
                  {certification.program && (
                    <div>
                      <dt>Program</dt>
                      <dd>{certification.program}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Issued</dt>
                    <dd>{certification.issued}</dd>
                  </div>
                  {certification.validUntil && (
                    <div>
                      <dt>Valid until</dt>
                      <dd>{certification.validUntil}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Credential ID</dt>
                    <dd>
                      {certification.credentialId || (
                        <Pending>Not provided yet.</Pending>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
