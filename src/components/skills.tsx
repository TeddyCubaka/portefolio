"use client";

import { useState } from "react";
import { FiArrowDownRight } from "react-icons/fi";
import skills from "../datas/skills";
import "../styles/chapters.css";

const development = new Set([
  "HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Python", "Node.js", "React.js",
  "React Native", "next.js", "Django", "Passport.js", "socket.io", "Wordpress", "Vs Code",
]);
const infrastructure = new Set(["Git", "Github", "Gitlab", "Mongodb", "SQL", "MySQL", "Sqlite", "Ubuntu", "Linux"]);
const categories = ["Tous", "Développement", "Données & infra", "Design & outils"] as const;
type Category = (typeof categories)[number];

function categoryOf(name: string): Category {
  if (development.has(name)) return "Développement";
  if (infrastructure.has(name)) return "Données & infra";
  return "Design & outils";
}

export default function Skills() {
  const [selected, setSelected] = useState<Category>("Tous");
  const visibleSkills = skills.filter((skill) => selected === "Tous" || categoryOf(skill.name) === selected);

  return (
    <section id="skills" className="toolbox-section" aria-labelledby="toolbox-title">
      <div className="section-shell">
        <div className="toolbox-topline reveal"><p className="eyebrow">03 / LA BOÎTE À OUTILS</p><span className="toolbox-corner" aria-hidden="true"><FiArrowDownRight /></span></div>
        <div className="toolbox-heading reveal">
          <h2 className="section-heading" id="toolbox-title">Les bons outils.<br /><span>Les bonnes idées.</span></h2>
          <p>Chaque projet a ses défis. Je choisis les technologies qui lui correspondent, de la première maquette à la mise en ligne.</p>
        </div>
        <div className="toolbox-filter-row reveal">
          <div className="toolbox-filters" role="group" aria-label="Filtrer les compétences">
            {categories.map((category) => (
              <button type="button" key={category} aria-pressed={selected === category} aria-controls="toolbox-skills" className={selected === category ? "toolbox-filter is-active" : "toolbox-filter"} onClick={() => setSelected(category)}>
                {category}<span>{category === "Tous" ? skills.length : skills.filter((skill) => categoryOf(skill.name) === category).length}</span>
              </button>
            ))}
          </div>
          <p className="toolbox-count" role="status" aria-live="polite">{visibleSkills.length} outils à explorer</p>
        </div>
        <ul className="toolbox-skills" id="toolbox-skills" aria-label={`Compétences : ${selected}`}>
          {visibleSkills.map(({ name, icon: Icon }, index) => (
            <li className="toolbox-skill" key={name} style={{ animationDelay: `${Math.min(index, 12) * 24}ms` }}><Icon aria-hidden="true" /><span>{name}</span><span className="toolbox-skill-dot" aria-hidden="true" /></li>
          ))}
        </ul>
        <div className="toolbox-bottomline"><span>LE CODE EST UN OUTIL.</span><span>L’IMPACT, LA FINALITÉ.</span><span aria-hidden="true">✳</span></div>
      </div>
    </section>
  );
}
