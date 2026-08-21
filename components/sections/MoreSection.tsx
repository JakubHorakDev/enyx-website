import SplitLines from "@/components/SplitLines";
import Parallax from "@/components/Parallax";
import Tilt from "@/components/Tilt";

const smallPrint = [
  "Dark and light",
  "kg or lbs",
  "iOS and Android",
  "Email, Google or Apple sign-in",
  "No ads",
  "No feed, no followers",
];

export default function MoreSection() {
  return (
    <section
      className="relative w-full overflow-hidden py-28 md:py-36"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="mb-14 max-w-[640px]">
          <div className="eyebrow mb-5">The rest of it</div>
          <SplitLines
            as="h2"
            className="h-section"
            lines={["Works in a basement,", "follows you home."]}
            highlight={["basement,"]}
            start="top 75%"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Offline */}
          <Parallax fade delay={0}>
            <Tilt max={4} className="h-full">
              <div className="card flex h-full flex-col p-7">
                <div className="mx-auto my-6 grid h-[110px] w-full place-items-center">
                  <svg viewBox="0 0 160 90" className="h-full" aria-hidden>
                    <rect x="58" y="16" width="44" height="70" rx="9" fill="var(--card-2)" stroke="var(--border-2)" />
                    <rect x="63" y="22" width="34" height="52" rx="5" fill="var(--bg)" />
                    <path d="M70 48h20M70 56h13" stroke="var(--accent-2)" strokeWidth="3" strokeLinecap="round" />
                    <path
                      d="M18 30a26 26 0 0 1 32 0M28 42a14 14 0 0 1 12-4M110 30a26 26 0 0 1 32 0M120 42a14 14 0 0 1 12-4"
                      stroke="var(--border-2)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path d="M14 20 54 60M106 20l40 40" stroke="var(--text-dim)" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="text-[18px] font-semibold text-white">No signal, no problem</div>
                <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  Every set is written to the phone first. Half the gyms worth
                  training in have no reception — ENYX doesn&apos;t care, and pushes
                  everything up the moment you&apos;re back online.
                </p>
              </div>
            </Tilt>
          </Parallax>

          {/* Sync */}
          <Parallax fade delay={0.1}>
            <Tilt max={4} className="h-full">
              <div className="card flex h-full flex-col p-7">
                <div className="mx-auto my-6 grid h-[110px] w-full place-items-center">
                  <svg viewBox="0 0 160 90" className="h-full" aria-hidden>
                    <rect x="16" y="22" width="34" height="56" rx="8" fill="var(--card-2)" stroke="var(--border-2)" />
                    <rect x="110" y="22" width="34" height="56" rx="8" fill="var(--card-2)" stroke="var(--border-2)" />
                    <path
                      d="M62 44a18 18 0 0 1 36 0"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="80" cy="50" r="17" fill="var(--accent-bg)" stroke="var(--accent)" />
                    <path d="M73 50l5 5 9-10" stroke="var(--accent-2)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M50 50h10M100 50h10" stroke="var(--border-2)" strokeWidth="3" strokeDasharray="4 5" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="text-[18px] font-semibold text-white">One account, both phones</div>
                <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  Sign in with email, Google or Apple and your exercises, plans,
                  sessions and weight entries follow you. New phone, same history.
                </p>
              </div>
            </Tilt>
          </Parallax>

          {/* Export */}
          <Parallax fade delay={0.2}>
            <Tilt max={4} className="h-full">
              <div className="card flex h-full flex-col p-7">
                <div className="mx-auto my-6 grid h-[110px] w-full place-items-center">
                  <svg viewBox="0 0 160 90" className="h-full" aria-hidden>
                    <rect x="52" y="10" width="56" height="66" rx="7" fill="var(--card-2)" stroke="var(--border-2)" />
                    <path d="M64 26h32M64 36h32M64 46h20" stroke="var(--text-dim)" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="80" cy="64" r="16" fill="var(--accent-bg)" stroke="var(--accent)" />
                    <path d="M80 56v14M74 65l6 6 6-6" stroke="var(--accent-2)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </div>
                <div className="text-[18px] font-semibold text-white">Take it with you</div>
                <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  One tap in Settings exports everything you&apos;ve ever logged to a
                  file you keep. It&apos;s your training, not our database.
                </p>
              </div>
            </Tilt>
          </Parallax>
        </div>

        {/* drobnosti */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {smallPrint.map((s) => (
            <span
              key={s}
              className="rounded-full px-4 py-2 text-[13.5px]"
              style={{ border: "1px solid var(--border)", color: "var(--text-muted)" }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
