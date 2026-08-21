import StoreButtons from "@/components/StoreButtons";
import { CONTACT_EMAIL, LEGAL } from "@/lib/site";

/**
 * Fixný footer — odhalí sa, keď obsah nad ním odscrolluje preč (flowty reveal).
 * Legal odkazy musia ostať na enyx.store/privacy.html a /terms.html, appka
 * (Settings → Privacy Policy / Terms of Service) a RevenueCat paywall
 * odkazujú presne na tieto adresy.
 */
export default function SiteFooter() {
  return (
    <footer
      className="fixed inset-x-0 bottom-0 z-0 flex h-screen flex-col items-center justify-center px-6 text-center"
      style={{ background: "var(--bg-2)" }}
    >
      <div className="scrim-radial" />

      {/* ghost logo za CTA */}
      <span
        aria-hidden
        className="ghost-word pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none"
        style={{ fontSize: "clamp(10rem, 28vw, 26rem)", opacity: 0.6 }}
      >
        ENYX
      </span>

      <h2 className="h-section relative">
        Time to <span className="text-gradient">lock in</span>.
      </h2>
      <p className="lead relative mt-5 max-w-[440px]">
        Your training deserves a better record than the notes app and a bad memory.
      </p>

      <StoreButtons className="relative mt-9 flex flex-col items-center" />

      <div
        className="relative mt-14 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[13.5px]"
        style={{ color: "var(--text-muted)" }}
      >
        <a href={LEGAL.privacy} className="transition-colors hover:text-white" target="_blank" rel="noreferrer">
          Privacy Policy
        </a>
        <a href={LEGAL.terms} className="transition-colors hover:text-white" target="_blank" rel="noreferrer">
          Terms of Service
        </a>
        <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-white">
          {CONTACT_EMAIL}
        </a>
      </div>

      <span className="relative mt-6 text-[12px]" style={{ color: "var(--text-dim)" }}>
        © {new Date().getFullYear()} ENYX
      </span>
    </footer>
  );
}
