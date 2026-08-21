"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { APP, Icon, ScreenGlow, TabBar } from "./ui";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * ENYX Weight & Data — prekreslené podľa `app/(tabs)/weight.tsx`
 * a `components/ActivityCalendar.tsx`:
 * karta Current Weight (accent rám + glow) s rozdielom voči poslednému záznamu
 * a prepínačom Goal, formulár Log Weight, kalendárová karta s mesačnou
 * navigáciou, dňami bez rámu (odtrénované dostanú tmavšie pozadie, dnešok
 * accent rám), bodkami svalových skupín, accent prúžkom pri vážení a pätičkou,
 * a samostatná karta Muscle Split s percentami.
 * Obsah pokračuje pod plávajúcu lištu — obrazovka v appke scrolluje.
 */

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

// August 2026: 1. je sobota → 5 prázdnych buniek na začiatku, 31 dní
const LEADING = 5;
const DAYS = 31;
const TODAY = 21;

// deň → farby svalových skupín odtrénovaných v ten deň (max 3 bodky)
const trained: Record<number, string[]> = {
  3: ["#ff6b6b", "#ffd32a"],
  4: ["#26de81"],
  6: ["#4b8bff", "#a55eea"],
  7: ["#ff9f43"],
  10: ["#ff6b6b", "#ffd32a"],
  11: ["#26de81"],
  13: ["#4b8bff", "#a55eea"],
  14: ["#ff9f43", "#f0f0f0"],
  17: ["#ff6b6b", "#ffd32a"],
  18: ["#26de81"],
  19: ["#ff6b6b", "#ff9f43", "#ffd32a"],
  20: ["#4b8bff", "#a55eea"],
  21: ["#26de81"],
};
const weighed = new Set([3, 6, 10, 13, 17, 19, 21]);

const split = [
  { m: "Legs", sets: 42, pct: 27, c: "#26de81", v: 1 },
  { m: "Chest", sets: 33, pct: 21, c: "#ff6b6b", v: 0.79 },
  { m: "Back", sets: 28, pct: 18, c: "#4b8bff", v: 0.67 },
  { m: "Shoulders", sets: 21, pct: 13, c: "#ff9f43", v: 0.5 },
];

