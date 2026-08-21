import { MUSCLE_GROUPS } from "@/lib/site";

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {MUSCLE_GROUPS.map((g) => (
        <span
          key={g.id}
          className="flex items-center gap-5 whitespace-nowrap px-6 text-[clamp(1.4rem,3vw,2.4rem)] font-semibold uppercase tracking-[0.08em]"
          style={{ color: "var(--text-dim)" }}
        >
          {g.label}
          <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: g.color }} />
        </span>
      ))}
    </div>
  );
}

/** Nekonečný pás so svalovými skupinami appky vo vlastných farbách. */
export default function Marquee() {
  return (
    <div
      aria-hidden
      className="overflow-clip py-9"
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="marquee-track">
        <Row />
        <Row />
      </div>
    </div>
  );
}
