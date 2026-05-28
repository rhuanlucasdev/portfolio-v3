"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Variants, useReducedMotion } from "framer-motion";

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [glass, setGlass] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [inAbout, setInAbout] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);
  const hiddenSinceRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentY = window.scrollY;

        // if user is at the very top, disable glass effect
        if (currentY <= 10) {
          if (glass) setGlass(false);
        }
        const delta = currentY - lastY.current;

        // threshold to avoid tiny movements
        if (Math.abs(delta) < 8) {
          ticking.current = false;
          return;
        }

        if (delta > 0 && currentY > 60) {
          // scrolling down
          if (visible) {
            setVisible(false);
            hiddenSinceRef.current = Date.now();
            // when hiding the navbar, remove glass immediately
            setGlass(false);
          }
        } else if (delta < 0) {
          // scrolling up
          if (!visible) {
            setVisible(true);
            // apply glass effect only if it was hidden before
            if (hiddenSinceRef.current !== null) {
              setGlass(true);
            }
            hiddenSinceRef.current = null;
          }
        }

        lastY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [visible, glass]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");

    const update = () => setIsMobile(media.matches);

    update();
    media.addEventListener("change", update);
    window.addEventListener("resize", update);

    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // detect when the navbar is over the #about section so we can switch colors on mobile only
  useEffect(() => {
    const el = document.getElementById("about");
    if (!el) return;

    const navbarAnchorY = 20 + 32; // top offset (20) + half navbar height (h-16 -> 64/2 = 32)
    let tickingLocal = false;

    const check = () => {
      if (tickingLocal) return;
      tickingLocal = true;
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const isOver =
          rect.top <= navbarAnchorY && rect.bottom >= navbarAnchorY;
        setInAbout(isOver);
        tickingLocal = false;
      });
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check as EventListener);
      window.removeEventListener("resize", check as EventListener);
    };
  }, []);

  const useAboutTheme = isMobile && inAbout;

  const navVariants: Variants = {
    hidden: {
      y: -72,
      opacity: 0,
      transition: { duration: 0.32, ease: "easeOut" },
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.44, ease: "easeOut" },
    },
  };

  return (
    <motion.nav
      className="fixed left-0 w-full h-16 z-50"
      style={{ top: 20 }}
      variants={shouldReduceMotion ? undefined : navVariants}
      initial={shouldReduceMotion ? false : "visible"}
      animate={shouldReduceMotion ? undefined : visible ? "visible" : "hidden"}
    >
      <motion.div
        className={`mx-auto max-w-7xl w-full px-6 py-3 lg:px-8 flex items-center justify-between`}
        transition={{ duration: 0.3 }}
        animate={
          shouldReduceMotion
            ? {}
            : {
                backgroundColor: glass
                  ? "rgba(255,255,255,0.06)"
                  : "transparent",
                backdropFilter: glass ? "blur(8px)" : "none",
                borderBottomColor: glass
                  ? "rgba(255,255,255,0.08)"
                  : "transparent",
              }
        }
      >
        <div
          className={`${useAboutTheme ? "text-gray-900" : "text-white"} text-3xl font-heading italic`}
        >
          <a href="#home">RL.</a>
        </div>
        <button
          className={`md:hidden ${useAboutTheme ? "text-gray-800" : "text-gray-200"} p-2 rounded focus:outline-none`}
          aria-label="Open menu"
          onClick={() => setMobileOpen((s) => !s)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 6H20M4 12H20M4 18H20"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <ul className="hidden md:flex gap-20 font-body ">
          <li className="text-gray-400 hover:text-gray-200 transition-colors duration-300 cursor-pointer flex gap-2">
            <a
              href="#home"
              className={`flex gap-2 ${useAboutTheme ? "text-gray-700 hover:text-gray-900" : "text-gray-400 hover:text-gray-200"}`}
            >
              <span
                className={`${useAboutTheme ? "text-gray-500" : "text-gray-500"}`}
              >
                01.
              </span>
              Home
            </a>
          </li>
          <li className="text-gray-400 hover:text-gray-200 transition-colors duration-300 cursor-pointer flex gap-2">
            <a href="#about" className="flex gap-2">
              <span className="text-gray-500">02.</span>
              About
            </a>
          </li>
          <li className="text-gray-400 hover:text-gray-200 transition-colors duration-300 cursor-pointer flex gap-2">
            <a href="#projects" className="flex gap-2">
              <span className="text-gray-500">03.</span>
              Projects
            </a>
          </li>
          <li className="text-gray-400 hover:text-gray-200 transition-colors duration-300 cursor-pointer flex gap-2">
            <a href="#work" className="flex gap-2">
              <span className="text-gray-500">04.</span>
              Work
            </a>
          </li>
          <li className="text-gray-400 hover:text-gray-200 transition-colors duration-300 cursor-pointer flex gap-2">
            <a href="#contact" className="flex gap-2">
              <span className="text-gray-500">05.</span>
              Contact
            </a>
          </li>
        </ul>
      </motion.div>

      {/* Mobile menu panel */}
      <motion.div
        className="md:hidden absolute left-0 right-0 top-full z-40"
        initial={{ opacity: 0, y: -8, display: "none" }}
        animate={
          mobileOpen
            ? { opacity: 1, y: 0, display: "block" }
            : { opacity: 0, y: -8, transitionEnd: { display: "none" } }
        }
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <div
          className={`${useAboutTheme ? "w-full bg-white/95 text-gray-900" : "w-full bg-white/4 text-gray-200"} backdrop-blur-sm border-t border-white/5 px-6 py-4`}
        >
          <ul className="flex flex-col gap-4">
            {[
              ["01.", "Home", "#home"],
              ["02.", "About", "#about"],
              ["03.", "Projects", "#projects"],
              ["04.", "Work", "#work"],
              ["05.", "Contact", "#contact"],
            ].map((item) => (
              <li
                key={item[1] as string}
                className={`${useAboutTheme ? "text-gray-800" : "text-gray-200"}`}
              >
                <a
                  href={item[2] as string}
                  onClick={() => setMobileOpen(false)}
                  className="flex gap-3 items-center py-2"
                >
                  <span
                    className={`${useAboutTheme ? "text-gray-500" : "text-gray-400"}`}
                  >
                    {item[0]}
                  </span>
                  <span>{item[1]}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.nav>
  );
}
