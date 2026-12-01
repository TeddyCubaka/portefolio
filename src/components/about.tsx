"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { aboutDetails } from "../datas/about";
import "../styles/story.css";

const scenes = [
  { word: "L’IDÉE", line: "Tout commence par la bonne question.", tag: "01 / COMPRENDRE", color: "#efb93c", title: "Et si on faisait\nles choses bien ?" },
  { word: "LE WEB", line: "Une idée. Une interface. Un vrai produit.", tag: "02 / CONSTRUIRE", color: "#df7047", title: "Du premier pixel\nà la dernière API." },
  { word: "LE MOBILE", line: "Votre projet tient dans la main.", tag: "03 / CONNECTER", color: "#a6b393", title: "Toujours utile.\nPartout avec vous." },
  { word: "LE PLAN", line: "Les bonnes fondations changent tout.", tag: "04 / STRUCTURER", color: "#efb93c", title: "Penser le système.\nPréparer la suite." },
  { word: "LE MOTEUR", line: "Sous le capot, chaque détail compte.", tag: "05 / ORCHESTRER", color: "#c3bad5", title: "Ça communique.\nÇa fonctionne." },
  { word: "L’ENVOL", line: "En ligne, et entre de bonnes mains.", tag: "06 / DÉPLOYER", color: "#a6b393", title: "Prêt à décoller.\nConçu pour durer." },
  { word: "LE DÉCLIC", line: "Une expérience qui coule de source.", tag: "07 / SIMPLIFIER", color: "#df7047", title: "Beau à regarder.\nSimple à utiliser." },
];

