"use client";

import { useState } from "react";
import { FiChevronDown, FiMessageCircle, FiMousePointer } from "react-icons/fi";
import { useJourney } from "./JourneyProvider";
import World from "./World";

export function RobotDrawing() {
  return (
    <svg viewBox="0 0 120 154" fill="none" className="robot-drawing" aria-hidden="true">
      <ellipse cx="60" cy="148" rx="30" ry="5" fill="#34251d" opacity=".15" />
      <g className="robot-leg robot-leg-back"><path d="m66 104 14 20-6 20h16" stroke="#3b2b20" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></g>
      <g className="robot-arm robot-arm-left"><path d="m37 76-17 18 8 15" stroke="#3b2b20" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /><circle cx="29" cy="110" r="6" fill="#e8b64f" stroke="#3b2b20" strokeWidth="2" /></g>
      <rect x="35" y="67" width="51" height="44" rx="14" fill="#e8b64f" stroke="#3b2b20" strokeWidth="3" />
      <path d="M46 79h28v20H46z" fill="#f6edd7" stroke="#3b2b20" strokeWidth="2" strokeLinejoin="round" />
      <path d="m51 84 5 5-5 5m9 0h9" stroke="#3b2b20" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <g className="robot-arm robot-arm-right"><path d="m83 76 16 13 10-19" stroke="#3b2b20" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /><circle cx="110" cy="67" r="6" fill="#e8b64f" stroke="#3b2b20" strokeWidth="2" /></g>
      <g className="robot-leg robot-leg-front"><path d="m52 108-13 17 12 19h16" stroke="#3b2b20" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></g>
      <path d="M60 20V9" stroke="#3b2b20" strokeWidth="3" strokeLinecap="round" /><circle cx="60" cy="7" r="5" fill="#cc613b" stroke="#3b2b20" strokeWidth="2" />
      <path d="M22 38v17m76-17v17" stroke="#3b2b20" strokeWidth="5" strokeLinecap="round" />
      <rect x="27" y="23" width="67" height="45" rx="17" fill="#f6edd7" stroke="#3b2b20" strokeWidth="3" />
      <rect x="35" y="32" width="51" height="27" rx="11" fill="#3b2b20" />
      <g className="robot-eyes"><path d="M48 41v6m24-6v6" stroke="#e8b64f" strokeWidth="4" strokeLinecap="round" /><path d="M54 51q6 4 12 0" stroke="#e8b64f" strokeWidth="2" strokeLinecap="round" /></g>
      <path d="m33 31 6-3" stroke="#fffdf4" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

const guideMessages = {
  header: "Scrolle doucement : je t’emmène découvrir l’univers de Teddy. Tu peux revenir en arrière à tout moment.",
  about: "Chaque arbre cache un savoir-faire. Avançons : les idées de Teddy prennent racine ici.",
  career: "Une nouvelle halte ! Clique sur la carte ou appuie sur Y pour explorer cette expérience.",
  skills: "Bienvenue en orbite ! Avance pour découvrir les outils qui donnent vie aux projets.",
  contact: "Nous voilà arrivés. Je me mets au clavier… à toi de me dicter ton message !",
};

export default function Companion() {
  const { chapter, step, robotName } = useJourney();
  const [quiet, setQuiet] = useState(false);
  const [extraTips, setExtraTips] = useState(false);
  const showAdvice = !quiet && (chapter === "header" || extraTips);
  const flight = chapter === "skills";
  return (
    <>
      <World chapter={chapter} step={step} />
      <div className="world-stage companion-stage">
      <div className="journey-robot" data-robot-mode={flight ? "flight" : chapter === "contact" ? "typing" : chapter === "header" ? "greeting" : "walking"} data-testid="persistent-robot">
        {showAdvice && <div className="robot-bubble" key={chapter}><span className="robot-bubble-kicker">{chapter === "header" ? "MBOTE, EXPLORATEUR !" : `${robotName}, votre guide`}</span><p>{chapter === "header" ? <>Moi, c’est <strong>{robotName}</strong>. </> : null}{guideMessages[chapter]}</p><span className="robot-bubble-hint">{chapter === "career" ? <><kbd>Y</kbd> pour voir les détails</> : chapter === "contact" ? <><FiMessageCircle /> À vous d’écrire la suite</> : <><FiChevronDown /> Faites défiler pour avancer</>}</span></div>}
        <div className="robot-character"><RobotDrawing /></div>
        <svg className="robot-ufo" viewBox="0 0 220 100" fill="none" aria-hidden="true"><ellipse cx="110" cy="77" rx="57" ry="13" fill="#e9b94a" opacity=".18" /><path d="M47 51c0-63 126-63 126 0" fill="#b9dbd444" stroke="#e9be6a" strokeWidth="2" /><ellipse cx="110" cy="53" rx="103" ry="25" fill="#e9b94a" stroke="#39281e" strokeWidth="3" /><path d="M9 55c33 42 166 42 202 0" fill="#658572" stroke="#39281e" strokeWidth="3" /><ellipse cx="110" cy="48" rx="66" ry="12" fill="#f2d998" stroke="#39281e" strokeWidth="2" />{[48, 80, 112, 144, 176].map((x) => <circle key={x} cx={x} cy="65" r="4" fill="#fff2ba" />)}<path d="m82 83-20 15m48-12v12m28-15 20 15" stroke="#efc568" strokeWidth="3" strokeLinecap="round" opacity=".6" /></svg>
        <button type="button" className="robot-nameplate" aria-label={showAdvice ? "Masquer les conseils du robot" : "Afficher les conseils du robot"} aria-expanded={showAdvice} onClick={() => { if (chapter === "header") setQuiet(!quiet); else { setQuiet(false); setExtraTips(!extraTips); } }}><span className="robot-name-dot" />{robotName}<FiMessageCircle size={10} /></button>
      </div>
      </div>
    </>
  );
}

export function JourneyHUD() {
  const { chapter, goTo, robotName } = useJourney();
  const labels = { header: "L’entrée du parc", about: "La forêt des savoir-faire", career: "Les collines du parcours", skills: "La constellation des outils", contact: "La planète des rencontres" };
  const order = ["header", "about", "career", "skills", "contact"] as const;
  const index = order.indexOf(chapter);
  return <aside className={`journey-hud ${chapter === "skills" ? "journey-hud-space" : ""}`} aria-label="Votre progression"><div><span className="hud-live-dot" /><span>{labels[chapter]}</span><span className="hud-guide">avec {robotName}</span></div><div className="hud-hint"><FiMousePointer size={12} /> Votre scroll fait avancer l’histoire</div><button type="button" onClick={() => goTo(order[Math.min(4, index + 1)])}>{String(index + 1).padStart(2, "0")} <span>/ 05</span><FiChevronDown size={15} /></button><span className="hud-progress" /></aside>;
}
