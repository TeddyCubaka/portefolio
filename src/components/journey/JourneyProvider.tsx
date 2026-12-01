"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { worldWaypoints } from "./World";

export type JourneyChapter = "header" | "about" | "career" | "skills" | "contact";
const chapters: JourneyChapter[] = ["header", "about", "career", "skills", "contact"];
const steps: Record<JourneyChapter, number> = { header: 3, about: 7, career: 4, skills: 4, contact: 1 };

interface JourneyContextValue {
  chapter: JourneyChapter;
  step: number;
  robotName: string;
  setRobotName: (name: string) => void;
  goTo: (chapter: JourneyChapter, step?: number) => void;
  reducedMotion: boolean;
}

const JourneyContext = createContext<JourneyContextValue | null>(null);

export function JourneyProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<{ chapter: JourneyChapter; step: number }>({ chapter: "header", step: 0 });
  const [robotName, setName] = useState("Koda");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    try { const saved = localStorage.getItem("teddy-guide-name"); if (saved?.trim()) setName(saved.trim().slice(0, 18)); } catch { /* Storage is optional. */ }
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReducedMotion(media.matches);
    change();
    media.addEventListener("change", change);
    const root = document.documentElement;
    const sections = chapters.map((chapter) => document.getElementById(chapter));
    let frame = 0;
    let lastY = window.scrollY;
    let currentChapter: JourneyChapter = "header";
    let currentStep = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const height = window.innerHeight;
      let index = 0;
      for (let i = 1; i < sections.length; i++) {
        if (sections[i] && y >= sections[i]!.offsetTop - height * .34) index = i;
      }
      const chapter = chapters[index];
      const section = sections[index];
      if (!section) return;
      const distance = Math.max(1, section.offsetHeight - height);
      const progress = Math.max(0, Math.min(1, (y - section.offsetTop) / distance));
      const step = Math.min(steps[chapter] - 1, Math.floor(progress * steps[chapter]));
      const points = worldWaypoints[chapter];
      const pathPosition = chapter === "about" || chapter === "career"
        ? Math.min(points.length - 1, progress * steps[chapter])
        : progress * (points.length - 1);
      const segment = Math.min(points.length - 2, Math.floor(pathPosition));
      const fraction = pathPosition - segment;
      const from = points[Math.max(0, segment)];
      const to = points[Math.min(points.length - 1, segment + 1)];
      let x = from[0] + (to[0] - from[0]) * fraction;
      let groundY = from[1] + (to[1] - from[1]) * fraction;
      // The same guide crosses between landscapes instead of jumping to a new start.
      if (index > 0 && y < section.offsetTop) {
        const previous = worldWaypoints[chapters[index - 1]];
        const departure = previous[previous.length - 1];
        const arrival = Math.max(0, Math.min(1, (y - section.offsetTop + height * .34) / (height * .34)));
        x = departure[0] + (points[0][0] - departure[0]) * arrival;
        groundY = departure[1] + (points[0][1] - departure[1]) * arrival;
      }
      const worldHeight = document.querySelector<HTMLElement>(".world-stage")?.clientHeight || height * .7;
      const robotHeight = document.querySelector<HTMLElement>(".journey-robot")?.clientHeight || 132;
      const robotWidth = document.querySelector<HTMLElement>(".journey-robot")?.clientWidth || 100;
      const bubbleHeight = document.querySelector<HTMLElement>(".robot-bubble")?.clientHeight || 120;
      const bubbleDown = Math.max(0, robotHeight + bubbleHeight + 25 - worldHeight * groundY / 100);
      const mobile = window.innerWidth <= 760;
      const width = window.innerWidth;
      const dockWidth = Math.min(mobile ? 300 : 330, width - 40);
      const feetY = (mobile ? 72 : 82) + worldHeight * groundY / 100;
      const robotX = width * x / 100;
      const dockLeft = mobile
        ? Math.max(20, Math.min(width - dockWidth - 20, robotX - dockWidth / 2))
        : Math.max(28, Math.min(width - dockWidth - 28, x <= 53 ? robotX + robotWidth / 2 + 28 : robotX - robotWidth / 2 - dockWidth - 28));
      let dockTop = mobile ? 142 : Math.max(160, Math.min(height - 365, feetY - 275));
      let dockHeight = mobile ? Math.max(110, Math.min(290, feetY - robotHeight - dockTop - 20)) : Math.min(340, height - dockTop - 75);
      if (mobile && dockHeight < 180 && height - feetY - 110 > 145) {
        dockTop = feetY + 48;
        dockHeight = height - dockTop - 65;
      }
      const direction = Math.abs(y - lastY) > 1 ? (to[0] >= from[0] ? 1 : -1) * (y >= lastY ? 1 : -1) : undefined;
      lastY = y;
      root.dataset.chapter = chapter;
      root.dataset.scrolled = String(y > 400);
      root.style.setProperty("--chapter-progress", String(progress));
      root.style.setProperty("--journey-progress", String(y / Math.max(1, root.scrollHeight - height)));
      root.style.setProperty("--robot-x", `${x}%`);
      root.style.setProperty("--robot-y", `${groundY}%`);
      root.style.setProperty("--bubble-shift", `${Math.max(-78, Math.min(78, (50 - x) * 2.8))}px`);
      root.style.setProperty("--bubble-down", `${bubbleDown}px`);
      root.style.setProperty("--compact-bubble-left", x >= 50 ? "-126px" : `${robotWidth + 6}px`);
      root.style.setProperty("--greeting-left", `${x >= 50 ? (mobile ? -152 : -246) : robotWidth + (mobile ? 12 : 18)}px`);
      const robot = document.querySelector<HTMLElement>(".journey-robot");
      if (robot) robot.dataset.bubbleSide = String(window.innerWidth <= 760 && worldHeight * groundY / 100 - robotHeight < 140);
      root.style.setProperty("--walk-stride", `${media.matches ? 0 : Math.sin(y * .032) * 24}deg`);
      root.style.setProperty("--world-drift", `${media.matches ? 0 : progress * -24}px`);
      root.style.setProperty("--dock-left", `${dockLeft}px`);
      root.style.setProperty("--dock-top", `${dockTop}px`);
      root.style.setProperty("--dock-width", `${dockWidth}px`);
      root.style.setProperty("--dock-height", `${dockHeight}px`);
      if (direction) root.style.setProperty("--robot-direction", String(direction));
      if (chapter !== currentChapter || step !== currentStep) {
        currentChapter = chapter;
        currentStep = step;
        setLocation({ chapter, step });
        frame = requestAnimationFrame(update);
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = new ResizeObserver(schedule);
    sections.forEach((section) => { if (section) resize.observe(section); });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      media.removeEventListener("change", change);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      delete root.dataset.chapter;
    };
  }, []);

  const setRobotName = useCallback((name: string) => {
    const next = name.trim().slice(0, 18) || "Koda";
    setName(next);
    try { localStorage.setItem("teddy-guide-name", next); } catch { /* The name also works without persistence. */ }
  }, []);

  const goTo = useCallback((chapter: JourneyChapter, step?: number) => {
    const section = document.getElementById(chapter);
    if (!section) return;
    const distance = Math.max(0, section.offsetHeight - window.innerHeight);
    const progress = step === undefined ? 0 : (Math.max(0, Math.min(steps[chapter] - 1, step)) + .3) / steps[chapter];
    window.scrollTo({ top: section.offsetTop + progress * distance, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, []);

  const value = useMemo(() => ({ ...location, robotName, setRobotName, goTo, reducedMotion }), [location, robotName, setRobotName, goTo, reducedMotion]);
  return <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>;
}

export function useJourney() {
  const context = useContext(JourneyContext);
  if (!context) throw new Error("useJourney must be used inside JourneyProvider");
  return context;
}
