"use client";

import { useEffect, useRef, useState } from "react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FiArrowUpRight, FiCheck, FiCopy, FiMail, FiPhone } from "react-icons/fi";

export default function Footer() {
  const [copied, setCopied] = useState("");
  const [copyError, setCopyError] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyError(false);
      setCopied(value);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(""), 2500);
    } catch { setCopyError(true); }
  }
  return (
    <footer id="contact" className="contact">
      <div className="section-shell">
        <div className="contact-top reveal"><p className="eyebrow">04 / LE PROCHAIN CHAPITRE</p><span className="contact-note">Et si on l’écrivait ensemble ?</span></div>
        <div className="contact-main reveal"><h2>Votre idée.<br /><span>Notre prochaine<br className="contact-mobile-break" /> aventure.</span></h2><a className="contact-arrow" href="mailto:teddy@tcubaka.me" aria-label="Écrire à Teddy par email"><FiArrowUpRight /></a></div>
        <div className="contact-details reveal"><p>Un projet à construire, une question technique<br />ou simplement envie d’échanger ? Parlons-en.</p><div className="contact-addresses"><div><FiMail /><a href="mailto:teddy@tcubaka.me">teddy@tcubaka.me</a><button onClick={() => copy("teddy@tcubaka.me")} aria-label="Copier l’adresse email">{copied === "teddy@tcubaka.me" ? <FiCheck /> : <FiCopy />}</button></div><div><FiPhone /><a href="tel:+243995867384">+243 995 867 384</a><button onClick={() => copy("+243 995 867 384")} aria-label="Copier le numéro de téléphone">{copied === "+243 995 867 384" ? <FiCheck /> : <FiCopy />}</button></div><span className="copy-status" role="status">{copyError ? "Copie indisponible. Vous pouvez sélectionner le texte." : copied ? "C’est copié !" : ""}</span></div></div>
        <div className="footer-bottom"><a href="#header" className="wordmark" aria-label="Retour en haut">teddy<span className="wordmark-dot">.</span></a><span>© {new Date().getFullYear()} Teddy Cubaka Birhingingwa</span><div><a href="https://github.com/TeddyCubaka" target="_blank" rel="noopener noreferrer"><BsGithub /> GitHub <FiArrowUpRight /></a><a href="https://www.linkedin.com/in/teddy-birhingingwa-a3707a240/" target="_blank" rel="noopener noreferrer"><BsLinkedin /> LinkedIn <FiArrowUpRight /></a></div><span className="footer-signature">Du cœur dans chaque ligne<span aria-hidden="true"> ✳</span></span></div>
      </div>
    </footer>
  );
}
