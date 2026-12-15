import { placeholder, skillGroups } from "../data/portfolio.js";

export default function Skills() {
  return (
    <section className="section section-border" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <div className="section-heading-block">
          <p className="eyebrow">03 — CAPABILITIES</p>
          <h2 id="skills-title">Technical Skills</h2>
          <p className="section-note">
            Grouped by area. Technology names are added only when verified; no
            proficiency percentages are shown.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item} className={item === placeholder ? "placeholder-text" : undefined}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
