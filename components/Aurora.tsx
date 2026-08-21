"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Ambientné aurora pozadie — 3 driftujúce svetelné škvrny nad obsahom
 * (mix-blend: screen = čisté pridané svetlo, text ostáva čitateľný).
 * Odtieň sa posúva so scrollom (hue-rotate scrub cez celú stránku).
 */
const BLOBS = [
  { size: "46vw", color: "rgba(91, 75, 255, 0.55)", left: "-10%", top: "-8%", dx: 14, dy: 11, dur: 22 },
  { size: "40vw", color: "rgba(0, 174, 185, 0.32)", left: "68%", top: "20%", dx: -12, dy: 15, dur: 27 },
  { size: "44vw", color: "rgba(123, 107, 255, 0.42)", left: "16%", top: "64%", dx: 11, dy: -13, dur: 19 },
];

export default function Aurora() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.querySelectorAll<HTMLElement>(".aurora-blob").forEach((b, i) => {
          const cfg = BLOBS[i];
          gsap.to(b, {
            xPercent: cfg.dx,
            yPercent: cfg.dy,
            duration: cfg.dur,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        });
      }
      gsap.fromTo(
        el,
        { filter: "hue-rotate(0deg)" },
        {
          filter: "hue-rotate(50deg)",
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60]"
      style={{ mixBlendMode: "screen" }}
    >
      {BLOBS.map((b, i) => (
        <div
          key={i}
          className="aurora-blob absolute rounded-full"
          style={{
            width: b.size,
            height: b.size,
            left: b.left,
            top: b.top,
            background: `radial-gradient(circle, ${b.color} 0%, transparent 62%)`,
            filter: "blur(80px)",
            opacity: 0.3,
          }}
        />
      ))}
    </div>
  );
}
