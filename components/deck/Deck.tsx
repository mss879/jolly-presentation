"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "motion/react";
import { SLIDES } from "./slides";

export default function Deck() {
  const ref = useRef<HTMLDivElement>(null);
  const [showHint, setShowHint] = useState(true);
  const { scrollYProgress } = useScroll({ container: ref });

  // fit the 1280×720 stage to the viewport
  useEffect(() => {
    const fit = () => {
      const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
      document.documentElement.style.setProperty("--scale", String(s));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // keyboard navigation
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      const h = window.innerHeight;
      const idx = Math.round(el.scrollTop / h);
      if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        el.scrollTo({ top: Math.min(SLIDES.length - 1, idx + 1) * h, behavior: "smooth" });
        setShowHint(false);
      } else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        el.scrollTo({ top: Math.max(0, idx - 1) * h, behavior: "smooth" });
        setShowHint(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 4500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-violet"
      />

      <div ref={ref} className="deck-scroll h-screen w-screen snap-y snap-mandatory overflow-y-scroll overflow-x-hidden">
        {SLIDES.map((Slide, i) => (
          <Slide key={i} index={i} total={SLIDES.length} />
        ))}
      </div>

      <div
        className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-line bg-cream/90 px-4 py-[7px] text-[13px] tracking-[0.03em] text-ink2 backdrop-blur transition-opacity duration-500 ${showHint ? "opacity-100" : "opacity-0"}`}
      >
        ↑ ↓ or scroll to navigate
      </div>
    </>
  );
}