export default function WeightScreen() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".ws-dot", {
        scale: 0,
        stagger: 0.015,
        duration: 0.35,
        ease: "back.out(2)",
        scrollTrigger: { trigger: el, start: "top 65%" },
      });
      gsap.from(".ws-bar", {
        scaleX: 0,
        transformOrigin: "0% 50%",
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 50%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative flex h-full flex-col overflow-hidden px-4 pt-8 text-white">
      <ScreenGlow />

      <div className="relative mb-2.5 text-center text-[10px] font-bold tracking-[0.09em]">WEIGHT &amp; DATA</div>

      {/* current weight */}
      <div
        className="relative shrink-0 rounded-[12px] px-3 py-2.5"
        style={{ background: APP.card, border: `1px solid ${APP.accent}`, boxShadow: `0 0 14px -4px ${APP.accent}70` }}
      >
        <div className="text-[8.5px] font-medium" style={{ color: APP.textMuted }}>
          Current Weight
        </div>
        <div className="mt-0.5 text-[22px] font-extrabold leading-none tabular-nums">82.4 kg</div>
        <div className="mt-[3px] text-[9px] font-semibold" style={{ color: "#4ade80" }}>
          −0.6 kg vs last entry
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[8.5px]" style={{ color: APP.textMuted }}>
            Goal
          </span>
          <div className="flex rounded-[7px] p-[2px]" style={{ background: APP.bg, border: `1px solid ${APP.border}` }}>
            {["Gain", "Lose"].map((g) => (
              <span
                key={g}
                className="rounded-[5px] px-2 py-[2px] text-[8px] font-semibold"
                style={{
                  background: g === "Lose" ? APP.accent : "transparent",
                  color: g === "Lose" ? "#fff" : APP.textMuted,
                }}
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* log weight */}
      <div
        className="relative mt-2 shrink-0 rounded-[12px] px-3 py-2.5"
        style={{ background: APP.card, border: `1px solid ${APP.border2}` }}
      >
        <div className="mb-1.5 text-[10px] font-bold">Log Weight</div>
        <div className="flex gap-2">
          {[
            { l: "Weight (kg)", v: "82.4" },
            { l: "Date", v: "21.08.2026" },
          ].map((f) => (
            <div key={f.l} className="flex-1">
              <div className="mb-1 text-[7.5px] font-semibold" style={{ color: APP.textMuted }}>
                {f.l}
              </div>
              <div
                className="grid h-[24px] place-items-center rounded-[7px] text-[10px] font-semibold tabular-nums"
                style={{ background: APP.bg, border: `1px solid ${APP.border2}` }}
              >
                {f.v}
              </div>
            </div>
          ))}
        </div>
        <div
          className="mt-2 flex items-center justify-center gap-1.5 rounded-[9px] py-[6px] text-[10px] font-bold"
          style={{ background: APP.accent }}
        >
          <Icon n="checkmark" size={11} color="#fff" /> Save
        </div>
      </div>

      {/* activity calendar */}
      <div
        className="relative mt-2 shrink-0 rounded-[12px] p-2.5"
        style={{ background: APP.card, border: `1px solid ${APP.border2}` }}
      >
        <div className="mb-2 flex items-center justify-between">
          <span
            className="grid h-[22px] w-[22px] place-items-center rounded-[7px]"
            style={{ background: APP.bg, border: `1px solid ${APP.border2}` }}
          >
            <Icon n="chevron-back" size={11} color="#fff" />
          </span>
          <div className="flex items-center gap-2.5">
            <span className="text-[12px] font-bold tracking-[0.06em]">August</span>
            <span className="text-[12px] font-bold tracking-[0.06em]">2026</span>
          </div>
          <span
            className="grid h-[22px] w-[22px] place-items-center rounded-[7px] opacity-35"
            style={{ background: APP.bg, border: `1px solid ${APP.border2}` }}
          >
            <Icon n="chevron-forward" size={11} color="#fff" />
          </span>
        </div>

        <div className="mb-1 grid grid-cols-7">
          {WEEKDAYS.map((d, i) => (
            <span key={i} className="text-center text-[7.5px] font-bold tracking-[0.1em]" style={{ color: APP.textMuted }}>
              {d}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {Array.from({ length: LEADING }).map((_, i) => (
            <span key={`e${i}`} className="aspect-square" />
          ))}
          {Array.from({ length: DAYS }, (_, i) => i + 1).map((d) => {
            const dots = trained[d];
            const isToday = d === TODAY;
            return (
              <div key={d} className="aspect-square p-[1.5px]">
                <div
                  className="relative flex h-full w-full flex-col items-center justify-center rounded-[7px]"
                  style={{
                    background: isToday ? APP.accentBg : dots ? "#1c1c2b" : "transparent",
                    border: `1px solid ${isToday ? APP.accent : "transparent"}`,
                  }}
                >
                  <span
                    className="text-[8.5px] font-semibold leading-none"
                    style={{ color: isToday ? APP.accent : dots ? "#fff" : APP.textMuted }}
                  >
                    {d}
                  </span>
                  <span className="mt-[2px] flex h-[3px] items-center gap-[2px]">
                    {(dots ?? []).slice(0, 3).map((c, k) => (
                      <span key={k} className="ws-dot h-[3px] w-[3px] rounded-full" style={{ background: c }} />
                    ))}
                  </span>
                  {weighed.has(d) && (
                    <span
                      className="absolute bottom-[2px] h-[1.5px] w-[8px] rounded-full"
                      style={{ background: APP.accent }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-2 border-t pt-2 text-center text-[8px]" style={{ borderColor: APP.border, color: APP.textMuted }}>
          13 training days · 7 weigh-ins
        </div>
      </div>

      {/* muscle split */}
      <div
        className="relative mt-2 shrink-0 rounded-[12px] p-2.5"
        style={{ background: APP.card, border: `1px solid ${APP.border2}` }}
      >
        <div className="text-[11px] font-bold">Muscle Split</div>
        <div className="mb-2 text-[8px]" style={{ color: APP.textMuted }}>
          August 2026 · 156 sets
        </div>
        {split.map((s) => (
          <div key={s.m} className="mb-1.5">
            <div className="mb-[3px] flex items-center gap-1.5">
              <span className="h-[5px] w-[5px] rounded-full" style={{ background: s.c }} />
              <span className="flex-1 text-[8.5px] font-medium">{s.m}</span>
              <span className="text-[8px] tabular-nums" style={{ color: APP.textMuted }}>
                {s.sets} · {s.pct}%
              </span>
            </div>
            <div
              className="h-[6px] overflow-hidden rounded-full"
              style={{ background: APP.bg, border: `1px solid ${APP.border}` }}
            >
              <div className="ws-bar h-full rounded-full" style={{ width: `${s.v * 100}%`, background: s.c }} />
            </div>
          </div>
        ))}
      </div>

      {/* plávajúca lišta nad obsahom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-4 pb-3">
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[86px]"
          style={{ background: `linear-gradient(to top, ${APP.bg} 30%, transparent 100%)` }}
        />
        <div className="relative">
          <TabBar active={1} />
        </div>
      </div>
    </div>
  );
}
