"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Univerzálny scroll efekt:
 *  - `y`       parallax posun (scrub, viazaný priamo na scroll)
 *  - `fade`    fade + jemný nábeh zdola pri vstupe do viewportu
 */
export default function Parallax({
  children,
  className = "",
  y = 0,
  fade = false,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  fade?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      if (y !== 0) {
        gsap.fromTo(
          el,
          { yPercent: 0 },
          {
            yPercent: y,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
      if (fade) {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 40 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            delay,
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      }
    }, el);
    return () => ctx.revert();
  }, [y, fade, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
