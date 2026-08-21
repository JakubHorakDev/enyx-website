"use client";

import Parallax from "@/components/Parallax";

/**
 * Zoznam vlastností v sekcii pri telefóne. Zámerne bez ikoniek a bez ozdobných
 * symbolov — poradové číslo, linka, text. Editorial, nie „feature card" mriežka.
 */
export default function FeatureList({
  items,
  className = "",
}: {
  items: { t: string; d: string }[];
  className?: string;
}) {
  return (
    <div className={`flex flex-col ${className}`}>
      {items.map((f, i) => (
        <Parallax fade delay={i * 0.08} key={f.t}>
          <div
            className="group flex gap-5 py-5"
            style={{ borderTop: i === 0 ? "1px solid var(--border)" : undefined, borderBottom: "1px solid var(--border)" }}
          >
            <span
              className="mt-[3px] shrink-0 text-[12px] font-medium tabular-nums transition-colors duration-300"
              style={{ color: "var(--text-dim)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <div className="text-[16px] font-semibold text-white">{f.t}</div>
              <p className="mt-1.5 max-w-[440px] text-[14.5px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {f.d}
              </p>
            </div>
          </div>
        </Parallax>
      ))}
    </div>
  );
}
