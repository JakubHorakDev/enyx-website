"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Výrez karty „Weight Progress" z obrazovky Weight & Data (v appke je nižšie,
 * pod kalendárom). Čiara sa kreslí so scrollom.
 */
const pts = [78, 71, 75, 62, 66, 54, 58, 46, 50, 38, 42, 32];
const W = 200;
const H = 84;
const stepX = W / (pts.length - 1);
const line = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${(i * stepX).toFixed(1)} ${p}`).join(" ");
const area = `${line} L ${W} ${H} L 0 ${H} Z`;

export default function WeightChartCard() {
  const root = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const path = lineRef.current;
      if (!path) return;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 90%", end: "top 40%", scrub: 0.5 },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="card p-4" style={{ width: 236 }}>
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-semibold text-white">Weight Progress</span>
        <div
          className="flex rounded-lg p-[2px]"
          style={{ background: "var(--bg)", border: "1px solid var(--border)" }}
        >
          {["1M", "3M", "1Y", "All"].map((r) => (
            <span
              key={r}
              className="rounded-[5px] px-[6px] py-[2px] text-[9px] font-semibold"
              style={{
                background: r === "3M" ? "var(--accent)" : "transparent",
                color: r === "3M" ? "#fff" : "var(--text-dim)",
              }}
            >
              {r}
            </span>
          ))}
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" style={{ display: "block" }}>
        <defs>
          <linearGradient id="wcg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#wcg)" />
        <path
          ref={lineRef}
          d={line}
          fill="none"
          stroke="var(--accent-2)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={W} cy={pts[pts.length - 1]} r="3.5" fill="#fff" />
      </svg>
    </div>
  );
}
