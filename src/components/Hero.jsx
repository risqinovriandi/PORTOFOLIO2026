import { education, profile } from "../data/portfolio.js";

export default function Hero() {
  return (
    <section className="hero shell" id="home" aria-labelledby="hero-title">
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="hero-copy">
        <p className="eyebrow">PERSONAL IDENTITY</p>
        <h1 id="hero-title">{profile.name}</h1>
        <p className="professional-identity">{profile.professionalIdentity}</p>
        <p className="hero-headline">{profile.headline}</p>
        <p className="hero-summary">{profile.summary[0]}</p>
        <p className="hero-summary">{profile.summary[1]}</p>

        <div className="hero-actions">
          <a className="button button-primary" href={profile.cv} download>
            Download CV
          </a>
          <a className="button button-secondary" href="#projects">
            View Projects
          </a>
        </div>
      </div>

      <aside className="profile-card" aria-labelledby="snapshot-title">
        <p className="eyebrow">AT A GLANCE</p>
        <h2 id="snapshot-title">Profile snapshot</h2>
        <dl className="snapshot-list">
          <div>
            <dt>Full name</dt>
            <dd>{profile.name}</dd>
          </div>
          <div>
            <dt>Current status</dt>
            <dd>{profile.professionalIdentity}</dd>
          </div>
          <div>
            <dt>University</dt>
            <dd>{education.university}</dd>
          </div>
          <div>
            <dt>Program</dt>
            <dd>{education.program}</dd>
          </div>
          <div>
            <dt>Expected graduation</dt>
            <dd>{education.expectedGraduation}</dd>
          </div>
        </dl>
        <div className="snapshot-focus">
          <p className="field-label">Areas of interest</p>
          <ul>
            {profile.focusAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </aside>
    </section>
  );
}
