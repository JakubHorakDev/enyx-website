"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { APP, Icon, ScreenGlow } from "./ui";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * ENYX Plan — prekreslené podľa `app/plan/[id].tsx`: natívny header s názvom
 * plánu a ceruzkou vpravo, pod ním sklenená workout lišta s bežiacim časom
 * a pause / stop / discard. Karty cvikov majú jednotnú výšku bez ohľadu na to,
 * či cvik má poznámku — farebný prúžok kategórie, PR chip vo farbe cviku,
 * poznámku kurzívou a vpravo zelené odškrtnutie alebo ikonu štatistík.
 * Vpravo dole sklenený ＋ FAB.
 */
const items = [
  { n: "Bench Press", pr: "PR: 102.5 kg × 5", c: "#ff6b6b", done: true, notes: "" },
  { n: "Incline DB Press", pr: "PR: 34 kg × 10", c: "#ff6b6b", done: true, notes: "seat at 30°" },
  { n: "Overhead Press", pr: "PR: 60 kg × 6", c: "#ff9f43", done: false, notes: "" },
  { n: "Lateral Raise", pr: "PR: 14 kg × 15", c: "#ff9f43", done: false, notes: "" },
  { n: "Rope Pushdown", pr: "", c: "#ffd32a", done: false, notes: "" },
];

export default function PlanScreen() {
  const root = useRef<HTMLDivElement>(null);
  const [sec, setSec] = useState(1458);

  useEffect(() => {
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".pl-row", {
        x: 26,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 80%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const elapsed = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

  return (
    <div ref={root} className="relative flex h-full flex-col overflow-hidden px-4 pb-3 pt-7 text-white">
      <ScreenGlow />

      {/* natívny header */}
      <div className="relative mb-3 flex items-center justify-between">
        <Icon n="chevron-back" size={13} color="#fff" />
        <span className="text-[12px] font-bold">Push A</span>
        <Icon n="pencil" size={12} color="#fff" />
      </div>

      {/* sklenená workout lišta */}
      <div
        className="relative flex items-center justify-between rounded-[9px] px-2.5 py-[7px]"
        style={{
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.12)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-[6px] w-[6px] rounded-full" style={{ background: APP.green }} />
          <span className="text-[13px] font-bold tracking-[0.03em] tabular-nums">{elapsed}</span>
          <span className="text-[9px]" style={{ color: APP.textMuted }}>
            In progress
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {[
            { n: "pause", c: "#ffffff" },
            { n: "stop", c: APP.red },
            { n: "trash-outline", c: APP.red },
          ].map((b) => (
            <span
              key={b.n}
              className="grid h-[22px] w-[22px] place-items-center rounded-[7px]"
              style={{ background: APP.border2 }}
            >
              <Icon n={b.n} size={11} color={b.c} />
            </span>
          ))}
        </div>
      </div>

      {/* cviky — jednotná výška 60, obsah zvislo vycentrovaný */}
      <div className="relative mt-2.5 flex flex-col gap-2">
        {items.map((e) => (
          <div
            key={e.n}
            className="pl-row flex items-center rounded-[10px] pr-2.5"
            style={{
              background: "#1c1c2b",
              border: `1px solid ${e.done ? `${APP.accent}60` : APP.border2}`,
              height: 60,
            }}
          >
            <span
              className="ml-2.5 mr-2.5 h-[34px] w-[3px] shrink-0 rounded-full"
              style={{ background: e.c, boxShadow: `0 0 6px ${e.c}` }}
            />
            <div className="flex min-w-0 flex-1 flex-col justify-center">
              <div className="truncate text-[12px] font-bold leading-[1.15]">{e.n}</div>
              {e.pr ? (
                <span
                  className="mt-[3px] inline-block self-start rounded-[5px] px-1.5 py-[1px] text-[8px] font-semibold leading-[1.35] tabular-nums"
                  style={{ background: `${e.c}30`, color: e.c }}
                >
                  {e.pr}
                </span>
              ) : (
                <span className="mt-[3px] text-[8.5px] leading-[1.35]" style={{ color: APP.textMuted }}>
                  No sessions yet
                </span>
              )}
              {e.notes && (
                <div className="truncate text-[8px] italic leading-[1.35]" style={{ color: "#9a9ab5" }}>
                  {e.notes}
                </div>
              )}
            </div>
            {e.done ? (
              <Icon n="checkmark-circle" size={16} color={APP.green} />
            ) : (
              <Icon n="stats-chart" size={14} color={APP.textMuted} />
            )}
          </div>
        ))}
      </div>

      {/* sklenený ＋ FAB */}
      <div className="relative mt-auto flex justify-end pt-3">
        <span
          className="grid h-[40px] w-[40px] place-items-center rounded-full"
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.14)",
            backdropFilter: "blur(12px)",
          }}
        >
          <Icon n="add" size={19} color="#fff" />
        </span>
      </div>
    </div>
  );
}
