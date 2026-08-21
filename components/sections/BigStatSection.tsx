import Counter from "@/components/Counter";
import SplitLines from "@/components/SplitLines";
import { LIBRARY_COUNT, MUSCLE_GROUPS } from "@/lib/site";

/** Obrovský scrub odometer — počet cvikov v zabudovanej knižnici. */
export default function BigStatSection() {
  return (
    <section
      className="relative w-full overflow-hidden py-28 md:py-40"
      style={{
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="scrim-radial" style={{ opacity: 0.55 }} />
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center px-6 text-center md:px-10">
        <Counter
          to={LIBRARY_COUNT}
          className="text-gradient font-semibold leading-none tabular-nums text-[clamp(6rem,22vw,18rem)] tracking-tight"
        />

        <div className="mt-8 max-w-[680px]">
          <SplitLines
            as="h2"
            className="h-section"
            lines={["Exercises in the bank,", "every one with photos."]}
            highlight={["photos."]}
            start="top 80%"
          />
          <p className="lead mx-auto mt-6 max-w-[500px]">
            Search by name, browse by muscle group, tap once and it&rsquo;s in your list —
            sitting next to the machines you named yourself.
          </p>
        </div>

        {/* rozpad knižnice po skupinách — reálne počty */}
        <div className="mt-12 flex max-w-[900px] flex-wrap items-center justify-center gap-2.5">
          {MUSCLE_GROUPS.map((g) => (
            <span
              key={g.id}
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px]"
              style={{ background: `${g.color}14`, border: `1px solid ${g.color}33`, color: "var(--text-soft)" }}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: g.color }} />
              {g.label}
              <span className="tabular-nums" style={{ color: "var(--text-dim)" }}>
                {g.count}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
