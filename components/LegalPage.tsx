import Link from "next/link";
import EnyxLogo from "@/components/EnyxLogo";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * Spoločný obal pre Privacy Policy a Terms of Service.
 * Stránky sú zámerne ľahké — otvárajú sa z appky (Settings, RevenueCat paywall),
 * často na mobilných dátach, takže žiadne GSAP réžie ani ambientné vrstvy.
 */
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <header
        className="sticky top-0 z-10"
        style={{
          background: "rgba(10,10,15,0.8)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="mx-auto flex max-w-[760px] items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <EnyxLogo width={30} height={21} color="#ffffff" />
            <span className="text-[16px] font-semibold tracking-tight text-white">ENYX</span>
          </Link>
          <Link
            href="/"
            className="text-[13.5px] transition-colors hover:text-white"
            style={{ color: "var(--text-muted)" }}
          >
            ← Back to site
          </Link>
        </div>
      </header>

      <main className="legal mx-auto max-w-[760px] px-6 pb-24 pt-14">
        <h1 className="text-[34px] font-semibold leading-tight tracking-tight text-white md:text-[42px]">{title}</h1>
        <p className="mt-3 text-[14px]" style={{ color: "var(--text-dim)" }}>
          Last updated: {updated} · ENYX by H-G, s.r.o.
        </p>
        <div className="mt-10">{children}</div>
      </main>

      <footer style={{ borderTop: "1px solid var(--border)" }}>
        <div
          className="mx-auto flex max-w-[760px] flex-wrap items-center gap-x-7 gap-y-3 px-6 py-8 text-[13.5px]"
          style={{ color: "var(--text-muted)" }}
        >
          <Link href="/privacy" className="transition-colors hover:text-white">
            Privacy Policy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-white">
            Terms of Service
          </Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-white">
            {CONTACT_EMAIL}
          </a>
          <span className="ml-auto" style={{ color: "var(--text-dim)" }}>
            © 2026 ENYX
          </span>
        </div>
      </footer>
    </div>
  );
}
