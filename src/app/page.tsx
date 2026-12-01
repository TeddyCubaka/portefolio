"use client";

import { useEffect } from "react";
import Navbar from "../components/navbar";
import Main from "../components/main";
import About from "../components/about";
import Career from "../components/career";
import Skills from "../components/skills";
import Footer from "../components/footer";
import { FiArrowUp } from "react-icons/fi";

export default function Home() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      const distance = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--page-progress", String(distance > 0 ? window.scrollY / distance : 0));
      root.style.setProperty("--hero-scroll", String(Math.min(window.scrollY / window.innerHeight, 1.5)));
      root.dataset.scrolled = String(window.scrollY > 500);
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("is-visible", entry.isIntersecting));
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const resizeObserver = new ResizeObserver(onScroll);
    resizeObserver.observe(document.body);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Aller au contenu</a>
      <Navbar />
      <main id="main-content">
        <Main />
        <About />
        <Career />
        <Skills />
      </main>
      <Footer />
      <a className="back-to-top" href="#header" aria-label="Revenir en haut"><FiArrowUp /></a>
    </>
  );
}
