"use client";

import { useLayoutEffect, useRef, type ElementType } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Nadpis rozsekaný na riadky + slová. Slová nabiehajú zdola z masky
 * (overflow hidden) so scroll-triggerom — presne ako split-text na flowty.co.
 * `highlight` = slová, ktoré dostanú akcentový gradient.
 */
export default function SplitLines({
  lines,
  as: Tag = "h2",
  className = "",
  highlight = [],
  stagger = 0.08,
  start = "top 85%",
}: {
  lines: string[];
  as?: ElementType;
  className?: string;
  highlight?: string[];
  stagger?: number;
  start?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>(".word");
      gsap.set(words, { yPercent: 120 });
      gsap.to(words, {
        yPercent: 0,
        duration: 1,
        ease: "expo.out",
        stagger,
        scrollTrigger: { trigger: el, start },
      });
    }, el);
    return () => ctx.revert();
  }, [stagger, start]);

  const hi = new Set(highlight.map((w) => w.toLowerCase().replace(/[.,]/g, "")));

  return (
    <Tag className={className}>
      <span ref={ref} style={{ display: "block" }}>
        {lines.map((line, i) => (
          <span className="line-mask" key={i}>
            {line.split(" ").map((word, j) => {
              const isHi = hi.has(word.toLowerCase().replace(/[.,]/g, ""));
              return (
                <span className="word" key={j}>
                  <span className={isHi ? "text-gradient" : undefined}>
                    {word}
                  </span>
                  {" "}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </Tag>
  );
}
