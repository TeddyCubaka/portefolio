"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowUpRight, FiX } from "react-icons/fi";
import { aboutDetails } from "../datas/about";
import { useJourney } from "./journey/JourneyProvider";

const treeNames = ["L’arbre des idées", "L’arbre du web", "L’arbre du mobile", "L’arbre des fondations", "L’arbre des connexions", "L’arbre de l’envol", "L’arbre des expériences"];
const teasers = [
  "Clarifier votre idée et choisir les bonnes technologies.",
  "Du premier écran aux données : un produit web complet.",
  "Des applications mobiles pensées pour vos usages réels.",
  "Poser des fondations solides pour faire grandir le projet.",
  "Relier les données, les services et les bonnes permissions.",
  "Mettre en ligne, sécuriser et accompagner dans la durée.",
  "Rendre chaque interaction claire, simple et agréable.",
];

export default function About() {
  const { chapter, step, goTo } = useJourney();
  const active = chapter === "about" ? Math.max(0, Math.min(6, step)) : 0;
  const detail = aboutDetails[active];
  const Icon = detail.icon;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLButtonElement | null>(null);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const modalDetail = aboutDetails[modalIndex ?? active];
  const ModalIcon = modalDetail.icon;

  const openDetails = (trigger: HTMLButtonElement) => {
    if (dialogRef.current?.open) return;
    returnFocusRef.current = trigger;
    setModalIndex(active);
    dialogRef.current?.showModal();
  };
  const closeDetails = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    if (modalIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [modalIndex]);

  return (
    <section id="about" className="journey-chapter journey-about" data-world="about" aria-labelledby="grove-title">
      <div className="journey-sticky">
        <div className="journey-scene-heading">
          <p className="journey-kicker"><span className="chapter-dot" />02 / LA FORÊT DES SAVOIR-FAIRE</p>
          <h2 id="grove-title">Les idées prennent racine.</h2>
        </div>

        <div className="journey-copy discovery-dock">
          <article className="journey-card discovery-card is-discovered" aria-labelledby="discovery-title" data-discovery-step={active}>
            <div className="discovery-top"><span className="discovery-icon"><Icon size={20} aria-hidden="true" /></span><span className="discovery-tree-label">{treeNames[active]}</span><span className="discovery-count">0{active + 1}<span> / 07</span></span></div>
            <h3 id="discovery-title">{detail.name}</h3>
            <p className="discovery-teaser">{teasers[active]}</p>
            <button type="button" className="discovery-open" aria-haspopup="dialog" aria-controls="grove-detail-dialog" onClick={(event) => openDetails(event.currentTarget)}>Découvrir ce savoir-faire <FiArrowUpRight aria-hidden="true" /></button>
          </article>
          <nav className="journey-stepper grove-stepper" aria-label="Explorer les sept savoir-faire">
            {aboutDetails.map((item, index) => <button type="button" key={item.id} aria-label={`Découvrir ${item.name}`} aria-current={index === active ? "step" : undefined} className={index === active ? "is-active" : index < active ? "is-visited" : ""} onClick={() => goTo("about", index)}><span>{index < active ? "✓" : String(index + 1).padStart(2, "0")}</span><span className="stepper-label">{item.mobileName}</span></button>)}
          </nav>
          <div className="journey-footnote"><span><FiArrowDown size={12} aria-hidden="true" /> Le scroll révèle la suite</span>{active === 6 && <button type="button" onClick={() => goTo("career", 0)}>Vers les collines <FiArrowUpRight size={13} aria-hidden="true" /></button>}</div>
        </div>
      </div>

      <dialog ref={dialogRef} id="grove-detail-dialog" className="journey-detail-dialog grove-dialog" aria-labelledby="grove-modal-title" style={{ pointerEvents: "auto" }} onClose={() => { setModalIndex(null); returnFocusRef.current?.focus({ preventScroll: true }); }} onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeDetails();
      }}>
        <div className="journey-dialog-top"><span>LE SAVOIR-FAIRE EN DÉTAIL</span><button type="button" className="journey-dialog-close" aria-label="Fermer les détails du savoir-faire" onClick={closeDetails} autoFocus><FiX aria-hidden="true" /></button></div>
        <div className="journey-dialog-body">
          <p className="journey-kicker"><ModalIcon size={21} aria-hidden="true" />{treeNames[modalIndex ?? active]} · 0{(modalIndex ?? active) + 1} / 07</p>
          <h3 id="grove-modal-title">{modalDetail.name}</h3>
          <p className="grove-modal-content">{modalDetail.content}</p>
          {modalDetail.subContent && <div className="grove-modal-tools"><h4>Ce qui donne vie au projet</h4><p>{modalDetail.subContent}</p></div>}
        </div>
        <div className="journey-dialog-bottom"><span>LE VOYAGE CONTINUE.</span><button type="button" onClick={closeDetails}>Reprendre la découverte <FiArrowUpRight aria-hidden="true" /></button></div>
      </dialog>
    </section>
  );
}
