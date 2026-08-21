import PhoneFrame from "@/components/PhoneFrame";
import PlanScreen from "@/components/screens/PlanScreen";
import SplitLines from "@/components/SplitLines";
import Parallax from "@/components/Parallax";
import StandUp from "@/components/StandUp";
import Tilt from "@/components/Tilt";
import FeatureList from "@/components/FeatureList";
import { LIBRARY_COUNT } from "@/lib/site";

const features = [
  {
    t: "Start Workout and it clocks you",
    d: "A glass bar sits above the plan with the running time. Pause it, stop and save, or throw the session away.",
  },
  {
    t: "Exercises tick off as you go",
    d: "Every exercise you log flips to a green check, so after a phone call you still know where you stopped.",
  },
  {
    t: "Categories are yours",
    d: "Eight muscle groups out of the box — rename them, recolour them, add your own, then drag everything into the order you actually train.",
  },
  {
    t: `${LIBRARY_COUNT} exercises with photos`,
    d: "Pull from the built-in bank, or type your own with the machine brand and a note about the seat height. Both live side by side.",
  },
];

export default function PlansSection() {
  return (
    <section
      id="plans"
      className="relative z-20 -mt-[6vh] w-full overflow-hidden rounded-t-[48px] pb-28 pt-24 md:pb-36 md:pt-32"
      style={{
        background: "linear-gradient(180deg, var(--bg-2) 0%, var(--bg) 70%)",
        borderTop: "1px solid var(--border)",
        boxShadow: "0 -40px 80px -30px rgba(0, 0, 0, 0.8)",
      }}
    >
      {/* ghost typografia za obsahom */}
      <Parallax y={-14} className="pointer-events-none absolute left-[-3%] top-8 z-0 select-none">
        <span aria-hidden className="ghost-word">02 PLAN</span>
      </Parallax>

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:px-10">
        {/* copy vľavo */}
        <div className="order-2 md:order-1">
          <div className="eyebrow mb-5">Plans &amp; workouts</div>
          <SplitLines
            as="h2"
            className="h-section"
            lines={["A plan you run,", "not one you admire."]}
            highlight={["run,"]}
            start="top 72%"
          />
          <p className="lead mt-6 max-w-[470px]">
            Push A, Legs, whatever you call it — a plan is just the exercises in the
            order you hit them. Tap Start Workout and ENYX follows you through it,
            timing the session and marking off what&rsquo;s done.
          </p>

          <FeatureList items={features} className="mt-9" />
        </div>

        {/* phone vpravo — close-up: zoom + orez zospodu s fade-om */}
        <div
          className="order-1 flex h-[560px] w-full justify-center overflow-hidden md:order-2 md:h-[640px]"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, #000 78%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, #000 78%, transparent 100%)",
          }}
        >
          <StandUp pose={{ y: -14, x: -3, z: -5 }} drift={10}>
            <Tilt max={4}>
              <PhoneFrame className="phone--close">
                <PlanScreen />
              </PhoneFrame>
            </Tilt>
          </StandUp>
        </div>
      </div>
    </section>
  );
}
