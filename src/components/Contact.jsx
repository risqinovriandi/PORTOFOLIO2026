import { profile } from "../data/portfolio.js";

export default function Contact() {
  return (
    <section className="section section-border contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">07 — CONTACT</p>
          <h2 id="contact-title">Contact</h2>
          <p className="section-note">
            Reach Risqi directly through email, WhatsApp, LinkedIn, or GitHub.
          </p>
        </div>

        <div className="contact-layout">
          <div className="prose">
            <p>
              Risqi is open to internship opportunities, collaborations, and
              conversations about information technology, Internet of Things, and
              web development.
            </p>
            <dl className="contact-list">
              {profile.contactChannels.map((channel) => (
                <div key={channel.label}>
                  <dt>{channel.label}</dt>
                  <dd>
                    <a
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {channel.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="contact-action" aria-label="Contact actions">
            <a className="button button-primary" href={`mailto:${profile.email}`}>
              Email Risqi
            </a>
            <a
              className="button button-secondary"
              href={profile.whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
