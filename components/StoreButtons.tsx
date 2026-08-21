import { CONTACT_EMAIL, STORE, isLive } from "@/lib/site";

function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
      <path d="M16.4 12.7c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.1-.8-1.6 0-3.1.9-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.5.8 1.2 1.7 2.4 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.1.8s2.1-1.2 2.9-2.3c.9-1.3 1.3-2.6 1.3-2.7 0 0-2.5-1-2.5-3.9ZM14.1 5.5c.7-.8 1.1-2 1-3.1-1 0-2.2.6-2.9 1.5-.6.7-1.2 1.9-1 3 1.1 0 2.2-.6 2.9-1.4Z" />
    </svg>
  );
}

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <path d="M3.6 2.4a1.3 1.3 0 0 0-.5 1v17.2a1.3 1.3 0 0 0 .5 1l9-9.6-9-9.6Z" fill="#34d1e0" />
      <path d="m3.6 2.4 12.6 6.9-3 3.7-9.6-10.6Z" fill="#34e08a" />
      <path d="m16.2 9.3 3.9 2.1c1 .6 1 1.6 0 2.2l-3.9 2.1-3.1-3.1 3.1-3.3Z" fill="#ffcf47" />
      <path d="m3.6 21.6 9.5-9.4 3.1 3.4-12.6 6Z" fill="#ff6f61" />
    </svg>
  );
}

function Badge({
  href,
  small,
  big,
  glyph,
  dark,
}: {
  href?: string;
  small: string;
  big: string;
  glyph: React.ReactNode;
  dark?: boolean;
}) {
  const disabled = !href;
  const content = (
    <>
      <span className="shrink-0">{glyph}</span>
      <span className="flex flex-col items-start leading-none">
        <span className="text-[10px] font-medium opacity-70">{small}</span>
        <span className="mt-[3px] text-[15px] font-semibold">{big}</span>
      </span>
    </>
  );
  const cls =
    "inline-flex items-center gap-3 rounded-2xl px-5 py-3 transition-transform duration-300 will-change-transform";
  const style: React.CSSProperties = dark
    ? { background: "#ffffff", color: "#0a0a0f" }
    : { background: "var(--card-2)", color: "var(--text)", border: "1px solid var(--border-2)" };

  if (disabled) {
    return (
      <span className={`${cls} cursor-default`} style={{ ...style, opacity: 0.42 }} aria-disabled>
        {content}
      </span>
    );
  }
  return (
    <a className={`${cls} hover:-translate-y-0.5`} style={style} href={href} target="_blank" rel="noreferrer">
      {content}
    </a>
  );
}

/**
 * Store tlačidlá. Kým sú `STORE.appStore` / `STORE.playStore` v `lib/site.ts`
 * prázdne, badge sa vykreslí neaktívny a pod ním je poznámka „coming soon" —
 * web nikdy netvrdí, že sa appka dá stiahnuť, keď sa nedá.
 */
export default function StoreButtons({ className = "", note = true }: { className?: string; note?: boolean }) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-3">
        <Badge
          href={STORE.appStore || undefined}
          glyph={<AppleGlyph />}
          small="Download on the"
          big="App Store"
          dark
        />
        <Badge href={STORE.playStore || undefined} glyph={<PlayGlyph />} small="Get it on" big="Google Play" />
      </div>
      {note && !isLive && (
        <p className="mt-4 text-[13px]" style={{ color: "var(--text-muted)" }}>
          Launching soon on iOS and Android.{" "}
          <a href={`mailto:${CONTACT_EMAIL}?subject=ENYX%20launch`} className="underline underline-offset-4" style={{ color: "var(--accent-2)" }}>
            Get a note when it lands
          </a>
          .
        </p>
      )}
    </div>
  );
}
