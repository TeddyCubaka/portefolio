"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FiArrowUpRight, FiCheck, FiCopy, FiMail, FiPhone, FiSend, FiX } from "react-icons/fi";
import { useJourney } from "./journey/JourneyProvider";
import "../styles/contact.css";

type ContactFields = { name: string; email: string; projectType: string; message: string };
type SubmissionState = { kind: "idle" | "ready" | "sending" | "success" | "error"; message: string };
const emptyFields: ContactFields = { name: "", email: "", projectType: "", message: "" };
const projectTypes = ["Développement web", "Application mobile", "Backend & APIs", "Conseil & architecture", "Design & expérience utilisateur", "Autre idée"];
const recipient = "teddy@tcubaka.me";

function makeMailto(fields: ContactFields) {
  const subject = `Portfolio — ${fields.projectType || "Une nouvelle aventure"}`;
  const body = `Bonjour Teddy,\n\n${fields.message}\n\n${fields.name}\n${fields.email}${fields.projectType ? `\nProjet : ${fields.projectType}` : ""}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Footer({ directDelivery = false }: { directDelivery?: boolean }) {
  const { robotName } = useJourney();
  const [fields, setFields] = useState<ContactFields>(emptyFields);
  const [submission, setSubmission] = useState<SubmissionState>({ kind: "idle", message: "" });
  const [draft, setDraft] = useState<ContactFields | null>(null);
  const [typing, setTyping] = useState(false);
  const [copied, setCopied] = useState("");
  const [copyError, setCopyError] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const nameInput = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const sending = submission.kind === "sending";
  const sent = submission.kind === "success";
  useEffect(() => () => clearTimeout(copyTimer.current), []);
  useEffect(() => {
    if (!dialogOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [dialogOpen]);

  function openTerminal() {
    if (!dialogRef.current || dialogRef.current.open) return;
    dialogRef.current.showModal();
    setDialogOpen(true);
    nameInput.current?.focus({ preventScroll: true });
  }

  function closeTerminal() { dialogRef.current?.close(); }

  function updateField(field: keyof ContactFields, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    if (submission.kind === "error" || submission.kind === "ready") {
      setSubmission({ kind: "idle", message: "" });
      setDraft(null);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || sent) return;
    const values = { name: fields.name.trim(), email: fields.email.trim(), projectType: fields.projectType, message: fields.message.trim() };
    if (values.name.length < 2 || values.message.length < 20) {
      setSubmission({ kind: "error", message: "Précisez votre nom (2 caractères minimum) et votre message (20 caractères minimum, hors espaces)." });
      setDraft(null);
      return;
    }
    setDraft(values);
    if (!directDelivery) {
      setSubmission({ kind: "ready", message: "Votre message est prêt. Ouvrez votre messagerie pour l’envoyer à Teddy." });
      return;
    }
    setSubmission({ kind: "sending", message: "Votre message est en cours de transmission…" });
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values), signal: AbortSignal.timeout(18000) });
      const result: { success?: boolean; code?: string; message?: string } = await response.json();
      if (response.ok && result.success === true) {
        setDraft(null);
        setSubmission({ kind: "success", message: "Votre message a bien été transmis. Merci ! Je reviens vers vous dès que possible." });
      } else {
        setSubmission({ kind: "error", message: result.code === "CONTACT_UNAVAILABLE" ? "Le relais d’envoi est indisponible. Votre message est prêt : ouvrez votre messagerie pour l’envoyer." : result.message || "L’envoi n’a pas pu être confirmé. Votre message est conservé ; vous pouvez l’envoyer depuis votre messagerie." });
        if (response.status === 400 || response.status === 413 || response.status === 415) setDraft(null);
      }
    } catch {
      setSubmission({ kind: "error", message: "L’envoi n’a pas pu être confirmé. Vérifiez votre connexion ou ouvrez votre messagerie : votre message est conservé." });
    }
  }

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyError(false);
      setCopied(value);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(""), 2500);
    } catch { setCopyError(true); setCopied(""); }
  }

  function resetForm() {
    setFields(emptyFields);
    setSubmission({ kind: "idle", message: "" });
    setDraft(null);
    requestAnimationFrame(() => nameInput.current?.focus());
  }

  return (
    <footer id="contact" className="journey-chapter journey-contact" data-world="contact" data-typing={typing ? "true" : "false"} aria-labelledby="contact-heading">
      <div className="journey-sticky">
        <div className="section-shell journey-layout">
          <div className="journey-copy discovery-dock contact-copy">
            <p className="journey-kicker">05 / LA PROCHAINE AVENTURE</p>
            <h2 id="contact-heading" className="journey-title contact-title">Écrivons la suite.</h2>
            <p className="journey-lead contact-intro">{robotName || "Votre copilote"} a trouvé le terminal. Une idée en tête ? À vous d’écrire la prochaine aventure.</p>
            <button ref={triggerRef} type="button" className="journey-button contact-launch" onClick={openTerminal} aria-haspopup="dialog">Ouvrir le terminal de contact <FiArrowUpRight aria-hidden="true" /></button>
            <div className="contact-direct" aria-label="Autres façons de me contacter">
              <div><FiMail aria-hidden="true" /><a href={`mailto:${recipient}`}>{recipient}</a><button type="button" onClick={() => copy(recipient)} aria-label="Copier l’adresse email">{copied === recipient ? <FiCheck /> : <FiCopy />}</button></div>
              <div><FiPhone aria-hidden="true" /><a href="tel:+243995867384">+243 995 867 384</a><button type="button" onClick={() => copy("+243 995 867 384")} aria-label="Copier le numéro de téléphone">{copied === "+243 995 867 384" ? <FiCheck /> : <FiCopy />}</button></div>
            </div>
            <span className="contact-copy-status" role="status">{copyError ? "Copie indisponible. Vous pouvez sélectionner le texte." : copied ? "C’est copié !" : ""}</span>
            <div className="contact-footer-bottom">
              <div className="contact-socials"><a href="https://github.com/TeddyCubaka" target="_blank" rel="noopener noreferrer"><BsGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" /></a><a href="https://www.linkedin.com/in/teddy-birhingingwa-a3707a240/" target="_blank" rel="noopener noreferrer"><BsLinkedin aria-hidden="true" /> LinkedIn <FiArrowUpRight aria-hidden="true" /></a><a href="#header" className="contact-back">Au départ ↑</a></div>
              <p>© {new Date().getFullYear()} Teddy Cubaka Birhingingwa. Tous droits réservés.</p>
              <span>Du cœur dans chaque ligne <span aria-hidden="true">✳</span></span>
            </div>
          </div>
        </div>
      </div>
      <dialog ref={dialogRef} className="journey-detail-dialog contact-dialog" aria-labelledby="contact-dialog-heading" onClose={() => { setDialogOpen(false); setTyping(false); triggerRef.current?.focus({ preventScroll: true }); }} onClick={(event) => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeTerminal(); } }}>
        <div className="contact-dialog-top"><span>TERMINAL / UN MESSAGE À TEDDY</span><button type="button" className="contact-dialog-close" onClick={closeTerminal} aria-label="Fermer le terminal de contact"><FiX aria-hidden="true" /></button></div>
        <div className="contact-dialog-body">
          <h3 id="contact-dialog-heading">Un message.<br /><span>Une nouvelle aventure.</span></h3>
          <p className="contact-dialog-intro">Un projet à construire, une question technique ou simplement envie d’échanger ? Parlons-en.</p>
          <form className="contact-form" onSubmit={submit} aria-busy={sending} onFocusCapture={() => setTyping(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setTyping(false); }}>
              <fieldset disabled={sending || sent}>
                <legend className="contact-sr-only">Votre message à Teddy Cubaka</legend>
                <div className="contact-fields-row">
                  <div className="contact-field">
                    <label htmlFor="contact-name">Votre nom <span aria-hidden="true">*</span></label>
                    <input ref={nameInput} id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={100} value={fields.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Comment vous appelez-vous ?" />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-email">Votre email <span aria-hidden="true">*</span></label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} pattern={"[^\\s@]+@[^\\s@]+\\.[^\\s@]+"} value={fields.email} onChange={(event) => updateField("email", event.target.value)} placeholder="vous@exemple.com" />
                  </div>
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-project">Votre projet <span className="contact-optional">facultatif</span></label>
                  <select id="contact-project" name="projectType" value={fields.projectType} onChange={(event) => updateField("projectType", event.target.value)}><option value="">Choisir un type de projet</option>{projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select>
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-message">Votre message <span aria-hidden="true">*</span></label>
                  <textarea id="contact-message" name="message" required minLength={20} maxLength={5000} rows={3} value={fields.message} onChange={(event) => updateField("message", event.target.value)} placeholder="Racontez-moi votre idée, même si elle n’est encore qu’une étincelle…" aria-describedby="contact-message-hint" />
                  <span id="contact-message-hint" className="contact-hint">20 caractères minimum · Les champs marqués * sont requis.</span>
                </div>
                {!directDelivery && <p className="contact-hint">Votre message s’ouvrira dans votre messagerie.</p>}
                {!sent && <button className="journey-button contact-submit" type="submit" disabled={sending}><span>{sending ? "Transmission en cours…" : directDelivery ? "Envoyer mon message" : "Préparer mon message"}</span>{sending ? <span className="contact-spinner" aria-hidden="true" /> : <FiSend aria-hidden="true" />}</button>}
              </fieldset>
              <div className={`contact-feedback contact-feedback-${submission.kind}`} role={submission.kind === "error" ? "alert" : "status"} aria-live={submission.kind === "error" ? "assertive" : "polite"} aria-atomic="true">{sent && <FiCheck aria-hidden="true" />}{submission.message && <p>{submission.message}</p>}</div>
              {(submission.kind === "ready" || submission.kind === "error") && draft && <div className="contact-fallback"><a className="journey-button contact-mailto" href={makeMailto(draft)}><FiMail aria-hidden="true" />Ouvrir dans ma messagerie<FiArrowUpRight aria-hidden="true" /></a><span>L’envoi final se fait dans votre messagerie.</span></div>}
              {sent && <button className="contact-reset" type="button" onClick={resetForm}>Écrire un autre message <FiArrowUpRight aria-hidden="true" /></button>}
          </form>
        </div>
      </dialog>
    </footer>
  );
}
