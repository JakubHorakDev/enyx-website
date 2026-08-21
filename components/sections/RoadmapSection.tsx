import Parallax from "@/components/Parallax";

/** Zhoduje sa so zoznamom v appke: Settings → What's Coming. */
const next = [
  { t: "Animated exercise library", d: "Movement clips instead of a single still, on every exercise in the bank." },
  { t: "Smartwatch app", d: "Log the set and run the rest timer from your wrist." },
  { t: "Web app", d: "The same account, planning and history in the browser." },
];

export default function RoadmapSection() {
  return (
    <section
      className="relative w-full overflow-hidden py-24 md:py-28"
      style={{ background: "var(--bg-2)", borderTop: "1px solid var(--border)" }}
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <div className="eyebrow mb-5">What&apos;s coming</div>
            <h2 className="text-[26px] font-semibold leading-tight text-white md:text-[32px]">
              Three things being built next.
            </h2>
            <p className="mt-4 max-w-[320px] text-[14.5px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
              The same list you&apos;ll find inside the app. No dates promised, no
              roadmap theatre.
            </p>
          </div>

          <div className="flex flex-col">
            {next.map((n, i) => (
              <Parallax fade delay={i * 0.08} key={n.t}>
                <div
                  className="flex flex-col gap-1.5 py-6 md:flex-row md:items-baseline md:gap-8"
                  style={{
                    borderTop: i === 0 ? "1px solid var(--border)" : undefined,
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <span
                    className="shrink-0 text-[11px] uppercase tracking-[0.2em]"
                    style={{ color: "var(--text-dim)" }}
                  >
                    Planned
                  </span>
                  <div>
                    <div className="text-[18px] font-semibold text-white">{n.t}</div>
                    <p className="mt-1 text-[14.5px]" style={{ color: "var(--text-muted)" }}>
                      {n.d}
                    </p>
                  </div>
                </div>
              </Parallax>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
