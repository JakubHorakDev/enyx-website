import PhoneFrame from "@/components/PhoneFrame";
import LogSessionScreen from "@/components/screens/LogSessionScreen";
import SplitLines from "@/components/SplitLines";
import Parallax from "@/components/Parallax";
import StandUp from "@/components/StandUp";
import Tilt from "@/components/Tilt";
import FeatureList from "@/components/FeatureList";

const features = [
  {
    t: "Opens on your PR session",
    d: "Set 1 comes back as your best set and the rest ladder down from it. Change what's different, save.",
  },
  {
    t: "Weights you've actually lifted",
    d: "Tap the weight field and ENYX offers the nearest heavier and lighter loads from this exercise's history.",
  },
  {
    t: "Rest timer starts itself",
    d: "It can run the moment you save a set, with a separate length between exercises — and it notifies you with the screen off.",
  },
  {
    t: "Nothing gets lost",
    d: "Walk away mid-exercise and the session waits on the home screen as a draft. Forgot yesterday? Backdate it.",
  },
];

/**
 * -mt-[100vh] = sekcia sa nasúva PONAD pripnutý hero (wrapper 240vh,
 * sticky obsah) — vrstvenie sekcií ako na flowty.co.
 */
export default function LogSessionSection() {
  return (
    <section
      id="features"
      className="relative z-10 -mt-[100vh] w-full overflow-hidden rounded-t-[48px] pb-28 pt-24 md:pb-40 md:pt-36"
      style={{
        background: "linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%)",
        borderTop: "1px solid var(--border)",
        boxShadow: "0 -40px 80px -30px rgba(0, 0, 0, 0.8)",
      }}
    >
      {/* ghost typografia za obsahom */}
      <Parallax y={-14} className="pointer-events-none absolute right-[-2%] top-6 z-0 select-none">
        <span aria-hidden className="ghost-word">01 LOG</span>
      </Parallax>

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:px-10">
        {/* phone — postaví sa do pravotočivej pózy, pri odchode sa dotáča k divákovi */}
        <StandUp
          className="flex justify-center md:justify-start"
          pose={{ y: 16, x: -4, z: 2 }}
          drift={-12}
        >
          <Tilt max={5}>
            <PhoneFrame>
              <LogSessionScreen />
            </PhoneFrame>
          </Tilt>
        </StandUp>

        {/* copy */}
        <div>
          <div className="eyebrow mb-5">Log session</div>
          <SplitLines
            as="h2"
            className="h-section"
            lines={["Open. Type.", "Back to the bar."]}
            highlight={["bar."]}
            start="top 72%"
          />
          <p className="lead mt-6 max-w-[470px]">
            Between sets you have about ninety seconds and one free hand. Everything
            here is built around that: weight, reps, save — and the screen already
            knows what you did last time.
          </p>

          <FeatureList items={features} className="mt-9" />
        </div>
      </div>
    </section>
  );
}
