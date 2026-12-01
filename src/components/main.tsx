"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FiArrowDownRight, FiCheck, FiEdit3, FiMapPin, FiX } from "react-icons/fi";
import portrait from "./images/teddy.jpeg";
import { useJourney } from "./journey/JourneyProvider";

export default function Main() {
  const { robotName, setRobotName, goTo } = useJourney();
  const [draft, setDraft] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const rename = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setRobotName(draft); dialog.current?.close(); };
  return <section id="header" className="journey-chapter journey-header" data-world="header" aria-labelledby="entry-title">
    <div className="journey-sticky">
      <div className="journey-scene-heading"><p className="journey-kicker"><span className="chapter-dot" />01 / L’ENTRÉE DU PARC</p><h1 id="entry-title">Bienvenue dans mon univers.</h1></div>
      <div className="journey-copy discovery-dock entry-copy">
        <article className="journey-card entry-welcome">
          <div className="entry-profile"><div className="entry-photo"><Image src={portrait} alt="Teddy Cubaka Birhingingwa" fill priority sizes="80px" /></div><div><span className="entry-profile-label">LE CRÉATEUR DE CET UNIVERS</span><h2>Teddy Cubaka</h2><p>Birhingingwa · Ingénieur Web Fullstack</p><span className="entry-location"><FiMapPin size={12} /> Kinshasa, RD Congo</span></div></div>
          <p className="entry-introduction">Des racines, du code, des possibles. Je transforme vos idées en applications web et mobiles, de la première esquisse à la mise en ligne.</p>
          <button className="button button-primary entry-start" onClick={() => goTo("about", 0)}>Commençons l’exploration <FiArrowDownRight size={16} /></button>
          <div className="entry-compact-bottom"><button ref={trigger} className="guide-rename-trigger" type="button" onClick={() => { setDraft(robotName); dialog.current?.showModal(); }}><FiEdit3 size={12} /> Renommer {robotName}</button><a href="https://github.com/TeddyCubaka" target="_blank" rel="noopener noreferrer" aria-label="Mon profil GitHub"><BsGithub /></a><a href="https://www.linkedin.com/in/teddy-birhingingwa-a3707a240/" target="_blank" rel="noopener noreferrer" aria-label="Mon profil LinkedIn"><BsLinkedin /></a></div>
        </article>
      </div>
    </div>
    <dialog ref={dialog} className="journey-detail-dialog entry-name-dialog" aria-labelledby="guide-name-title" onClose={() => trigger.current?.focus({ preventScroll: true })}>
      <div className="journey-dialog-top"><span>VOTRE COMPAGNON DE VOYAGE</span><button className="journey-dialog-close" aria-label="Fermer" onClick={() => dialog.current?.close()}><FiX /></button></div>
      <div className="journey-dialog-body"><h3 id="guide-name-title">Un petit nom pour une grande aventure.</h3><form className="guide-name-form" onSubmit={rename}><label htmlFor="guide-name">Comment voulez-vous m’appeler ?</label><input autoFocus id="guide-name" name="guideName" maxLength={18} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Koda" autoComplete="off" /><button className="button button-primary" type="submit">C’est parti <FiCheck /></button></form></div>
    </dialog>
  </section>;
}
