"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Lenis smooth-scroll (inertia) napojený na GSAP ScrollTrigger.
 * Rovnaká réžia ako flowty.co: tlmený zotrvačný scroll, na ktorom
 * visia všetky scroll-driven animácie.
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      anchors: true,
    });

    // Lenis -> ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // jeden RAF loop cez gsap.ticker
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // dev-only: expose pre debug (hidden-tab rAF throttling obchádzame
    // manuálnym gsap.ticker.tick() z konzoly)
    if (process.env.NODE_ENV === "development") {
      (window as unknown as Record<string, unknown>).__gsap = gsap;
      (window as unknown as Record<string, unknown>).__ST = ScrollTrigger;
    }

    // po mounte + po plnom loade prepočítať triggery
    ScrollTrigger.refresh();
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(raf);
      lenis.destroy();
      // triggery si spravujú komponenty samy (ctx.revert) — kill-all tu
      // rozbíjal cudzie triggery pri HMR/StrictMode remounte
    };
  }, []);

  return <>{children}</>;
}
