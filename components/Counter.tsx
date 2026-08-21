"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Odometer viazaný na scroll (scrub) — číslo roluje so scrollom oboma
 * smermi, presne ako 37% odometer na flowty.co.
 */
export default function Counter({
  to,
  suffix = "",
  className = "",
}: {
  to: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { v: 0 };
    const ctx = gsap.context(() => {
      gsap.fromTo(obj, { v: 0 }, {
        v: to,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          end: "top 40%",
          scrub: 0.6,
        },
        onUpdate: () => {
          el.textContent = Math.round(obj.v).toString() + suffix;
        },
      });
    }, el);
    return () => ctx.revert();
  }, [to, suffix]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}
