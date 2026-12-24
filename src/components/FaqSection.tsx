"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/plans";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-[68px] min-[960px]:py-24">
      <div className="site-container grid grid-cols-1 gap-8 min-[900px]:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] min-[900px]:items-start min-[900px]:gap-16">
        <div className="max-w-[600px]">
          <p className="mb-3 text-[13px] font-medium text-accent">FAQ</p>
          <h2 className="text-[clamp(28px,3.8vw,40px)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
            Common questions
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.6] text-ink-secondary">
            Details on ordering, delivery time, backups, and technical support.
          </p>
        </div>

        <div className="border-t border-[var(--border)]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q} className="border-b border-[var(--border)]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-medium text-ink transition-colors duration-150 hover:text-accent"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ease-smooth ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="pb-5">
                    <p className="max-w-[60ch] text-[14px] leading-[1.65] text-ink-secondary">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
