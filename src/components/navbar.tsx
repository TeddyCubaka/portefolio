"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { FiCompass, FiFeather, FiMail, FiMoon, FiStar, FiSun, FiTrendingUp } from "react-icons/fi";
import { useJourney, type JourneyChapter } from "./journey/JourneyProvider";

const locations = [
  { id: "header", label: "Le parc", icon: FiCompass },
  { id: "about", label: "Les savoir-faire", icon: FiFeather },
  { id: "career", label: "Le parcours", icon: FiTrendingUp },
  { id: "skills", label: "L’orbite", icon: FiStar },
  { id: "contact", label: "Le contact", icon: FiMail },
] as const;

export default function Navbar() {
  const { chapter, goTo } = useJourney();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const navigate = (event: React.MouseEvent, id: JourneyChapter) => { event.preventDefault(); goTo(id); };
  return <header className={`site-nav ${chapter === "skills" ? "nav-in-orbit" : ""}`}>
    <div className="nav-inner">
      <a href="#header" className="wordmark" onClick={(event) => navigate(event, "header")} aria-label="Teddy Cubaka, retour au parc">teddy<span>.</span><small>CUBAKA<br /><span>UN UNIVERS À EXPLORER</span></small></a>
      <nav className="nav-map" aria-label="Les étapes de l’exploration">{locations.map(({ id, label, icon: Icon }, index) => <a href={`#${id}`} key={id} onClick={(event) => navigate(event, id)} aria-label={label} title={label} aria-current={chapter === id ? "location" : undefined}><span className="nav-map-number">0{index + 1}</span><Icon size={14} /><span className="nav-map-label">{label}</span></a>)}</nav>
      <button className="theme-button" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} aria-label={mounted && resolvedTheme === "dark" ? "Passer à la lumière du jour" : "Passer à la lumière du soir"}>{mounted && resolvedTheme === "dark" ? <FiSun size={17} /> : <FiMoon size={17} />}</button>
    </div>
    <div className="nav-woven-edge" aria-hidden="true" />
  </header>;
}
