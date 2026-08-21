"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Pose = { y?: number; x?: number; z?: number };

/**
 * Telefón sa scrubom "postaví" z náklonu do vlastnej pózy (nie do nuly —
 * každá sekcia má iný postoj) a pri scrollovaní ďalej sa dotáča o `drift`
 * stupňov rotateY. Jedna timeline: 1. polovica stand-up, 2. polovica drift.
 */
export default function StandUp({
  children,
  className = "",
  pose = {},
  drift = 0,
}: {
  children: React.ReactNode;
  className?: string;
  /** finálny postoj v stupňoch: y = rotateY, x = rotateX, z = rotateZ */
  pose?: Pose;
  /** dodatočné dotočenie rotateY počas odchodu zo sekcie */
  drift?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { y = 0, x = 0, z = 0 } = pose;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 96%",
          end: "top -45%",
          scrub: 0.5,
        },
      });
      tl.fromTo(
        el,
        {
          y: 140,
          rotateY: y - 20,
          rotateX: x + 12,
          rotateZ: z,
          scale: 0.92,
          transformPerspective: 1100,
        },
        {
          y: 0,
          rotateY: y,
          rotateX: x,
          rotateZ: z,
          scale: 1,
          duration: 0.5,
          ease: "none",
        }
      ).to(el, { rotateY: y + drift, duration: 0.5, ease: "none" });
    }, el);
    return () => ctx.revert();
    // pose je objekt-literál z props — stringifikácia drží deps stabilné
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(pose), drift]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
