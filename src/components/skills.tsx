"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import skills from "../datas/skills";
import { useJourney } from "./journey/JourneyProvider";
import "../styles/chapters.css";

const languages = new Set(["HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Python", "SQL"]);
const applications = new Set(["Node.js", "React.js", "React Native", "next.js", "Django", "Passport.js", "socket.io", "Wordpress"]);
const infrastructure = new Set(["Git", "Github", "Gitlab", "Mongodb", "MySQL", "Sqlite", "Ubuntu", "Linux"]);
const groups = [
  { name: "Langages", label: "Les fondations", description: "Les briques avec lesquelles je donne une forme à vos idées.", shortName: "Langages" },
  { name: "Applications", label: "Des idées aux interfaces", description: "Des applications connectées, du premier écran jusqu’aux services qui les font fonctionner.", shortName: "Applications" },
  { name: "Données & infra", label: "Solides, même en coulisses", description: "Organiser les données, versionner le code et faire tourner les systèmes sur des bases fiables.", shortName: "Données" },
  { name: "Création & collaboration", label: "Construire, ensemble", description: "Concevoir, partager et travailler avec les bonnes personnes : un projet avance aussi grâce à ces outils.", shortName: "Création" },
];

function groupOf(name: string) {
  if (languages.has(name)) return 0;
  if (applications.has(name)) return 1;
  if (infrastructure.has(name)) return 2;
  return 3;
}

// Normalized positions in the shared scene, with room for the guide's flight path.
const particlePositions = [
  [10, 18], [36, 10], [65, 12], [88, 17], [16, 38], [44, 28], [68, 18],
  [92, 41], [8, 64], [45, 60], [65, 65], [90, 88], [12, 90], [35, 84],
  [58, 88], [80, 92], [49, 46],
];

