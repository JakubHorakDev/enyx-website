import SplitLines from "@/components/SplitLines";
import Parallax from "@/components/Parallax";
import Tilt from "@/components/Tilt";
import { REVIEWS } from "@/lib/site";

/**
 * Kým `REVIEWS` v `lib/site.ts` je prázdne, sekcia hovorí o tom, čím appka JE —
 * žiadne vymyslené citáty. Len čo doplníš skutočné recenzie od testerov alebo
 * zo storov, sekcia sa prepne na ne sama, bez ďalšej zmeny kódu.
 */
const principles = [
  {
    t: "It doesn't gamify you",
    d: "No streak badges, no confetti, no levels to protect. The activity calendar is the only scoreboard, and an empty week is allowed to look like an empty week.",
  },
  {
    t: "It doesn't write your program",
    d: "No generated splits, no AI coach telling you to deload. You decide what you train; ENYX is the thing that remembers it exactly.",
  },
  {
    t: "It isn't a social network",
    d: "Nobody follows you, nothing gets posted, there's no feed to scroll between sets. Your log is for one person.",
  },
];

export default function TestimonialsSection() {
  const hasReviews = REVIEWS.length > 0;

  return (
    <section
      className="relative w-full overflow-hidden py-28 md:py-36"
      style={{
        background: "linear-gradient(180deg, var(--bg-2) 0%, var(--bg) 50%)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="mb-14 max-w-[640px]">
          <div className="eyebrow mb-5">{hasReviews ? "Reviews" : "Where we stand"}</div>
          {hasReviews ? (
            <SplitLines
              as="h2"
              className="h-section"
              lines={["What lifters", "say about ENYX."]}
              highlight={["say"]}
              start="top 75%"
            />
          ) : (
            <SplitLines
              as="h2"
              className="h-section"
              lines={["Three things", "it will never do."]}
              highlight={["never"]}
              start="top 75%"
            />
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {hasReviews
            ? REVIEWS.map((r, i) => (
                <Parallax fade delay={i * 0.12} key={r.name + r.date}>
                  <Tilt max={4} className="h-full">
                    <div className="card flex h-full flex-col p-7">
                      <span className="text-[13px] tracking-[0.2em]" style={{ color: "var(--accent-2)" }}>
                        ★★★★★
                      </span>
                      <p className="mt-4 flex-1 text-[15px] leading-relaxed" style={{ color: "var(--text)" }}>
                        &ldquo;{r.quote}&rdquo;
                      </p>
                      <div className="mt-6 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                        <div className="text-[14px] font-semibold text-white">{r.name}</div>
                        <div className="text-[12px]" style={{ color: "var(--text-dim)" }}>
                          {r.context} · {r.date}
                        </div>
                      </div>
                    </div>
                  </Tilt>
                </Parallax>
              ))
            : principles.map((p, i) => (
                <Parallax fade delay={i * 0.12} key={p.t}>
                  <Tilt max={4} className="h-full">
                    <div className="card flex h-full flex-col p-7">
                      <span
                        className="text-[12px] font-medium tabular-nums"
                        style={{ color: "var(--text-dim)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="mt-5 text-[19px] font-semibold leading-snug text-white">{p.t}</div>
                      <p className="mt-3 text-[14.5px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                        {p.d}
                      </p>
                    </div>
                  </Tilt>
                </Parallax>
              ))}
        </div>
      </div>
    </section>
  );
}
