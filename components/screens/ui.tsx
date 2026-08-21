/**
 * Drobné stavebné kusy, ktoré zdieľajú všetky faux ENYX obrazovky.
 * Ikony sú REÁLNE Ionicons glyphy vytiahnuté z fontu, ktorý appka používa
 * (`ionicons.ts`), a ikony svalových skupín sú tie isté PNG-ká ako v appke
 * (`assets/muscle-icons` → `public/muscle-icons`).
 */
import { IONICON } from "./ionicons";

export const APP = {
  bg: "#0a0a0f",
  card: "#13131e",
  border: "#1e1e2e",
  border2: "#2a2a3a",
  text: "#ffffff",
  textMuted: "#555570",
  textDim: "#333350",
  accent: "#5b4bff",
  accentBg: "rgba(91,75,255,0.15)",
  green: "#26de81",
  red: "#f87171",
  gold: "#f5c451",
} as const;

/** Jeden Ionicon podľa mena z appky, napr. `<Icon n="timer-outline" />`. */
export function Icon({
  n,
  size = 16,
  color = "currentColor",
  className = "",
}: {
  n: keyof typeof IONICON | string;
  size?: number;
  color?: string;
  className?: string;
}) {
  const d = IONICON[n];
  if (!d) return null;
  return (
    <svg viewBox="0 0 512 512" width={size} height={size} className={className} aria-hidden>
      <path d={d} fill={color} />
    </svg>
  );
}

/** Ikona svalovej skupiny — presne tá istá grafika ako v appke. */
export function MuscleGlyph({ id, size = 40 }: { id: string; color?: string; size?: number }) {
  const known = ["chest", "back", "shoulders", "biceps", "triceps", "legs", "glutes", "abs"];
  const file = known.includes(id) ? id : "custom";
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/muscle-icons/${file}.png`}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size, objectFit: "contain" }}
      aria-hidden
    />
  );
}

/**
 * Spodná lišta: pill so 4 tabmi (home / scale / list / settings-sharp) + oddelené
 * okrúhle Search tlačidlo — 1:1 s `components/BottomTabBar.tsx`. Aktívny tab má
 * translucentnú bielu bublinu ako iOS platter, ikony sú vždy biele.
 */
export function TabBar({ active = 0 }: { active?: number }) {
  const tabs = ["home", "scale", "list", "settings-sharp"];
  return (
    <div className="mt-auto flex items-center justify-center gap-2 pt-2.5">
      <div
        className="flex items-center gap-1 rounded-full px-2 py-1.5"
        style={{ background: "rgba(58,58,80,0.55)", border: "1px solid rgba(255,255,255,0.18)" }}
      >
        {tabs.map((n, i) => (
          <span
            key={n}
            className="grid h-[26px] w-[30px] place-items-center rounded-full"
            style={{ background: i === active ? "rgba(255,255,255,0.16)" : "transparent" }}
          >
            <Icon n={n} size={15} color="#ffffff" />
          </span>
        ))}
      </div>
      <span
        className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full"
        style={{ background: "rgba(58,58,80,0.55)", border: "1px solid rgba(255,255,255,0.18)" }}
      >
        <Icon n="search" size={15} color="#ffffff" />
      </span>
    </div>
  );
}

/** Radiálny glow pod status barom — v appke `components/BgGlow.tsx`. */
export function ScreenGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[260px]"
      style={{
        background:
          "radial-gradient(60% 100% at 50% 0%, rgba(91,75,255,0.20) 0%, rgba(91,75,255,0.05) 55%, transparent 100%)",
      }}
    />
  );
}