function WalkingCompanion() {
  return (
    <svg viewBox="0 0 100 126" fill="none" className="story-companion-svg" aria-hidden="true">
      <ellipse cx="50" cy="119" rx="25" ry="4" fill="currentColor" opacity=".14" />
      <g className="story-leg story-leg-back"><path d="M52 80 64 96 59 114" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /><path d="M58 114h15" stroke="currentColor" strokeWidth="9" strokeLinecap="round" /></g>
      <path d="m32 59-15 18 9 13" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M33 54h31l5 30H29l4-30Z" fill="#efb93c" stroke="#352116" strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 66h17m-17 7h10" stroke="#352116" strokeWidth="2.5" strokeLinecap="round" />
      <path d="m64 59 14 13 9-12" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <g className="story-leg story-leg-front"><path d="m43 84-9 16 9 14" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /><path d="M42 114h15" stroke="currentColor" strokeWidth="9" strokeLinecap="round" /></g>
      <path d="M49 15V7m-4 0h8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <rect x="22" y="17" width="55" height="37" rx="12" fill="#faf5e9" stroke="#352116" strokeWidth="3" />
      <rect x="30" y="25" width="39" height="19" rx="7" fill="#352116" />
      <path d="M40 32v5m19-5v5" stroke="#efb93c" strokeWidth="4" strokeLinecap="round" />
      <path d="M17 29v12m65-12v12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function SceneIllustration({ index }: { index: number }) {
  return (
    <svg className="story-scene-drawing" viewBox="0 0 420 260" fill="none" aria-hidden="true">
      <path d="M29 222h365" stroke="currentColor" strokeWidth="2" strokeDasharray="6 8" opacity=".5" />
      <path d="m44 66 14-7m-3 28 17-1m280-40-8 15m29-5-15 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      {index === 2 ? (
        <g transform="rotate(8 210 133)">
          <rect x="144" y="22" width="124" height="212" rx="18" fill="#faf5e9" stroke="currentColor" strokeWidth="3" />
          <path d="M181 35h49" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <rect x="157" y="56" width="98" height="82" rx="7" fill="#efb93c" stroke="currentColor" strokeWidth="2" />
          <path d="m185 104 17 14 28-34" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M160 158h66m-66 12h86m-86 12h55" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <rect x="158" y="197" width="96" height="19" rx="4" fill="#df7047" stroke="currentColor" strokeWidth="2" />
        </g>
      ) : index === 3 ? (
        <g stroke="currentColor" strokeWidth="3">
          <path d="M210 83v36m-114 0h228M96 119v40m114-40v40m114-40v40" />
          <rect x="158" y="29" width="104" height="54" rx="6" fill="#faf5e9" />
          <rect x="49" y="158" width="94" height="55" rx="6" fill="#df7047" />
          <rect x="163" y="158" width="94" height="55" rx="6" fill="#faf5e9" />
          <rect x="277" y="158" width="94" height="55" rx="6" fill="#a6b393" />
          <path d="M182 50h55m-55 12h36M69 177h53m-53 13h36m117-13h-24m115 0h-24" strokeLinecap="round" />
        </g>
      ) : index === 5 ? (
        <g stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
          <path d="M210 21c-39 28-56 67-47 115l47 25 47-25c9-48-8-87-47-115Z" fill="#faf5e9" />
          <path d="m163 107-29 42 30-7m93-35 29 42-30-7" fill="#df7047" />
          <circle cx="210" cy="86" r="22" fill="#efb93c" />
          <path d="m184 158 5 51 21-22 21 22 5-51" fill="#efb93c" />
          <path d="M171 235c-8-21-35-17-40-3-18-9-34 1-34 12h224c0-15-24-25-38-14-7-15-29-19-39 5" fill="#faf5e9" />
        </g>
      ) : index === 4 ? (
        <g stroke="currentColor" strokeWidth="3">
          <rect x="123" y="33" width="176" height="52" rx="6" fill="#faf5e9" />
          <rect x="123" y="99" width="176" height="52" rx="6" fill="#faf5e9" />
          <rect x="123" y="165" width="176" height="52" rx="6" fill="#efb93c" />
          <path d="M143 59h6m13 0h6m-25 66h6m13 0h6m-25 66h6m13 0h6m75-132h35m-35 66h35m-35 66h35M91 125H61v66h62m176-66h39V59h-39" strokeLinecap="round" />
          <circle cx="61" cy="125" r="6" fill="#df7047" /><circle cx="338" cy="125" r="6" fill="#a6b393" />
        </g>
      ) : (
        <g transform="rotate(-4 210 130)">
          <rect x="73" y="40" width="280" height="167" rx="8" fill="#faf5e9" stroke="currentColor" strokeWidth="3" />
          <path d="M74 68h278" stroke="currentColor" strokeWidth="2" />
          <circle cx="90" cy="54" r="3" fill="currentColor" /><circle cx="102" cy="54" r="3" fill="currentColor" /><circle cx="114" cy="54" r="3" fill="currentColor" />
          {index === 0 ? (
            <>
              <path d="M186 142c-17-23-4-51 24-51 30 0 44 28 27 51l-10 17h-30l-11-17Z" fill="#efb93c" stroke="currentColor" strokeWidth="3" />
              <path d="M199 168h26m-21 8h16m-9-99V66m-42 23-9-8m95 8 9-8m-103 48h-13m115 0h13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : index === 6 ? (
            <>
              <rect x="91" y="85" width="87" height="104" rx="4" fill="#efb93c" stroke="currentColor" strokeWidth="2" />
              <rect x="192" y="85" width="140" height="47" rx="4" fill="#a6b393" stroke="currentColor" strokeWidth="2" />
              <path d="M194 148h134m-134 13h102m-102 13h119" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="m276 117 7 53 13-17 19-5-39-31Z" fill="#df7047" stroke="currentColor" strokeWidth="2" />
            </>
          ) : (
            <>
              <path d="m157 112-28 22 28 22m109-44 28 22-28 22m-44-57-24 73" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="88" y="217" width="248" height="13" rx="3" fill="#efb93c" stroke="currentColor" strokeWidth="3" />
              <path d="M187 208v9m48-9v9" stroke="currentColor" strokeWidth="3" />
            </>
          )}
        </g>
      )}
      <path d="m327 184 9 5m-1-23 13-1M93 37l-5-13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [flowMode, setFlowMode] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 760px), (max-height: 690px)");
    const updateMode = () => setFlowMode(media.matches);
    updateMode();
    let frame = 0;
    let lastY = window.scrollY;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const distance = section.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, distance)));
      const next = Math.min(aboutDetails.length - 1, Math.floor(progress * aboutDetails.length));
      const direction = window.scrollY >= lastY ? 1 : -1;
      lastY = window.scrollY;
      section.style.setProperty("--story-progress", String(progress));
      section.style.setProperty("--story-position", `${3 + progress * 94}%`);
      section.style.setProperty("--story-stride", `${Math.sin(progress * 180) * 28}deg`);
      section.style.setProperty("--story-direction", String(direction));
      if (!media.matches) setActive(next);
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    media.addEventListener("change", updateMode);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      media.removeEventListener("change", updateMode);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const goToScene = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    if (flowMode) {
      document.getElementById(`story-scene-${index}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const distance = section.offsetHeight - window.innerHeight;
    const top = window.scrollY + section.getBoundingClientRect().top;
    window.scrollTo({ top: top + ((index + 0.35) / aboutDetails.length) * distance, behavior: "smooth" });
  };

  return (
    <section id="about" className="story-section" ref={sectionRef} aria-labelledby="story-title" style={{ "--story-color": scenes[active].color } as CSSProperties}>
      <div className="story-sticky">
        <div className="section-shell story-shell">
          <div className="story-heading-row">
            <div>
              <p className="eyebrow"><span className="story-chapter-number">01</span> LE SAVOIR-FAIRE</p>
              <h2 id="story-title" className="section-heading">Les idées prennent <span className="story-heading-highlight">vie.</span></h2>
            </div>
            <p className="story-scroll-note"><span aria-hidden="true">↕</span> Un peu de scroll.<br />Tout un champ de possibles.</p>
          </div>
          <div className="story-comic" aria-label="Mes domaines d’intervention">
            <div className="story-visual" aria-hidden="true">
              <span className="story-scene-label">{scenes[active].tag}</span>
              <div className="story-big-word">{scenes[active].word}</div>
              <div key={active} className="story-scene-enter"><SceneIllustration index={active} /></div>
              <span className="story-speech" key={`speech-${active}`}>{scenes[active].title}</span>
              <span className="story-visual-caption">{scenes[active].line}</span>
              <span className="story-corner-star">✳</span>
            </div>
            <div className="story-panels">
              {aboutDetails.map((detail, index) => {
                const Icon = detail.icon;
                return (
                  <article id={`story-scene-${index}`} key={detail.id} className={`story-panel${active === index ? " story-panel-active" : ""}`} aria-hidden={!flowMode && active !== index} style={{ "--scene-color": scenes[index].color } as CSSProperties}>
                    <div className="story-panel-top"><span className="story-icon"><Icon size={23} /></span><span className="story-page-number">0{index + 1} <span>/ 07</span></span></div>
                    <h3>{detail.name}</h3>
                    <p className="story-panel-copy">{detail.content}</p>
                    {detail.subContent && <div className="story-tools"><span>DANS MA BOÎTE À OUTILS</span><p>{detail.subContent}</p></div>}
                  </article>
                );
              })}
            </div>
          </div>
          <div className="story-journey">
            <div className="story-road" aria-hidden="true"><div className="story-road-fill" /><div className="story-companion"><WalkingCompanion /></div></div>
            <nav className="story-steps" aria-label="Explorer mes savoir-faire">
              {aboutDetails.map((detail, index) => <button type="button" key={detail.id} className={`story-step${index === active ? " story-step-active" : ""}${index < active ? " story-step-done" : ""}`} aria-current={index === active ? "step" : undefined} onClick={() => goToScene(index)}><span className="story-step-dot">{index < active ? "✓" : `0${index + 1}`}</span><span>{detail.mobileName === "Arch" ? "Architecture" : detail.mobileName === "API" ? "Backend" : detail.mobileName}</span></button>)}
            </nav>
            <p className="story-journey-note"><span>Une même vision, du début à la fin.</span><span>Le scroll raconte la suite <span aria-hidden="true">↓</span></span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