export default function Skills() {
  const { chapter, step, goTo, reducedMotion } = useJourney();
  const particlesRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const [openedIndex, setOpenedIndex] = useState<number | null>(null);
  const isDialogOpen = openedIndex !== null;
  const activeIndex = chapter === "skills" ? Math.max(0, Math.min(3, step)) : 0;
  const group = groups[activeIndex];
  const visibleSkills = skills.filter((skill) => groupOf(skill.name) === activeIndex);
  const modalGroup = groups[openedIndex ?? activeIndex];
  const modalSkills = skills.filter((skill) => groupOf(skill.name) === (openedIndex ?? activeIndex));

  useEffect(() => {
    if (!isDialogOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isDialogOpen]);

  useEffect(() => {
    if (chapter !== "skills") return;
    const updateDiscovery = () => {
      const progress = Number(document.documentElement.style.getPropertyValue("--chapter-progress")) || 0;
      const localProgress = Math.max(0, Math.min(1, progress * 4 - activeIndex));
      particlesRef.current?.querySelectorAll<HTMLElement>("[data-skill-particle]").forEach((particle, index) => {
        particle.dataset.discovered = String(reducedMotion || localProgress * visibleSkills.length - index + 1 > .05);
      });
    };
    // Mirror the shared scroll clock into inspectable attributes without per-frame React updates.
    const observer = new MutationObserver(updateDiscovery);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    updateDiscovery();
    return () => observer.disconnect();
  }, [activeIndex, chapter, reducedMotion, visibleSkills.length]);

  return (
    <section id="skills" className="journey-chapter journey-space" data-world="skills" aria-labelledby="toolbox-title">
      <div className="journey-sticky">
        <div className="section-shell journey-scene-heading">
          <p className="journey-kicker"><span>04</span> / LA CONSTELLATION DES OUTILS</p>
          <h2 id="toolbox-title">Tout un univers à explorer.</h2>
        </div>
        <div ref={particlesRef} className={`toolbox-particles ${chapter === "skills" ? "is-active" : ""}`} aria-hidden="true">
          {visibleSkills.map(({ name, icon: Icon }, index) => {
            const [x, y] = particlePositions[index];
            return <span key={name} className="toolbox-particle" data-skill-particle={name} data-discovered={index === 0} data-mobile-hidden={index >= 7} style={{ "--particle-x": `${x}%`, "--particle-y": `${y}%`, "--particle-delay": `${index * -.7}s`, "--particle-reveal": `clamp(0, calc((var(--chapter-progress, 0) * 4 - ${activeIndex}) * ${visibleSkills.length} - ${index} + 1), 1)` } as CSSProperties}><Icon /><span>{name}</span><span className="toolbox-particle-spark">✦</span></span>;
          })}
        </div>
        <div className="section-shell journey-layout">
          <div className="journey-copy discovery-dock toolbox-copy">
            <div className="journey-card toolbox-card">
              <div className="toolbox-card-topline"><span>CONSTELLATION {String(activeIndex + 1).padStart(2, "0")} / 04</span><span>{visibleSkills.length} OUTILS</span></div>
              <div className="toolbox-group" key={group.name}>
                <h3>{group.name}<FiArrowUpRight aria-hidden="true" /></h3>
                <p className="toolbox-group-description">{group.description}</p>
              </div>
              <div className="career-stop-action"><button ref={openButtonRef} type="button" onClick={(event) => { returnFocusRef.current = event.currentTarget; setOpenedIndex(activeIndex); dialogRef.current?.showModal(); }}>Voir les outils <FiArrowUpRight aria-hidden="true" /></button></div>
            </div>
            <div className="journey-stepper toolbox-stepper" role="group" aria-label="Explorer les familles de compétences">
              {groups.map((item, index) => <button type="button" key={item.name} className={activeIndex === index ? "is-active" : ""} aria-pressed={activeIndex === index} onClick={() => goTo("skills", index)}><span>{String(index + 1).padStart(2, "0")}</span><span>{item.shortName}</span></button>)}
            </div>
          </div>
        </div>
      </div>
      <dialog ref={dialogRef} className="journey-detail-dialog toolbox-dialog" aria-labelledby="toolbox-modal-title" onClose={() => { setOpenedIndex(null); (returnFocusRef.current ?? openButtonRef.current)?.focus({ preventScroll: true }); }} onClick={(event) => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialogRef.current?.close(); } }}>
        <div className="career-dialog-top"><span>LES BONS OUTILS POUR LES BONNES IDÉES</span><button type="button" className="career-dialog-close" aria-label="Fermer les outils" onClick={() => dialogRef.current?.close()} autoFocus><FiX aria-hidden="true" /></button></div>
        <div className="career-dialog-body">
          <p className="career-modal-kicker">{modalGroup.label} · {modalSkills.length} outils</p>
          <h3 id="toolbox-modal-title">{modalGroup.name}</h3>
          <div className="career-origin-tabs toolbox-modal-groups" role="group" aria-label="Explorer les familles d’outils">{groups.map((item, index) => <button type="button" key={item.name} aria-pressed={(openedIndex ?? activeIndex) === index} className={(openedIndex ?? activeIndex) === index ? "is-active" : ""} onClick={() => setOpenedIndex(index)}>{item.shortName}</button>)}</div>
          <p className="toolbox-modal-description">{modalGroup.description}</p>
          <ul className="toolbox-skills toolbox-modal-skills" aria-label={`Compétences : ${modalGroup.name}`}>
            {modalSkills.map(({ name, icon: Icon }) => <li className="journey-chip toolbox-skill" key={name}><Icon aria-hidden="true" /><span>{name}</span></li>)}
          </ul>
        </div>
        <div className="career-dialog-bottom"><span>40 OUTILS. UNE MÊME ENVIE : CRÉER DES CHOSES UTILES.</span><button type="button" onClick={() => dialogRef.current?.close()}>Reprendre le voyage <FiArrowUpRight aria-hidden="true" /></button></div>
      </dialog>
    </section>
  );
}
