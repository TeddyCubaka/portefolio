"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiBookOpen, FiCornerDownRight, FiX } from "react-icons/fi";
import careerArray from "../datas/career";
import jobsData from "../datas/jobs.json";
import { useJourney } from "./journey/JourneyProvider";
import "../styles/chapters.css";

export type { DescriptiveButton } from "../datas/career";

const jobs = [...jobsData].reverse();
const companyNames = ["Brainsoft", "Domesticare", "Trans-academia", "Sycamore"];
type DialogView = { kind: "job"; index: number } | { kind: "origins" } | null;

function readablePeriod(period: string) {
  return period.replace(/\./g, " ").replace(" - ", " — ");
}

export default function Career() {
  const { chapter, step, goTo } = useJourney();
  const activeIndex = chapter === "career" ? Math.max(0, Math.min(3, step)) : 0;
  const job = jobs[activeIndex];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const exploreRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [dialogView, setDialogView] = useState<DialogView>(null);
  const [originTab, setOriginTab] = useState(0);

  const openDialog = useCallback((view: Exclude<DialogView, null>, trigger?: HTMLElement | null) => {
    if (dialogRef.current?.open) return;
    returnFocusRef.current = trigger ?? (document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : exploreRef.current);
    setDialogView(view);
    dialogRef.current?.showModal();
  }, []);

  const closeDialog = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    if (!dialogView) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [dialogView]);

  useEffect(() => {
    if (chapter !== "career") return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey || event.key.toLowerCase() !== "y") return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) return;
      if (dialogRef.current?.open) return;
      event.preventDefault();
      openDialog({ kind: "job", index: activeIndex });
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [chapter, activeIndex, openDialog]);

  const modalJob = dialogView?.kind === "job" ? jobs[dialogView.index] : null;
  const origin = careerArray[originTab];
  const OriginIcon = origin.icon;

  return (
    <section id="career" className="journey-chapter journey-career" data-world="career" aria-labelledby="career-title">
      <div className="journey-sticky">
        <div className="section-shell journey-scene-heading">
          <p className="journey-kicker"><span>03</span> / LES ÉTAPES DU VOYAGE</p>
          <h2 id="career-title">Chaque étape m’a construit.</h2>
        </div>
        <div className="section-shell journey-layout">
          <div className="journey-copy discovery-dock career-copy">
            <article
              className="journey-card career-stop"
              onClick={(event) => openDialog({ kind: "job", index: activeIndex }, event.currentTarget.querySelector("button"))}
              aria-labelledby="career-stop-name"
            >
              <div className="career-stop-topline"><span>HALTE {String(activeIndex + 1).padStart(2, "0")} / 04</span><span className="career-stop-stamp" aria-hidden="true"><FiCornerDownRight /></span></div>
              <div className="career-stop-content" key={job.id}>
                <p className="career-stop-period">{readablePeriod(job.period)}</p>
                <h3 id="career-stop-name">{companyNames[activeIndex]}</h3>
                <p className="career-stop-role">{job.type}</p>
              </div>
              <div className="career-stop-action">
                <button ref={exploreRef} type="button" onClick={(event) => { event.stopPropagation(); openDialog({ kind: "job", index: activeIndex }, event.currentTarget); }}>Explorer cette étape <FiArrowUpRight aria-hidden="true" /></button>
                <span className="career-key-hint">ou <kbd>Y</kbd></span>
              </div>
            </article>

            <div className="journey-stepper career-stepper" role="group" aria-label="Étapes du parcours professionnel">
              {companyNames.map((company, index) => <button type="button" key={company} className={activeIndex === index ? "is-active" : ""} aria-pressed={activeIndex === index} onClick={() => goTo("career", index)}><span>{String(index + 1).padStart(2, "0")}</span><span>{company}</span></button>)}
            </div>
            <button className="career-origins-link" type="button" onClick={(event) => openDialog({ kind: "origins" }, event.currentTarget)}><FiBookOpen aria-hidden="true" /> Aux origines du parcours <FiArrowUpRight aria-hidden="true" /></button>
          </div>
        </div>
      </div>

      <dialog ref={dialogRef} className="journey-detail-dialog career-dialog" aria-labelledby="career-modal-title" onClose={() => { setDialogView(null); returnFocusRef.current?.focus({ preventScroll: true }); }} onClick={(event) => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeDialog(); } }}>
        <div className="career-dialog-top"><span>{modalJob ? "DANS LES COULISSES" : "LÀ OÙ TOUT COMMENCE"}</span><button type="button" className="career-dialog-close" aria-label="Fermer les détails du parcours" onClick={closeDialog} autoFocus><FiX aria-hidden="true" /></button></div>
        <div className="career-dialog-body">
          {modalJob ? <>
            <p className="career-modal-kicker">{readablePeriod(modalJob.period)}</p>
            <h3 id="career-modal-title">{modalJob.compagny}</h3>
            <p className="career-modal-role">{modalJob.type}</p>
            <div className="career-modal-roles">{modalJob.roles.map((role) => <span className="journey-chip" key={role}>{role}</span>)}</div>
            <div className="career-modal-section"><h4>Les réalisations</h4><ul>{modalJob.achievements.map((achievement) => <li key={achievement}><FiArrowUpRight aria-hidden="true" />{achievement}</li>)}</ul></div>
            <div className="career-modal-section"><h4>Au quotidien</h4><ul>{modalJob.tasks.map((task) => <li key={task}>{task}</li>)}</ul></div>
            <div className="career-modal-section"><h4>La boîte à outils</h4><div className="career-modal-stack">{modalJob.technologie.map((technology) => <span className="journey-chip" key={technology}>{technology}</span>)}</div></div>
          </> : <>
            <h3 id="career-modal-title">La curiosité<br />comme point de départ.</h3>
            <div className="career-origin-tabs" role="group" aria-label="Explorer les origines du parcours">{careerArray.map((item, index) => <button type="button" key={item.id} aria-pressed={originTab === index} aria-controls="career-origin-content" className={originTab === index ? "is-active" : ""} onClick={() => setOriginTab(index)}>{item.mobileName}</button>)}</div>
            <div id="career-origin-content" className="career-origin-panel" key={origin.id}><OriginIcon aria-hidden="true" /><h4>{origin.name}</h4><p>{origin.content}</p>{origin.subContent && <p className="career-origin-notes">{origin.subContent}</p>}</div>
          </>}
        </div>
        <div className="career-dialog-bottom"><span>LE VOYAGE CONTINUE.</span><button type="button" onClick={closeDialog}>Reprendre la route <FiArrowUpRight aria-hidden="true" /></button></div>
      </dialog>
    </section>
  );
}
