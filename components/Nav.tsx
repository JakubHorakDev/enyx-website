"use client";

import { useEffect, useState } from "react";
import EnyxLogo from "@/components/EnyxLogo";
import { STORE, isLive } from "@/lib/site";

const links = [
  { href: "#features", label: "Log" },
  { href: "#plans", label: "Plans" },
  { href: "#data", label: "Data" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

/**
 * Fixná lišta. Na vrchu stránky je priehľadná (hero má vlastný priestor),
 * po odscrollovaní si podloží frosted-glass pás s blurom a spodnou linkou —
 * inak by biely text plával priamo v obsahu sekcií. Rovnaký princíp ako
 * priesvitné hlavičky v appke.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const cta = STORE.appStore || STORE.playStore || "#pricing";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[70]">
      {/* sklenený podklad — nabieha až pri scrolle */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: scrolled ? 1 : 0,
          background: "rgba(10, 10, 15, 0.72)",
          backdropFilter: "blur(18px) saturate(140%)",
          WebkitBackdropFilter: "blur(18px) saturate(140%)",
          maskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 72%, transparent 100%)",
        }}
      />

      <div className="relative flex items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2.5">
          <EnyxLogo width={34} height={24} color="#ffffff" />
          <span className="text-[17px] font-semibold tracking-tight text-white">ENYX</span>
        </a>

        <nav className="hidden items-center gap-8 text-[14px] md:flex" style={{ color: "var(--text-muted)" }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          className="btn-accent"
          style={{ padding: "0.6rem 1.2rem", fontSize: 14 }}
          href={cta}
          {...(isLive ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {isLive ? "Get ENYX" : "See pricing"}
        </a>
      </div>
    </header>
  );
}
