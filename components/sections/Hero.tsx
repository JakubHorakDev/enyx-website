"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroPhone from "@/components/HeroPhone";
import SplitLines from "@/components/SplitLines";
import StoreButtons from "@/components/StoreButtons";
import { PRICING, isLive } from "@/lib/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Pinned hero (flowty réžia): wrapper 240vh, obsah sticky. Počas prvých
 * ~40vh je hero samo, potom sa Log Session sekcia (-mt-[100vh]) nasúva
 * PONAD pripnutý hero, zatiaľ čo telefón rotuje/škáluje a text odchádza —
 * všetko scrubom viazané priamo na scroll.
 */
export default function Hero() {
  const wrap = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const phoneOuter = useRef<HTMLDivElement>(null);
  const phoneInner = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // vstup pri načítaní
      gsap.set(phoneOuter.current, { rotateY: -10 });
      gsap.fromTo(
        phoneOuter.current,
        { autoAlpha: 0, y: 90 },
        { autoAlpha: 1, y: 0, duration: 1.5, ease: "expo.out", delay: 0.15 }
      );
      gsap.fromTo(
        ".hero-fade",
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.09, delay: 0.45 }
      );
      // idle float (iná property než scrub — skladajú sa)
      gsap.to(phoneInner.current, {
        y: "+=16",
        duration: 3.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // scrub choreografia počas pinu
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
      tl.to(hint.current, { autoAlpha: 0, duration: 0.1, ease: "none" }, 0)
        .to(copy.current, { yPercent: -46, autoAlpha: 0, duration: 0.45, ease: "none" }, 0)
        // telefón sa scrollom len zväčšuje (žiadna rotácia), drží pózu -10°
        .to(
          phoneOuter.current,
          { scale: 1.2, yPercent: -8, duration: 0.85, ease: "none" },
          0
        )
        // svetelný odlesk prejde po displeji spolu s rotáciou
        .fromTo(
          ".hero-sheen",
          { xPercent: -55 },
          { xPercent: 55, duration: 0.85, ease: "none" },
          0
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrap}
      className="relative z-0 h-[240vh] w-full"
      style={{ background: "var(--bg)" }}
    >
      <div
        className="sticky top-0 flex h-screen items-center overflow-hidden"
        style={{ perspective: 1400 }}
      >
        <div className="scrim-radial" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 px-6 pt-24 md:grid-cols-[1.05fr_0.95fr] md:px-10 md:pt-0">
          {/* copy */}
          <div ref={copy}>
            <div className="pill hero-fade mb-6">
              <span style={{ color: "var(--accent-2)" }}>●</span>{" "}
              {isLive ? "On iOS & Android" : "Coming to iOS & Android"} · {PRICING.trialDays} days free
            </div>

            <SplitLines
              as="h1"
              className="h-display"
              lines={["Replaces", "your notes.", "Never your", "focus."]}
              highlight={["notes.", "focus."]}
            />

            <p className="lead hero-fade mt-7 max-w-[470px]">
              Two fields and a save button. ENYX replaces the notes you&apos;re
              already keeping — same speed, minus the guessing about what you
              lifted last week.
            </p>

            <div className="hero-fade mt-9">
              <StoreButtons />
            </div>
          </div>

          {/* CSS 3D telefón */}
          <div className="relative h-[560px] md:h-[660px]">
            <div
              ref={phoneOuter}
              className="h-full w-full"
              style={{ transformStyle: "preserve-3d", willChange: "transform" }}
            >
              <div ref={phoneInner} className="h-full w-full">
                <HeroPhone />
              </div>
            </div>
          </div>
        </div>

        {/* scroll hint */}
        <div
          ref={hint}
          className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-[11px] uppercase tracking-[0.3em]"
          style={{ color: "var(--text-dim)" }}
        >
          Scroll
        </div>
      </div>
    </section>
  );
}
