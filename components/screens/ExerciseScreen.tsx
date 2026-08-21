"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { APP, Icon, ScreenGlow } from "./ui";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * ENYX Exercise analytics — prekreslené podľa `app/exercise/[id].tsx`:
 * hlavička s názvom cviku, farebným chipom kategórie, značkou stroja
 * a poznámkou, vpravo tlačidlá presunu kategórie a zmazania; karta
 * Best Session so zlatým rámom, trofejou a chipmi sérií (PR séria zlatá);
 * blok Analytics s grafom „Progress · Est. 1RM" a delta odznakom;
 * mriežka štatistík, kde má každá dlaždica ešte podriadok
 * (dátum / „all time" / „volume per session"); pod tým História.
 */
const GOLD = "#f5c451";
const CHEST = "#ff6b6b";

const bestSets = [
  { label: "SET 1", v: "95 kg × 8" },
  { label: "PR SET", v: "102.5 kg × 5", pr: true },
  { label: "SET 3", v: "90 kg × 8" },
];

const pts = [70, 64, 66, 55, 58, 47, 44, 36, 38, 26, 22];
const W = 236;
const H = 66;
const stepX = W / (pts.length - 1);
const line = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${(i * stepX).toFixed(1)} ${p}`).join(" ");
const area = `${line} L ${W} ${H} L 0 ${H} Z`;

const stats = [
  { l: "PR Set", v: "102.5 kg × 5", s: "19.08.2026", gold: true },
  { l: "Last Trained", v: "2 days ago", s: "19.08.2026" },
  { l: "Total Lifted", v: "184.6 t", s: "all time" },
  { l: "Avg Session", v: "2.9 t", s: "volume per session" },
  { l: "Sessions", v: "63" },
  { l: "Total Sets", v: "241" },
];

export default function ExerciseScreen() {
  const root = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const path = lineRef.current;
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 85%", end: "top 35%", scrub: 0.5 },
        });
      }
      gsap.from(".ex-stat", {
        y: 14,
        autoAlpha: 0,
        stagger: 0.05,
        duration: 0.55,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative flex h-full flex-col overflow-hidden px-4 pt-7 text-white">
      <ScreenGlow />

      {/* natívny header */}
      <div className="relative mb-2.5 flex items-center justify-between">
        <Icon n="chevron-back" size={13} color="#fff" />
        <span className="text-[11px] font-bold">Chest</span>
        <span className="w-3" />
      </div>

      {/* hlavička cviku */}
      <div className="relative flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-extrabold leading-tight">Bench Press</div>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span
              className="rounded-[6px] px-1.5 py-[2px] text-[8px] font-semibold"
              style={{ background: `${CHEST}26`, color: CHEST }}
            >
              Chest
            </span>
            <span
              className="flex items-center gap-1 rounded-[6px] px-1.5 py-[2px]"
              style={{ background: APP.bg, border: `1px solid ${APP.border2}` }}
            >
              <Icon n="pricetag-outline" size={8} color={APP.textMuted} />
              <span className="text-[8px]" style={{ color: "#9a9ab5" }}>
                Eleiko
              </span>
            </span>
          </div>
          <div className="mt-1.5 flex items-start gap-1.5">
            <Icon n="document-text-outline" size={9} color={APP.textMuted} />
            <span className="text-[8.5px] leading-snug" style={{ color: "#9a9ab5" }}>
              Feet tucked, pause on chest
            </span>
          </div>
        </div>
        {[
          { n: "swap-horizontal-outline", c: "#ffffff" },
          { n: "trash-outline", c: APP.red },
        ].map((b) => (
          <span
            key={b.n}
            className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[8px]"
            style={{ background: APP.card, border: `1px solid ${APP.border2}` }}
          >
            <Icon n={b.n} size={12} color={b.c} />
          </span>
        ))}
      </div>

      {/* best session */}
      <div
        className="relative mt-3 rounded-[12px] p-2.5"
        style={{ background: APP.card, border: `1px solid ${GOLD}50` }}
      >
        <div className="mb-2 flex items-center gap-1.5">
          <Icon n="trophy" size={12} color={GOLD} />
          <span className="text-[10px] font-bold" style={{ color: GOLD }}>
            Best Session
          </span>
          <span className="ml-auto text-[8px]" style={{ color: APP.textMuted }}>
            19.08.2026
          </span>
        </div>
        <div className="flex gap-1.5">
          {bestSets.map((s) => (
            <div
              key={s.label}
              className="flex-1 rounded-[8px] px-1 py-1.5 text-center"
              style={{ background: APP.bg, border: `1px solid ${s.pr ? `${GOLD}80` : APP.border}` }}
            >
              <div className="text-[6.5px] font-bold tracking-[0.06em]" style={{ color: s.pr ? GOLD : APP.textMuted }}>
                {s.label}
              </div>
              <div className="mt-[3px] text-[9px] font-semibold tabular-nums">{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* analytics */}
      <div className="relative mb-1.5 mt-3 text-[11px] font-bold">Analytics</div>
      <div
        className="relative rounded-[12px] px-2 py-2"
        style={{ background: APP.card, border: `1px solid ${APP.border2}` }}
      >
        <div className="mb-1.5 flex items-center justify-between px-1">
          <span className="text-[9.5px] font-bold">Progress · Est. 1RM</span>
          <span
            className="rounded-[6px] px-1.5 py-[2px] text-[8px] font-bold tabular-nums"
            style={{ background: `${APP.accent}33`, color: APP.accent }}
          >
            +18.5 kg
          </span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ display: "block" }}>
          <defs>
            <linearGradient id="eg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={APP.accent} stopOpacity="0.32" />
              <stop offset="100%" stopColor={APP.accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#eg)" />
          <path
            ref={lineRef}
            d={line}
            fill="none"
            stroke={APP.accent}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={W} cy={pts[pts.length - 1]} r="3" fill="#fff" />
        </svg>
      </div>

      {/* stat grid */}
      <div className="relative mt-1.5 grid grid-cols-2 gap-1.5">
        {stats.map((s) => (
          <div
            key={s.l}
            className="ex-stat rounded-[10px] px-2 py-1.5"
            style={{ background: APP.card, border: `1px solid ${APP.border2}` }}
          >
            <div className="text-[7.5px] font-semibold" style={{ color: s.gold ? GOLD : APP.textMuted }}>
              {s.l}
            </div>
            <div className="mt-[2px] text-[11.5px] font-bold tabular-nums">{s.v}</div>
            {s.s && (
              <div className="text-[7px]" style={{ color: APP.textMuted }}>
                {s.s}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* história — pokračuje pod okraj, obrazovka scrolluje */}
      <div className="relative mt-3 flex items-baseline justify-between">
        <span className="text-[11px] font-bold">History</span>
        <span className="text-[8.5px]" style={{ color: APP.textMuted }}>
          63 sessions
        </span>
      </div>
      <div className="relative mt-1.5 flex flex-col gap-1.5">
        {[
          { d: "19.08.2026", s: "3 sets · 2.4 t", pr: true },
          { d: "15.08.2026", s: "4 sets · 2.9 t", pr: false },
        ].map((h) => (
          <div
            key={h.d}
            className="flex items-center gap-2 rounded-[10px] px-2.5 py-1.5"
            style={{ background: APP.card, border: `1px solid ${h.pr ? `${GOLD}55` : APP.border}` }}
          >
            {h.pr ? <Icon n="trophy" size={10} color={GOLD} /> : <span className="w-[10px]" />}
            <span className="text-[9.5px] font-semibold tabular-nums">{h.d}</span>
            <span className="ml-auto text-[8.5px] tabular-nums" style={{ color: APP.textMuted }}>
              {h.s}
            </span>
          </div>
        ))}
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[54px]"
        style={{ background: `linear-gradient(to top, ${APP.bg} 20%, transparent 100%)` }}
      />
    </div>
  );
}
