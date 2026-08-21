import SplitLines from "@/components/SplitLines";
import Parallax from "@/components/Parallax";
import Tilt from "@/components/Tilt";
import StoreButtons from "@/components/StoreButtons";
import { PRICING } from "@/lib/site";

const included = [
  "Unlimited exercises, plans and categories",
  "Session logging with prefill and PR tracking",
  "Rest timer with notifications",
  "Weight tracking, activity calendar, muscle split",
  "Per-exercise analytics and estimated 1RM",
  "Cloud sync across your devices",
  "Data export",
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative w-full overflow-hidden py-28 md:py-36"
      style={{ background: "var(--bg-2)", borderTop: "1px solid var(--border)" }}
    >
      <div className="scrim-radial" style={{ opacity: 0.6 }} />
      <div className="relative mx-auto w-full max-w-[1180px] px-6 md:px-10">
        <div className="mb-14 max-w-[640px]">
          <div className="eyebrow mb-5">Pricing</div>
          <SplitLines
            as="h2"
            className="h-section"
            lines={[`${PRICING.trialDays} days on us,`, "then one price."]}
            highlight={[`${PRICING.trialDays}`, "days"]}
            start="top 75%"
          />
          <p className="lead mt-6 max-w-[480px]">
            No card up front and no crippled free tier — the trial is the whole app.
            When it ends, pick whichever of the three feels right. They all unlock
            exactly the same thing.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PRICING.plans.map((p, i) => {
            const featured = Boolean(p.badge);
            return (
              <Parallax fade delay={i * 0.1} key={p.id}>
                <Tilt max={3} className="h-full">
                  <div
                    className="relative flex h-full flex-col overflow-hidden rounded-[24px] p-7"
                    style={
                      featured
                        ? {
                            background: "linear-gradient(160deg, rgba(91,75,255,0.18), var(--card) 55%)",
                            border: "1px solid var(--accent)",
                            boxShadow: "0 0 80px -30px var(--glow)",
                          }
                        : {
                            background: "linear-gradient(180deg, var(--card-2), var(--card))",
                            border: "1px solid var(--border)",
                          }
                    }
                  >
                    {featured && (
                      <span
                        className="absolute right-6 top-7 rounded-full px-3 py-1 text-[11px] font-semibold"
                        style={{ background: "var(--accent)", color: "#fff" }}
                      >
                        {p.badge}
                      </span>
                    )}
                    <div
                      className="text-[15px] font-semibold"
                      style={{ color: featured ? "var(--accent-2)" : "var(--text-muted)" }}
                    >
                      {p.name}
                    </div>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-[42px] font-semibold leading-none text-white tabular-nums">{p.price}</span>
                      <span className="text-[13px]" style={{ color: "var(--text-dim)" }}>
                        {p.per}
                      </span>
                    </div>
                    <p className="mt-3 text-[14px]" style={{ color: "var(--text-muted)" }}>
                      {p.note}
                    </p>
                    <p className="mt-auto pt-6 text-[12px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                      Prices may differ by country.
                    </p>
                  </div>
                </Tilt>
              </Parallax>
            );
          })}
        </div>

        {/* čo je v cene */}
        <div className="mt-4 card p-7">
          <div className="text-[15px] font-semibold text-white">Every plan includes</div>
          <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
            {included.map((f) => (
              <div key={f} className="flex items-start gap-3 text-[14.5px]" style={{ color: "var(--text-soft)" }}>
                <svg viewBox="0 0 24 24" width="17" height="17" className="mt-[3px] shrink-0" aria-hidden>
                  <path
                    d="M5 12.5 9.5 17 19 7"
                    fill="none"
                    stroke="var(--accent-2)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {f}
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 max-w-[720px] text-[13px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
          {PRICING.disclaimer}
        </p>

        <StoreButtons className="mt-10" />
      </div>
    </section>
  );
}
