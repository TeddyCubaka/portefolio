"use client";

import Image from "next/image";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FiArrowDown, FiArrowDownRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import portrait from "./images/teddy.jpeg";

function Spark({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M50 3 59 35 84 15 68 43 98 50 68 59 84 85 58 69 50 98 41 68 15 85 33 58 3 50 34 41 16 15 42 34Z" fill="currentColor" stroke="var(--ink)" strokeWidth="2" /></svg>;
}

export default function Main() {
  return (
    <>
      <section className="hero" id="header" aria-labelledby="hero-title">
        <div className="section-shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="tiny-star">✳</span> TEDDY CUBAKA · INGÉNIEUR WEB FULLSTACK</p>
            <h1 className="hero-title" id="hero-title">Du code.<br />Du sens.<br /><span>Du caractère<svg viewBox="0 0 630 23" preserveAspectRatio="none" aria-hidden="true"><path d="M5 15C150 0 372 0 622 9M34 21C223 8 410 9 584 17" /></svg></span><span className="hero-period">.</span></h1>
            <p className="hero-description">Moi, c’est <strong>Teddy.</strong> Je transforme vos idées en applications web et mobiles, de la première esquisse à la mise en ligne. Avec de la méthode, de la curiosité et une vraie attention aux détails.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#about">Entrer dans mon univers <FiArrowDownRight size={21} /></a>
              <a className="text-link" href="#contact">Parlons de votre projet <FiArrowUpRight /></a>
            </div>
            <div className="hero-bottom">
              <span className="hero-location"><FiMapPin /> Kinshasa, RD Congo</span>
              <span className="hero-socials"><a href="https://github.com/TeddyCubaka" target="_blank" rel="noopener noreferrer" aria-label="Mon profil GitHub"><BsGithub /></a><a href="https://www.linkedin.com/in/teddy-birhingingwa-a3707a240/" target="_blank" rel="noopener noreferrer" aria-label="Mon profil LinkedIn"><BsLinkedin /></a></span>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-art-orbit" aria-hidden="true" />
            <Spark className="hero-spark" />
            <div className="portrait-comic">
              <div className="portrait-topline"><span>LE VISAGE DERRIÈRE LE CODE</span><span>N° 001</span></div>
              <div className="portrait-image"><Image src={portrait} alt="Portrait de Teddy Cubaka Birhingingwa" fill priority sizes="(max-width: 700px) 85vw, (max-width: 1050px) 42vw, 440px" /><div className="portrait-grain" aria-hidden="true" /></div>
              <div className="portrait-caption"><span>TEDDY CUBAKA</span><span>Développeur. Créateur. Curieux.</span></div>
            </div>
            <div className="hero-speech">Une idée en tête ?<br /><strong>On lui donne vie.</strong><svg viewBox="0 0 40 29" aria-hidden="true"><path d="m3 2 7 23L35 2" /></svg></div>
            <div className="hero-stamp"><span>IMAGINÉ À</span><strong>KINSHASA</strong><span>CODÉ AVEC PASSION</span></div>
            <span className="hero-handnote">Oui, c’est bien moi !<svg viewBox="0 0 100 70" aria-hidden="true"><path d="M93 4C80 53 31 64 9 45m0 0 4 20M9 45l22-2" /></svg></span>
            <div className="hero-frame-corner" aria-hidden="true">&lt;/&gt;</div>
          </div>
        </div>
        <div className="section-shell hero-scroll"><a href="#about"><span className="scroll-mouse"><span /></span> FAITES DÉFILER, L’HISTOIRE COMMENCE <FiArrowDown /></a><span>PORTFOLIO PERSONNEL — VOL. 01</span></div>
      </section>
      <div className="skill-ribbon" aria-label="Stratégie, web, mobile, architecture, design et DevOps">
        <div className="skill-ribbon-track" aria-hidden="true">{[0, 1].map((copy) => <div className="skill-ribbon-group" key={copy}>{["DES IDÉES", "DU WEB", "DU MOBILE", "DU DESIGN", "DE L’IMPACT"].map((word) => <span key={word}>{word}<b>✳</b></span>)}</div>)}</div>
      </div>
    </>
  );
}
