import { profile } from "../data/portfolio.js";

export default function Contact() {
  const hasEmail = Boolean(profile.email);

  return (
    <section className="section section-border contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">07 — CONTACT</p>
          <h2 id="contact-title">Contact</h2>
          <p className="section-note">
            Verified contact details have not been provided yet. Add them in
            <code> src/data/portfolio.js</code> before publishing.
          </p>
        </div>

        <div className="contact-layout">
          <div className="prose">
            <p>
              Risqi is open to opportunities, collaborations, and conversations
              about information technology once verified contact channels are
              available.
            </p>
            <dl className="contact-list">
              {profile.socials.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noreferrer">
                        {item.url}
                      </a>
                    ) : (
                      <span className="placeholder-text">
                        Not provided — add a verified {item.label.toLowerCase()} detail.
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="contact-action" aria-label="Contact action">
            {hasEmail ? (
              <a
                className="button button-primary"
                href={`mailto:${profile.email}?subject=Hello%20Risqi`}
              >
                Send an email
              </a>
            ) : (
              <button className="button button-primary" type="button" disabled>
                Add verified email to enable contact
              </button>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
