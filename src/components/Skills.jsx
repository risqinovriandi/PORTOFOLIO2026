import { skillGroups } from "../data/portfolio.js";
import Pending from "./Pending.jsx";

export default function Skills() {
  return (
    <section className="section section-border" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">03 — CAPABILITIES</p>
          <h2 id="skills-title">Technical Skills</h2>
          <p className="section-note">
            Technology names come from the projects and programs listed on this
            page. Categories that are not confirmed yet are marked openly instead
            of being estimated.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              {group.items.length > 0 ? (
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="skill-pending">
                  <Pending />
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
