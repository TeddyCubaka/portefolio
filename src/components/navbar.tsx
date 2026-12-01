"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";

const links = [{ href: "about", label: "Mon univers" }, { href: "career", label: "Mon parcours" }, { href: "skills", label: "Mes outils" }];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-15% 0px -45% 0px", threshold: 0 });
    document.querySelectorAll("#header, #about, #career, #skills, #contact").forEach((element) => observer.observe(element));
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => { observer.disconnect(); window.removeEventListener("keydown", closeOnEscape); };
  }, []);
  return (
    <>
      <div className="edition-bar"><div className="section-shell"><span>DU CONGO, AVEC DU CODE <span aria-hidden="true">✳</span></span><span>UN PEU DE CRÉATIVITÉ. BEAUCOUP DE CARACTÈRE.</span></div></div>
      <header className="site-nav">
        <div className="section-shell nav-inner">
          <a className="wordmark" href="#header" aria-label="Teddy Cubaka, accueil">teddy<span className="wordmark-dot">.</span><span className="wordmark-sub">CUBAKA</span></a>
          <nav id="primary-navigation" className={`nav-links ${open ? "nav-open" : ""}`} aria-label="Navigation principale">
            {links.map((link, index) => <a key={link.href} href={`#${link.href}`} aria-current={active === link.href ? "location" : undefined} onClick={() => setOpen(false)}><span className="nav-number">0{index + 1}</span>{link.label}</a>)}
            <a className="button button-nav" href="#contact" onClick={() => setOpen(false)}>Et si on parlait ? <FiArrowUpRight /></a>
          </nav>
          <div className="nav-controls"><button className="theme-button" aria-label={mounted && resolvedTheme === "dark" ? "Activer le mode papier clair" : "Activer le mode chocolat sombre"} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>{mounted && resolvedTheme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}</button><button className="menu-button" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? <FiX size={23} /> : <FiMenu size={23} />}</button></div>
        </div>
        <div className="reading-progress" aria-hidden="true" />
      </header>
    </>
  );
}
