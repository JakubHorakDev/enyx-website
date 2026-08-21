/**
 * ENYX Home — prekreslené podľa `app/(tabs)/index.tsx`:
 * dátumový riadok + wordmark, dvojica widgetov (BODY WEIGHT / REST TIMER
 * s +30s a −30s), sekcia IN PROGRESS a zoznam svalových skupín s farebným
 * glow prúžkom, chipom počtu cvikov a ikonou skupiny.
 * Zoznam pokračuje pod plávajúcu lištu — presne ako v appke.
 */
import EnyxLogo from "@/components/EnyxLogo";
import { MUSCLE_GROUPS } from "@/lib/site";
import { APP, Icon, MuscleGlyph, ScreenGlow, TabBar } from "./ui";

const groups = MUSCLE_GROUPS.slice(0, 6).map((g, i) => ({
  ...g,
  own: [12, 9, 7, 6, 8, 11][i], // vlastné cviky používateľa, nie počet z knižnice
}));

export default function HomeScreen() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden px-4 pt-8 text-white">
      <ScreenGlow />

      {/* header */}
      <div className="relative flex items-start justify-between">
        <div>
          <div
            className="text-[10px] font-medium tracking-[0.12em]"
            style={{ color: APP.accent, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
          >
            FRI, 21 AUGUST
          </div>
          <div className="text-[26px] font-bold leading-tight tracking-tight">ENYX</div>
        </div>
        <span
          className="grid h-9 w-9 place-items-center rounded-[11px]"
          style={{ background: APP.card, border: `1px solid ${APP.border2}` }}
        >
          <EnyxLogo width={22} height={16} color="#ffffff" />
        </span>
      </div>

      {/* widgety */}
      <div className="relative mt-3.5 flex gap-2.5">
        <div
          className="flex w-[38%] flex-col justify-center rounded-[14px] px-3 py-2.5"
          style={{ background: APP.card, border: `1px solid ${APP.border2}` }}
        >
          <div className="text-[8.5px] font-semibold tracking-[0.09em]" style={{ color: APP.textMuted }}>
            BODY WEIGHT
          </div>
          <div className="mt-0.5 text-[19px] font-bold leading-none tabular-nums">82.4 kg</div>
          <div className="mt-1 text-[9.5px] font-semibold" style={{ color: APP.accent }}>
            Log weight →
          </div>
        </div>

        <div
          className="flex flex-1 items-center gap-1.5 rounded-[14px] px-2 py-2"
          style={{ background: APP.card, border: `1px solid ${APP.border2}` }}
        >
          <div className="flex flex-col gap-1">
            {["+30s", "−30s"].map((t) => (
              <span
                key={t}
                className="grid h-[19px] w-[30px] place-items-center rounded-[6px] text-[8.5px] font-bold"
                style={{ background: APP.border, color: APP.accent }}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex-1 text-center">
            <div className="text-[8.5px] font-semibold tracking-[0.09em]" style={{ color: APP.textMuted }}>
              REST TIMER
            </div>
            <div className="text-[19px] font-bold leading-none tabular-nums">2:00</div>
            <div className="text-[8.5px]" style={{ color: APP.textMuted }}>
              tap to start
            </div>
          </div>
          <span
            className="grid h-[19px] w-[30px] shrink-0 place-items-center rounded-[6px]"
            style={{ background: APP.border }}
          >
            <Icon n="refresh" size={11} color={APP.textMuted} />
          </span>
        </div>
      </div>

      {/* in progress */}
      <div className="relative mt-3.5">
        <div className="mb-1.5 text-[8.5px] font-semibold tracking-[0.09em]" style={{ color: APP.textMuted }}>
          IN PROGRESS
        </div>
        <div
          className="flex items-center gap-2.5 rounded-[12px] py-2 pl-2 pr-2.5"
          style={{ background: "rgba(91,75,255,0.08)", border: "1px solid rgba(91,75,255,0.4)" }}
        >
          <span
            className="h-8 w-[3px] shrink-0 rounded-full"
            style={{ background: APP.accent, boxShadow: `0 0 6px ${APP.accent}` }}
          />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12px] font-bold">Push A</div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: APP.green }} />
              <span className="text-[9.5px] font-medium" style={{ color: APP.accent }}>
                Workout in progress · 24:18
              </span>
            </div>
          </div>
          <Icon n="arrow-forward-circle" size={17} color={APP.accent} />
        </div>
      </div>

      {/* svalové skupiny — zoznam pokračuje pod lištu */}
      <div className="relative mt-2.5 flex flex-1 flex-col gap-2 overflow-hidden">
        {groups.map((g) => (
          <div
            key={g.id}
            className="relative flex shrink-0 items-center overflow-hidden rounded-[12px] pr-2.5"
            style={{ background: APP.card, border: `1px solid ${g.color}40`, height: 52 }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: `linear-gradient(90deg, ${g.color}26 0%, ${g.color}08 45%, transparent 100%)` }}
            />
            <span
              className="relative ml-2.5 mr-3 h-[28px] w-[3px] rounded-full"
              style={{ background: g.color, boxShadow: `0 0 6px ${g.color}` }}
            />
            <div className="relative flex-1">
              <div className="text-[12.5px] font-bold leading-tight">{g.label}</div>
              <span
                className="mt-0.5 inline-block rounded-[5px] px-1.5 py-[1px] text-[8.5px] font-semibold"
                style={{ background: `${g.color}30`, color: g.color }}
              >
                {g.own} exercises
              </span>
            </div>
            <MuscleGlyph id={g.id} size={34} />
          </div>
        ))}
      </div>

      {/* plávajúca lišta nad obsahom + fade, aby zoznam pod ňu miznul */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-4 pb-3">
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[86px]"
          style={{ background: `linear-gradient(to top, ${APP.bg} 30%, transparent 100%)` }}
        />
        <div className="relative">
          <TabBar active={0} />
        </div>
      </div>
    </div>
  );
}
