"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { APP, Icon, ScreenGlow } from "./ui";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * ENYX Log Session — prekreslené podľa `app/log-session.tsx`.
 * Otvára sa ako modál s priehľadným headerom (Back / „Log Session" / kôš),
 * pod ním veľký názov cviku, `topRow` = úzka PR karta (accent rám + glow)
 * vľavo a REST TIMER karta vpravo, potom karty sérií s poľami
 * WEIGHT (KG) / REPS / timer / NOTES, chipy váh z histórie pod fokusnutým
 * poľom (zvislo, šípka hore = najbližšia vyššia), okrúhle ＋, Session Notes,
 * Session Date a Save Session.
 */
const sets = [
  { kg: "102.5", reps: "5", notes: "" },
  { kg: "95", reps: "8", notes: "belt" },
];

export default function LogSessionScreen() {
  const root = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(112);

  useEffect(() => {
    const id = setInterval(() => setT((p) => (p <= 1 ? 120 : p - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from(".ls-row", {
        y: 20,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
      gsap.from(".ls-chip", {
        autoAlpha: 0,
        x: -10,
        stagger: 0.08,
        duration: 0.45,
        delay: 0.5,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const display = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;

  return (
    <div ref={root} className="relative flex h-full flex-col overflow-hidden px-[14px] pb-2.5 pt-6 text-white">
      <ScreenGlow />

      {/* priehľadný modálny header */}
      <div className="relative mb-2 flex items-center justify-between">
        <span className="flex items-center gap-1 text-[10.5px]">
          <Icon n="arrow-back" size={11} color="#fff" /> Back
        </span>
        <span className="text-[12px] font-bold">Log Session</span>
        <Icon n="trash" size={12} color="#fff" />
      </div>

      {/* názov cviku */}
      <div className="relative text-[15px] font-extrabold leading-tight">Bench Press</div>
      <div className="relative mb-2 mt-[3px] text-[9px] leading-snug" style={{ color: APP.textMuted }}>
        Bench 2 · feet tucked, pause on chest
      </div>

      {/* topRow: PR karta + rest timer */}
      <div className="relative flex gap-2">
        <div
          className="flex w-[80px] shrink-0 flex-col items-center justify-center rounded-[11px] px-2 py-2"
          style={{
            background: APP.card,
            border: `1px solid ${APP.accent}`,
            boxShadow: `0 0 11px -2px ${APP.accent}80`,
          }}
        >
          <span className="text-[7px] font-bold tracking-[0.08em]" style={{ color: APP.textMuted }}>
            PR
          </span>
          <span className="text-[9.5px] font-bold tabular-nums" style={{ color: APP.accent }}>
            102.5 kg × 5
          </span>
          <span className="my-[5px] h-px w-full" style={{ background: APP.border }} />
          <span className="text-[7px] font-bold tracking-[0.08em]" style={{ color: APP.textMuted }}>
            LAST
          </span>
          <span className="text-[9.5px] font-bold tabular-nums">100 kg × 5</span>
        </div>

        <div
          className="flex flex-1 items-center gap-1.5 rounded-[11px] px-2 py-1.5"
          style={{
            background: APP.card,
            border: `1px solid ${APP.green}`,
            boxShadow: `0 0 15px -6px ${APP.green}`,
          }}
        >
          <div className="flex flex-col gap-1.5">
            {["+30s", "−30s"].map((x) => (
              <span
                key={x}
                className="grid h-[19px] w-[30px] place-items-center rounded-[7px] text-[8.5px] font-bold"
                style={{ background: APP.border, color: APP.accent }}
              >
                {x}
              </span>
            ))}
          </div>
          <div className="flex-1 text-center">
            <div className="text-[7px] font-bold tracking-[0.08em]" style={{ color: APP.textMuted }}>
              REST TIMER
            </div>
            <div className="text-[20px] font-extrabold leading-none tracking-[0.05em] tabular-nums">{display}</div>
            <div className="mt-[2px] text-[7px]" style={{ color: APP.textMuted }}>
              tap to pause
            </div>
          </div>
          <span className="grid h-[19px] w-[30px] shrink-0 place-items-center rounded-[7px]" style={{ background: APP.border }}>
            <Icon n="refresh" size={11} color="#fff" />
          </span>
        </div>
      </div>

      {/* karty sérií */}
      <div className="relative mt-2 flex flex-col gap-1.5">
        {sets.map((s, i) => (
          <div
            key={i}
            className="ls-row rounded-[10px] p-2"
            style={{ background: APP.card, border: `1px solid ${APP.border}` }}
          >
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[9.5px] font-bold" style={{ color: APP.accent }}>
                Set {i + 1}
              </span>
              <Icon n="remove-circle-outline" size={13} color={i === 0 ? APP.textDim : APP.red} />
            </div>
            <div className="flex items-end gap-[6px]">
              <Field label="Weight (kg)" value={s.kg} focused={i === 0} />
              <Field label="Reps" value={s.reps} />
              <span
                className="grid h-[29px] w-[29px] shrink-0 place-items-center rounded-[7px]"
                style={{ background: APP.bg, border: `1px solid ${APP.green}` }}
              >
                <span className="text-[7.5px] font-bold tabular-nums" style={{ color: APP.green }}>
                  {display}
                </span>
              </span>
              <Field label="Notes" value={s.notes} placeholder="optional" wide />
            </div>

            {/* chipy váh z histórie — zvislo pod fokusnutým váhovým poľom */}
            {i === 0 && (
              <div className="mt-1.5 flex flex-col items-start gap-1">
                {[
                  { w: "105", dir: "arrow-up" },
                  { w: "100", dir: "arrow-down" },
                ].map((c) => (
                  <span
                    key={c.w}
                    className="ls-chip flex items-center gap-1 rounded-[7px] px-2 py-[2px]"
                    style={{ background: APP.bg, border: `1px solid ${APP.border2}` }}
                  >
                    <Icon n={c.dir} size={8} color={APP.textMuted} />
                    <span className="text-[9.5px] font-bold tabular-nums">{c.w} kg</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* okrúhle ＋ */}
      <div className="relative mx-auto mt-1 grid h-[26px] w-[26px] place-items-center rounded-full" style={{ border: `1px solid ${APP.border2}` }}>
        <Icon n="add" size={16} color={APP.accent} />
      </div>

      {/* session notes + date */}
      <div className="relative mt-1.5">
        <div className="mb-1 text-[10px] font-semibold">
          Session Notes <span style={{ color: APP.textMuted, fontWeight: 400 }}>(optional)</span>
        </div>
        <div
          className="rounded-[8px] px-2.5 py-[6px] text-[9.5px]"
          style={{ background: APP.bg, border: `1px solid ${APP.border2}`, color: APP.textMuted }}
        >
          e.g. Felt strong today
        </div>
      </div>

      <div className="relative mt-2">
        <div className="mb-1 text-[10px] font-semibold">Session Date</div>
        <div
          className="flex items-center justify-between rounded-[8px] px-2.5 py-[6px]"
          style={{ background: APP.bg, border: `1px solid ${APP.border2}` }}
        >
          <span className="text-[10px]">21.08.2026</span>
          <Icon n="calendar-outline" size={11} color={APP.textMuted} />
        </div>
      </div>

      <div className="relative mt-auto pt-2">
        <div
          className="flex items-center justify-center gap-1.5 rounded-full py-2 text-[11.5px] font-bold"
          style={{ background: APP.accent }}
        >
          <Icon n="checkmark" size={13} color="#fff" />
          Save Session
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  placeholder,
  focused = false,
  wide = false,
}: {
  label: string;
  value: string;
  placeholder?: string;
  focused?: boolean;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "min-w-0 flex-[1.2]" : "min-w-0 flex-1"}>
      <div className="mb-[5px] text-[8px] font-semibold uppercase" style={{ color: APP.textMuted }}>
        {label}
      </div>
      <div
        className="grid h-[29px] place-items-center overflow-hidden rounded-[7px] px-1 text-[11.5px] font-semibold tabular-nums"
        style={{
          background: APP.bg,
          border: `1px solid ${focused ? APP.accent : APP.border2}`,
          color: value ? "#fff" : APP.textDim,
        }}
      >
        {value || placeholder}
      </div>
    </div>
  );
}
