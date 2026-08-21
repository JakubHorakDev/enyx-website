import PhoneFrame from "@/components/PhoneFrame";
import WeightScreen from "@/components/screens/WeightScreen";
import SplitLines from "@/components/SplitLines";
import Parallax from "@/components/Parallax";
import StandUp from "@/components/StandUp";
import SlideOver from "@/components/SlideOver";
import Tilt from "@/components/Tilt";
import FeatureList from "@/components/FeatureList";
import WeightChartCard from "@/components/WeightChartCard";
import MuscleSplitCard from "@/components/MuscleSplitCard";

const features = [
  {
    t: "Body weight, with a direction",
    d: "Tell ENYX whether you're gaining or losing and every entry is coloured against that goal, not against zero.",
  },
  {
    t: "A month you can read at a glance",
    d: "Each training day carries coloured dots for the muscle groups you hit. Empty rows are the honest part.",
  },
  {
    t: "Tap any day, get the receipt",
    d: "Exercises, sets, total volume and the body weight you logged that morning — for that one day.",
  },
  {
    t: "Muscle Split for the month",
    d: "Bars scale to your busiest group, so a neglected back has nowhere to hide.",
  },
];

export default function WeightDataSection() {
  return (
    <section
      id="data"
      className="relative z-30 -mt-[6vh] w-full overflow-hidden rounded-t-[48px] pb-32 pt-24 md:pt-32"
      style={{
        background: "linear-gradient(180deg, var(--bg-2) 0%, var(--bg) 60%)",
        borderTop: "1px solid var(--border)",
        boxShadow: "0 -40px 80px -30px rgba(0, 0, 0, 0.8)",
      }}
    >
      <div className="scrim-radial" style={{ opacity: 0.7 }} />

      {/* ghost typografia za obsahom */}
      <Parallax y={-14} className="pointer-events-none absolute right-[-4%] top-10 z-0 select-none">
        <span aria-hidden className="ghost-word">03 DATA</span>
      </Parallax>

      <SlideOver className="relative mx-auto w-full max-w-[1400px] px-6 md:px-10">
        {/* heading */}
        <div className="mb-16 max-w-[640px]">
          <div className="eyebrow mb-5">Weight &amp; data</div>
          <SplitLines
            as="h2"
            className="h-section"
            lines={["The month you", "actually trained."]}
            highlight={["actually"]}
            start="top 75%"
          />
          <p className="lead mt-6 max-w-[500px]">
            Not a wellness dashboard — a calendar of what happened. Body weight
            against your goal, every training day dotted with the muscle groups you
            hit, and the split for the month underneath.
          </p>
        </div>

        {/* phone + floating cards */}
        <div className="relative grid grid-cols-1 items-center gap-14 md:grid-cols-[0.95fr_1.05fr]">
          <div className="relative flex justify-center">
            {/* zrkadlová póza voči Log Session telefónu */}
            <StandUp pose={{ y: -16, x: -4, z: -2 }} drift={14}>
              <Tilt max={5}>
                <PhoneFrame className="glow-accent">
                  <WeightScreen />
                </PhoneFrame>
              </Tilt>
            </StandUp>

            {/* plávajúce karty — výrezy z reálneho UI, rôzne parallax rýchlosti */}

            {/* Muscle Split — v appke vlastná karta pod kalendárom */}
            <Parallax y={-35} className="absolute -right-6 top-4 hidden lg:block">
              <MuscleSplitCard />
            </Parallax>

            {/* Weight Progress — v appke je pod kalendárom, tu ako samostatný výrez */}
            <Parallax y={30} className="absolute -left-4 bottom-2 hidden lg:block">
              <WeightChartCard />
            </Parallax>
          </div>

          <FeatureList items={features} />
        </div>
      </SlideOver>
    </section>
  );
}
