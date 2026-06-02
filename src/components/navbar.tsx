import React, { useCallback, useEffect, useState } from "react";
import { BsTelephone, BsCheckCircleFill, BsSun, BsMoon } from "react-icons/bs";
import { FiCopy } from "react-icons/fi";
import { useTheme } from "next-themes";

interface CopyType {
  mail: boolean;
  phone: boolean;
}

export default function Navbar() {
  const [showContacts, setShowContacts] = useState(false);
  const [copy, setCopy] = useState<CopyType>({
    mail: false,
    phone: false,
  });
  const [scrollingIsHeigh, setScrollingIsHeigh] = useState<boolean>(false);
  const [scrollHeight, setY] = useState(0);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const handleNavigation = useCallback(
    (e: any) => {
      const window = e.currentTarget;
      if (scrollHeight > (1 / 2) * window.screen.height)
        setScrollingIsHeigh(true);
      else setScrollingIsHeigh(false);

      setY(window.scrollY);
    },
    [scrollHeight],
  );

  useEffect(() => {
    setY(window.scrollY);
    window.addEventListener("scroll", handleNavigation);

    return () => {
      window.removeEventListener("scroll", handleNavigation);
    };
  }, [handleNavigation]);

  return (
    <header
      className={
        "bg-background/80 backdrop-blur-md w-full text-foreground sticky top-0 z-20 px-5 items-center max-md:px-3 my-0 transition-all duration-300 border-b " +
        (scrollHeight > 100
          ? " border-border shadow-lg shadow-primary/5"
          : " border-transparent")
      }
      id="navbar"
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto max-md:h-[70px]  h-[10vh] ">
        <h1 className="font-bold text-2xl md:text-3xl text-foreground tracking-tight">
          {scrollHeight > 100 ? (
            <span className="shower_animation">Teddy Cubaka</span>
          ) : (
            ""
          )}
        </h1>
        <div className="flex items-center gap-4">
          {mounted && (
            <button
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              className="p-2.5 rounded-full bg-card text-foreground hover:bg-border transition-colors"
              aria-label="Toggle Theme"
            >
              {resolvedTheme === "dark" ? (
                <BsSun size="20" />
              ) : (
                <BsMoon size="20" />
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
