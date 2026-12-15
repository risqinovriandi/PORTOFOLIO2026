import { Fragment } from "react";
import { education, profile } from "../data/portfolio.js";
import SocialLinks from "./SocialLinks.jsx";

export default function Hero() {
  const identityParts = profile.professionalIdentity.split(" | ");

  return (
    <section className="hero shell" id="home" aria-labelledby="hero-title">
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="hero-copy">
        <p className="eyebrow">PERSONAL IDENTITY</p>
        <h1 id="hero-title">{profile.name}</h1>
        <p className="professional-identity">
          {identityParts.map((part, index) => (
            <Fragment key={part}>
              {index > 0 && <span className="identity-sep" aria-hidden="true" />}
              <span>{part}</span>
            </Fragment>
          ))}
        </p>
        <p className="hero-headline">{profile.headline}</p>
        <p className="hero-intro">{profile.intro}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View My Projects
          </a>
          <a className="button button-secondary" href={profile.cv} download>
            Download CV
          </a>
        </div>

        <SocialLinks />
      </div>

      <aside className="profile-card" aria-labelledby="snapshot-title">
        <p className="eyebrow">AT A GLANCE</p>
        <h2 id="snapshot-title">Informatics scope</h2>
        <p className="card-note">Areas of interest and ongoing learning.</p>
        <ul className="focus-chips">
          {profile.focusAreas.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
        <dl className="snapshot-list">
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
      </aside>
    </section>
  );
}
