import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import LogSessionSection from "@/components/sections/LogSessionSection";
import PlansSection from "@/components/sections/PlansSection";
import WeightDataSection from "@/components/sections/WeightDataSection";
import AnalyticsSection from "@/components/sections/AnalyticsSection";
import BigStatSection from "@/components/sections/BigStatSection";
import RotatingWordsSection from "@/components/sections/RotatingWordsSection";
import MoreSection from "@/components/sections/MoreSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PricingSection from "@/components/sections/PricingSection";
import FaqSection from "@/components/sections/FaqSection";
import RoadmapSection from "@/components/sections/RoadmapSection";
import Marquee from "@/components/Marquee";
import Grain from "@/components/Grain";
import Aurora from "@/components/Aurora";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      {/* hlavný obsah — z-10, pod ním číha fixný footer (flowty reveal) */}
      <main id="top" className="relative z-10" style={{ marginBottom: "100vh" }}>
        <Hero />
        <LogSessionSection />
        <PlansSection />
        <WeightDataSection />
        <AnalyticsSection />
        <BigStatSection />
        <RotatingWordsSection />
        <MoreSection />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
        <RoadmapSection />

        {/* posledný panel: marquee band, zaoblený spodok „sa odlepí" od footera */}
        <section
          className="relative z-20 overflow-hidden rounded-b-[48px] pb-20 pt-8"
          style={{
            background: "var(--bg)",
            borderBottom: "1px solid var(--border)",
            boxShadow: "0 50px 90px -20px rgba(0, 0, 0, 0.85)",
          }}
        >
          <Marquee />
        </section>
      </main>

      {/* ambientné vrstvy nad všetkým */}
      <Aurora />
      <Grain />

      {/* Lišta musí byť MIMO <main> — main má z-10, takže by ju Aurora (z-60)
          prekrývala svojím screen blendom a sklo pod ňou by nič neurobilo. */}
      <Nav />

      {/* fixný footer — odhalí sa, keď obsah nad ním odscrolluje preč */}
      <SiteFooter />
    </>
  );
}
