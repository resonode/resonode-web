"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { EDITIONS, type EditionKey } from "@/data/plans";
import { SITE_CONFIG, getOrderFormUrl } from "@/lib/config";

export function PricingSection() {
  const [editionKey, setEditionKey] = useState<EditionKey>("cli");
  const edition = EDITIONS[editionKey];

  return (
    <section id="pricing" className="section-fade py-[68px] min-[960px]:py-24">
      <div className="site-container">
        <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <p className="mb-3 text-[13px] font-medium text-accent">Pricing</p>
          <h2 className="text-[clamp(28px,3.8vw,40px)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
            {edition.heading}
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.6] text-ink-secondary">
            {edition.subtitle}
          </p>

          <div
            role="tablist"
            aria-label="Choose VPS edition"
            className="surface-tablist mt-7 inline-grid w-full max-w-[280px] grid-cols-2 rounded-[10px] border p-1"
          >
            {(["cli", "gui"] as const).map((key) => {
              const active = editionKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setEditionKey(key)}
                  className={`min-h-[38px] whitespace-nowrap rounded-[7px] px-4 text-[13.5px] font-medium transition-[background-color,color] duration-150 ${
                    active ? "bg-ink text-[var(--bg)]" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {EDITIONS[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Plan Cards */}
        <div
          aria-live="polite"
          className="mt-8 grid grid-cols-1 gap-3.5 min-[840px]:mt-9 min-[840px]:grid-cols-3 min-[840px]:gap-5"
        >
          {edition.plans.map((plan) => {
            const href = getOrderFormUrl(edition.label, plan.duration);
            return (
              <article
                key={plan.id}
                className={`flex flex-col rounded-[16px] border p-5 transition-[border-color,background] duration-150 min-[840px]:rounded-[18px] min-[840px]:px-6 min-[840px]:py-7 ${
                  plan.popular
                    ? "surface-card-featured"
                    : "surface-card-interactive"
                }`}
              >
                <div className="flex min-h-[24px] items-center justify-between gap-3 min-[840px]:min-h-[26px]">
                  <h3 className="text-[15px] font-medium text-ink">{plan.duration}</h3>
                  {plan.popular && (
                    <span className="rounded-[6px] border border-[rgba(45,212,191,0.32)] bg-[rgba(45,212,191,0.1)] px-2.5 py-0.5 text-[12px] font-medium text-accent">
                      Popular
                    </span>
                  )}
                </div>

                <div className="mt-3.5 border-b border-[var(--border)] pb-4 min-[840px]:mt-5 min-[840px]:pb-6">
                  <div className="text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] tabular-nums text-ink min-[840px]:text-[38px]">
                    {plan.priceLabel}
                  </div>
                </div>

                <ul className="mb-5 mt-4 flex flex-1 flex-col gap-2.5 min-[840px]:mb-7 min-[840px]:mt-6 min-[840px]:gap-3">
                  {plan.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-ink-secondary"
                    >
                      <Check
                        className="mt-[3px] h-[15px] w-[15px] shrink-0 text-accent"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-base w-full ${plan.popular ? "btn-light" : "btn-ghost"}`}
                >
                  <span>Purchase</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} />
                </a>
              </article>
            );
          })}
        </div>

        {/* Custom Resource Configuration */}
        <div className="surface-card mt-5 flex flex-col gap-4 rounded-[14px] border p-6 md:flex-row md:items-center md:justify-between md:gap-8 md:px-7">
          <div>
            <h3 className="mb-1 text-[16px] font-medium text-ink">Custom</h3>
            <p className="text-[14px] text-ink-secondary">Custom Quote</p>
          </div>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base btn-ghost shrink-0"
          >
            <span>Request custom quote</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
          </a>
        </div>

        {/* Expandable Comparison Table */}
        <details className="compare-details surface-card mt-5 overflow-hidden rounded-[14px] border">
          <summary className="compare-summary flex cursor-pointer list-none items-center justify-between px-5 py-4 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-[rgba(196,214,255,0.04)]">
            <span>Compare CLI &amp; GUI specifications</span>
            <ChevronDown
              className="compare-chevron h-4 w-4 text-ink-muted transition-transform duration-150 ease-smooth"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </summary>

          <p className="border-t border-[var(--border)] bg-[rgba(196,214,255,0.03)] px-4 py-2.5 text-[12px] text-ink-muted min-[720px]:hidden">
            Scroll sideways to view all specification columns.
          </p>

          <div className="overflow-x-auto border-t border-[var(--border)]">
            <table className="w-full min-w-[680px] border-collapse text-[13px]">
              <thead>
                <tr className="bg-[rgba(196,214,255,0.03)] text-left text-ink-muted">
                  <th className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 font-medium">
                    Duration
                  </th>
                  <th className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 font-medium">
                    vCPU
                  </th>
                  <th className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 font-medium">
                    RAM
                  </th>
                  <th className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 font-medium">
                    NVMe SSD
                  </th>
                  <th className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 font-medium">
                    Subdomain
                  </th>
                  <th className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 text-right font-medium">
                    Price (MYR)
                  </th>
                </tr>
              </thead>
              <tbody className="tabular-nums text-ink-secondary">
                {EDITIONS.cli.plans.map((cli, idx) => {
                  const gui = EDITIONS.gui.plans[idx];
                  return (
                    <tr key={cli.id}>
                      <td className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 align-top font-medium text-ink">
                        {cli.duration}
                      </td>
                      <td className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 align-top">
                        {cli.vcpu} (CLI)
                        <br />
                        {gui.vcpu} (GUI)
                      </td>
                      <td className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 align-top">
                        {cli.ram} (CLI)
                        <br />
                        {gui.ram} (GUI)
                      </td>
                      <td className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 align-top">
                        {cli.storage} (CLI)
                        <br />
                        {gui.storage} (GUI)
                      </td>
                      <td className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 align-top">
                        {cli.subdomains}
                      </td>
                      <td className="whitespace-nowrap border-b border-[var(--border)] px-4 py-3.5 text-right align-top font-medium text-ink">
                        {cli.priceLabel} (CLI)
                        <br />
                        {gui.priceLabel} (GUI)
                      </td>
                    </tr>
                  );
                })}
                <tr>
                  <td className="whitespace-nowrap px-4 py-3.5 font-medium text-ink">Custom</td>
                  <td className="whitespace-nowrap px-4 py-3.5">Custom</td>
                  <td className="whitespace-nowrap px-4 py-3.5">Custom</td>
                  <td className="whitespace-nowrap px-4 py-3.5">Custom</td>
                  <td className="whitespace-nowrap px-4 py-3.5">Custom</td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right font-medium text-ink">
                    Custom Quote
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </details>

        <p className="mt-5 text-center text-[12.5px] text-ink-muted">
          By ordering, you agree to our{" "}
          <Link
            href="/terms"
            className="text-ink-secondary underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-accent"
          >
            Terms &amp; Conditions
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
