"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const words = ["powerlifters.", "bodybuilders.", "beginners.", "athletes.", "you."];

/**
 * Vertikálny word-roll — echo flowty "Developers / Designers / Traders…".
 * Beží v čase (loop), nie na scroll — sekcia tak žije aj keď človek zastane.
 */
export default function RotatingWordsSection() {
  const col = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = col.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      // stĺpec má words.length + 1 detí (prvé slovo zdvojené na konci),
      // krok = výška jedného riadku; repeat skočí na identický frame
      const rows = words.length + 1;
      const tl = gsap.timeline({ repeat: -1 });
      words.forEach((_, i) => {
        tl.to(el, {
          yPercent: (-100 / rows) * (i + 1),
          duration: 0.65,
          ease: "expo.inOut",
          delay: 1.4,
        });
      });
      // posledný krok = "you." → skok späť na začiatok robí repeat;
      // aby loop nadväzoval, prvé slovo je zdvojené na konci
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden py-24 md:py-36"
      style={{
        background: "linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <h2 className="h-section">
          <span className="block" style={{ color: "var(--text-muted)" }}>
            Built for
          </span>
          <span className="block h-[1.15em] overflow-hidden">
            <span ref={col} className="block will-change-transform">
              {[...words, words[0]].map((w, i) => (
                <span key={i} className="text-gradient block leading-[1.15]">
                  {w}
                </span>
              ))}
            </span>
          </span>
        </h2>
        <p className="lead mt-6 max-w-[440px]">
          Whatever you train for — strength, size, or just showing up — ENYX
          keeps the logging out of your way.
        </p>
      </div>
    </section>
  );
}
