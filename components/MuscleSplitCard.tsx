"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Výrez karty „Muscle Split" z Weight & Data — v appke sedí pod kalendárom.
 * Bary sa škálujú k najvyťaženejšej skupine, presne ako v `ActivityCalendar`.
 */
const rows = [
  { m: "Legs", sets: 42, pct: 27, c: "#26de81", v: 1 },
  { m: "Chest", sets: 33, pct: 21, c: "#ff6b6b", v: 0.79 },
  { m: "Back", sets: 28, pct: 18, c: "#4b8bff", v: 0.67 },
  { m: "Shoulders", sets: 21, pct: 13, c: "#ff9f43", v: 0.5 },
  { m: "Biceps", sets: 18, pct: 12, c: "#a55eea", v: 0.43 },
  { m: "Triceps", sets: 14, pct: 9, c: "#ffd32a", v: 0.33 },
];

export default function MuscleSplitCard() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".ms-bar", {
        scaleX: 0,
        transformOrigin: "0% 50%",
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="card p-4" style={{ width: 224 }}>
      <div className="text-[13px] font-semibold text-white">Muscle Split</div>
      <div className="mb-3 text-[11px]" style={{ color: "var(--text-dim)" }}>
        August 2026 · 156 sets
      </div>
      {rows.map((r) => (
        <div key={r.m} className="mb-2">
          <div className="mb-1 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: r.c }} />
            <span className="flex-1 text-[11px] text-white">{r.m}</span>
            <span className="text-[10.5px] tabular-nums" style={{ color: "var(--text-muted)" }}>
              {r.sets} · {r.pct}%
            </span>
          </div>
          <div
            className="h-[7px] overflow-hidden rounded-full"
            style={{ background: "var(--bg)", border: "1px solid var(--border)" }}
          >
            <div className="ms-bar h-full rounded-full" style={{ width: `${r.v * 100}%`, background: r.c }} />
          </div>
        </div>
      ))}
    </div>
  );
}
