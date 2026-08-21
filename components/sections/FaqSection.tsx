"use client";

import { useState } from "react";
import SplitLines from "@/components/SplitLines";
import { CONTACT_EMAIL, PRICING } from "@/lib/site";

const faqs = [
  {
    q: "Is there a free version?",
    a: `There's a ${PRICING.trialDays}-day free trial with everything unlocked and no card required. After that ENYX is paid — ${PRICING.plans[0].price} a month, ${PRICING.plans[1].price} a year, or ${PRICING.plans[2].price} once. There's no permanently free tier, because there's no ad or data business paying for one.`,
  },
  {
    q: "Do I need an account?",
    a: "Yes. Email, Google or Apple. The account is what carries your trial and your sync — sign in on a second phone and your exercises, plans, sessions and weight entries are already there.",
  },
  {
    q: "Does it work offline?",
    a: "Yes, and it's built that way round: every set is written to the phone first and pushed to the cloud when there's a connection. Starting the app offline doesn't block on the network.",
  },
  {
    q: "What happens to my data if I stop paying?",
    a: "It stays on your device and in your account — nothing is deleted. You just need an active plan to keep using the app, and you can export your data before or after.",
  },
  {
    q: "iOS and Android?",
    a: "Both, one account, the same feature set.",
  },
  {
    q: "What's next?",
    a: "An animated exercise library, a smartwatch app and a web app — in that order. They're listed in the app under Settings → What's Coming and that list is the honest one.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full overflow-hidden py-28 md:py-36"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-14 px-6 md:grid-cols-[0.9fr_1.1fr] md:px-10">
        <div>
          <div className="eyebrow mb-5">FAQ</div>
          <SplitLines
            as="h2"
            className="h-section"
            lines={["Before you", "ask."]}
            highlight={["ask."]}
            start="top 75%"
          />
          <p className="lead mt-6 max-w-[380px]">
            Anything not covered here goes to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline underline-offset-4"
              style={{ color: "var(--accent-2)" }}
            >
              {CONTACT_EMAIL}
            </a>
            . It&rsquo;s a small operation, so it&rsquo;s a real person answering.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <button
                key={f.q}
                onClick={() => setOpen(isOpen ? null : i)}
                className="card cursor-pointer p-5 text-left"
                style={{ borderColor: isOpen ? "var(--accent)" : undefined }}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[16px] font-semibold text-white">{f.q}</span>
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[16px] transition-transform duration-300"
                    style={{
                      background: "var(--accent-bg)",
                      color: "var(--accent-2)",
                      transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    +
                  </span>
                </div>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 text-[14.5px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {f.a}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
