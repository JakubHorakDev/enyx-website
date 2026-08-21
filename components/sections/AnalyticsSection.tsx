import PhoneFrame from "@/components/PhoneFrame";
import ExerciseScreen from "@/components/screens/ExerciseScreen";
import SplitLines from "@/components/SplitLines";
import Parallax from "@/components/Parallax";
import StandUp from "@/components/StandUp";
import Tilt from "@/components/Tilt";
import FeatureList from "@/components/FeatureList";

const features = [
  {
    t: "Progress in estimated 1RM",
    d: "ENYX takes the best set of every session and runs it through Epley, so 100 × 5 and 90 × 9 land on the same line — the curve moves when you actually get stronger.",
  },
  {
    t: "Best Session, set by set",
    d: "The session holding your record, laid out chip by chip, with the PR set marked in gold.",
  },
  {
    t: "The record is yours to override",
    d: "The PR is calculated for you. Disagree with it? Mark any set as the record yourself and it stays — even across devices.",
  },
  {
    t: "Totals that add up",
    d: "Total lifted, sessions, last trained, average session volume, total sets and reps — plus the full history, searchable by date.",
  },
];

export default function AnalyticsSection() {
  return (
    <section
      id="progress"
      className="relative z-40 w-full overflow-hidden py-28 md:py-36"
      style={{ background: "var(--bg-2)", borderTop: "1px solid var(--border)" }}
    >
      <Parallax y={-14} className="pointer-events-none absolute left-[-3%] top-8 z-0 select-none">
        <span aria-hidden className="ghost-word">04 PROGRESS</span>
      </Parallax>

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:px-10">
        <StandUp className="flex justify-center md:justify-start" pose={{ y: 14, x: -3, z: 1 }} drift={-10}>
          <Tilt max={5}>
            <PhoneFrame>
              <ExerciseScreen />
            </PhoneFrame>
          </Tilt>
        </StandUp>

        <div>
          <div className="eyebrow mb-5">Exercise analytics</div>
          <SplitLines
            as="h2"
            className="h-section"
            lines={["One exercise,", "every number."]}
            highlight={["every number."]}
            start="top 72%"
          />
          <p className="lead mt-6 max-w-[470px]">
            Open any exercise and you get its whole story: the best session you ever
            had on it, the record set, and a curve that answers the only question
            that matters — is this going up?
          </p>

          <FeatureList items={features} className="mt-9" />
        </div>
      </div>
    </section>
  );
}
